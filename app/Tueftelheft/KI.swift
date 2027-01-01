import Foundation
#if canImport(FoundationModels)
import FoundationModels
#endif

/// KI-Hilfe für das Heft. Standard ist die KI von Apple auf dem Gerät. Claude nur, wenn Eltern es einschalten und einen Zugang hinterlegen.
/// Die Web-App prüft jede Antwort nach und verwirft, was nicht stimmt.
enum KI {
    struct Feld: Decodable { let name: String; let beschreibung: String; var liste: Bool?; var optionen: [String]? }
    struct Frage: Decodable { let anweisung: String; let text: String; let felder: [Feld]; var bild: String? }
    enum Fehler: Error { case nichtVerfuegbar, limit, abgelehnt(String), netz(Int) }

    // MARK: Einstellungen
    static let tageslimit = 60 // Anfragen an Claude pro Tag, damit die Kosten überschaubar bleiben
    private static let D = UserDefaults.standard
    static var claudeAn: Bool { get { D.bool(forKey: "claudeAn") } set { D.set(newValue, forKey: "claudeAn") } }
    static var claudeBereit: Bool { claudeAn && Schluessel.lies() != nil }
    private static var heute: String { ISO8601DateFormatter.string(from: .now, timeZone: .current, formatOptions: [.withFullDate]) }
    static var heuteGenutzt: Int { D.string(forKey: "claudeTag") == heute ? D.integer(forKey: "claudeZahl") : 0 }
    private static func zaehle() { let n = heuteGenutzt + 1; D.set(heute, forKey: "claudeTag"); D.set(n, forKey: "claudeZahl") }

    /// Warum die Apple-KI gerade nicht geht, oder nil
    static func appleGrund() -> String? {
        #if canImport(FoundationModels)
        if #available(iOS 26, macOS 26, *) {
            let m = SystemLanguageModel.default
            switch m.availability {
            case .available: return m.supportsLocale(Locale(identifier: "de_DE")) ? nil : "Die KI von Apple spricht auf diesem Gerät noch kein Deutsch."
            case .unavailable(.appleIntelligenceNotEnabled): return "Apple Intelligence ist ausgeschaltet. Du kannst es in den Systemeinstellungen einschalten."
            case .unavailable(.modelNotReady): return "Die KI von Apple ist noch nicht fertig geladen. Das passiert im Hintergrund, sobald Apple Intelligence eingeschaltet ist."
            case .unavailable(.deviceNotEligible): return "Dieses Gerät ist für die KI von Apple zu alt."
            case .unavailable: return "Die KI von Apple ist gerade nicht verfügbar."
            }
        }
        #endif
        return "Für die KI von Apple braucht es mindestens iOS 26 oder macOS 26."
    }
    static func status() -> [String: Any] {
        if claudeBereit { return ["anbieter": "claude", "foto": true, "grund": ""] }
        if let g = appleGrund() { return ["anbieter": NSNull(), "foto": false, "grund": g] }
        return ["anbieter": "apple", "foto": false, "grund": ""]
    }

    // MARK: Fragen
    static func antworte(_ f: Frage) async throws -> [String: Any] {
        if claudeBereit { return try await claude(f) }
        guard f.bild == nil, appleGrund() == nil else { throw Fehler.nichtVerfuegbar }
        return try await apple(f)
    }

    private static func apple(_ f: Frage) async throws -> [String: Any] {
        #if canImport(FoundationModels)
        if #available(iOS 26, macOS 26, *) {
            let felder = f.felder.map { x -> DynamicGenerationSchema.Property in
                let eins = x.optionen.map { DynamicGenerationSchema(name: x.name + "Wahl", anyOf: $0) } ?? DynamicGenerationSchema(type: String.self)
                return .init(name: x.name, description: x.beschreibung, schema: x.liste == true ? DynamicGenerationSchema(arrayOf: eins, minimumElements: 1, maximumElements: 3) : eins)
            }
            let schema = try GenerationSchema(root: DynamicGenerationSchema(name: "Antwort", properties: felder), dependencies: [])
            let s = LanguageModelSession(instructions: f.anweisung)
            let r = try await s.respond(to: f.text, schema: schema)
            var aus: [String: Any] = [:]
            for x in f.felder { aus[x.name] = x.liste == true ? try r.content.value([String].self, forProperty: x.name) : try r.content.value(String.self, forProperty: x.name) }
            return aus
        }
        #endif
        throw Fehler.nichtVerfuegbar
    }

    private static var adresse: URL {
        #if DEBUG
        if let t = ProcessInfo.processInfo.environment["TUEFTELHEFT_KI_TEST"], let u = URL(string: t), u.host == "127.0.0.1" { return u }
        #endif
        return URL(string: "https://api.anthropic.com/v1/messages")!
    }
    /// Anfrage an Claude. Für Swift gibt es kein offizielles SDK, deshalb direkt über HTTPS.
    static func anfrage(_ f: Frage, schluessel: String) throws -> URLRequest {
        var eig: [String: Any] = [:]
        for x in f.felder {
            var eins: [String: Any] = ["type": "string"]; if let o = x.optionen { eins["enum"] = o }
            if x.liste == true { eig[x.name] = ["type": "array", "description": x.beschreibung, "items": eins] as [String: Any] } else { eins["description"] = x.beschreibung; eig[x.name] = eins }
        }
        var inhalt: [[String: Any]] = []
        if let b = f.bild { inhalt.append(["type": "image", "source": ["type": "base64", "media_type": "image/jpeg", "data": b]]) }
        inhalt.append(["type": "text", "text": f.text])
        let koerper: [String: Any] = [
            "model": "claude-opus-5-6", "max_tokens": 16000, "system": f.anweisung,
            "messages": [["role": "user", "content": inhalt]],
            "output_config": ["effort": "low", "format": ["type": "json_schema", "schema": ["type": "object", "properties": eig, "required": f.felder.map(\.name), "additionalProperties": false] as [String: Any]] as [String: Any]] as [String: Any],
            "fallbacks": "default"
        ]
        var r = URLRequest(url: adresse, timeoutInterval: 80); r.httpMethod = "POST"
        for (k, v) in ["Content-Type": "application/json", "x-api-key": schluessel, "anthropic-version": "2026-10-21", "anthropic-beta": "server-side-fallback-2026-07-01"] { r.setValue(v, forHTTPHeaderField: k) }
        r.httpBody = try JSONSerialization.data(withJSONObject: koerper)
        return r
    }
    private static let netz: URLSession = { let k = URLSessionConfiguration.ephemeral; k.httpCookieStorage = nil; k.urlCache = nil; return URLSession(configuration: k) }()
    private static func claude(_ f: Frage) async throws -> [String: Any] {
        guard let s = Schluessel.lies() else { throw Fehler.nichtVerfuegbar }
        guard heuteGenutzt < tageslimit else { throw Fehler.limit }
        zaehle()
        return try await sende(f, schluessel: s)
    }
    static func sende(_ f: Frage, schluessel: String) async throws -> [String: Any] {
        let (daten, antwort) = try await netz.data(for: anfrage(f, schluessel: schluessel))
        let code = (antwort as? HTTPURLResponse)?.statusCode ?? 0
        guard code == 200, let j = try JSONSerialization.jsonObject(with: daten) as? [String: Any] else { throw Fehler.netz(code) }
        // Nur eine vollständig beendete Antwort zählt. Ablehnung, Abbruch und Schemafehler werden verworfen.
        let grund = j["stop_reason"] as? String ?? ""; guard grund == "end_turn" else { throw Fehler.abgelehnt(grund) }
        let text = (j["content"] as? [[String: Any]] ?? []).filter { $0["type"] as? String == "text" }.compactMap { $0["text"] as? String }.joined()
        guard let o = try JSONSerialization.jsonObject(with: Data(text.utf8)) as? [String: Any] else { throw Fehler.abgelehnt("format") }
        return o
    }
    /// Prüft den eingegebenen Zugang mit einer winzigen Anfrage. nil heißt: funktioniert.
    static func pruefe(_ schluessel: String) async -> String? {
        do { _ = try await sende(Frage(anweisung: "Antworte kurz.", text: "Sag Hallo.", felder: [Feld(name: "gruss", beschreibung: "ein Wort")]), schluessel: schluessel); return nil }
        catch Fehler.netz(let c) {
            switch c {
            case 401: return "Anthropic kennt diesen Schlüssel nicht. Bitte kopiere ihn noch einmal vollständig."
            case 402: return "Auf dem Konto ist kein Guthaben. Du kannst es in der Claude Console aufladen."
            case 403: return "Dieser Schlüssel darf das Modell nicht nutzen."
            case 429: return "Das Limit des Kontos ist erreicht. Bitte versuche es später noch einmal."
            case 400: return "Anthropic hat die Anfrage abgelehnt. Mögliche Gründe: kein Guthaben, oder die Aufbewahrung von 30 Tagen ist im Konto ausgeschaltet."
            default: return "Anthropic antwortet gerade nicht (Code \(c)). Bitte versuche es später noch einmal."
            }
        } catch is URLError { return "Keine Verbindung zum Internet." } catch { return "Die Antwort war unvollständig. Bitte versuche es noch einmal." }
    }
}

/// Der Zugang zu Claude liegt im Schlüsselbund und kommt nie in die Web-Ansicht.
enum Schluessel {
    private static let basis: [String: Any] = [kSecClass as String: kSecClassGenericPassword, kSecAttrService as String: "de.tueftelheft.claude", kSecAttrAccount as String: "api"]
    static func lies() -> String? {
        #if DEBUG
        if let t = ProcessInfo.processInfo.environment["TUEFTELHEFT_KI_TESTSCHLUESSEL"] { return t }
        #endif
        var q = basis; q[kSecReturnData as String] = true; var r: CFTypeRef?
        guard SecItemCopyMatching(q as CFDictionary, &r) == errSecSuccess, let d = r as? Data else { return nil }
        return String(data: d, encoding: .utf8)
    }
    @discardableResult static func setze(_ s: String) -> Bool {
        loesche(); var q = basis; q[kSecValueData as String] = Data(s.utf8); q[kSecAttrAccessible as String] = kSecAttrAccessibleWhenUnlockedThisDeviceOnly
        return SecItemAdd(q as CFDictionary, nil) == errSecSuccess
    }
    static func loesche() { SecItemDelete(basis as CFDictionary) }
}
