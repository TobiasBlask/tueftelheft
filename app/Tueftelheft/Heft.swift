import WebKit

/// Zeigt die mitgelieferte Web-App und merkt sich den Lernstand in einer Datei. Die Web-Ansicht selbst hat keinen Netzzugriff,
/// ins Internet geht nur KI.swift, und nur wenn Eltern Claude eingeschaltet haben.
@MainActor
final class Heft: NSObject {
    static let shared = Heft()
    let web: WKWebView

    private override init() {
        let konf = WKWebViewConfiguration()
        konf.websiteDataStore = .nonPersistent() // Der Lernstand liegt nur in der Datei, nicht zusätzlich im Webspeicher.
        konf.setURLSchemeHandler(Dateien(), forURLScheme: Dateien.schema)
        konf.mediaTypesRequiringUserActionForPlayback = []
        web = WKWebView(frame: .zero, configuration: konf)
        super.init()
        for name in ["stand", "haptik", "kopieren"] { konf.userContentController.add(self, name: name) }
        konf.userContentController.addScriptMessageHandler(self, contentWorld: .page, name: "ki")
        if let stand = Stand.lies() {
            konf.userContentController.addUserScript(WKUserScript(source: "window.__STAND = \(stand);", injectionTime: .atDocumentStart, forMainFrameOnly: true))
        }
        web.navigationDelegate = self
        web.uiDelegate = self
        #if os(iOS)
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.isOpaque = false
        web.backgroundColor = UIColor(red: 0.973, green: 0.98, blue: 1, alpha: 1)
        #endif
        web.load(URLRequest(url: URL(string: "\(Dateien.schema)://heft/index.html")!))
    }

    func gehe(_ ziel: String) { web.evaluateJavaScript("location.hash = '\(ziel)'") }
}

extension Heft: WKScriptMessageHandler {
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) {
        guard let text = m.body as? String else { return }
        switch m.name {
        case "stand": Stand.schreib(text)
        case "kopieren": Geraet.kopiere(text)
        case "haptik": Geraet.spuere(text)
        default: break
        }
    }
}

extension Heft: WKScriptMessageHandlerWithReply {
    /// { was: "status" | "eltern" | "frage", … } → JSON-Text oder null
    func userContentController(_ c: WKUserContentController, didReceive m: WKScriptMessage) async -> (Any?, String?) {
        guard m.frameInfo.isMainFrame, let t = m.body as? String, let o = try? JSONSerialization.jsonObject(with: Data(t.utf8)) as? [String: Any] else { return (NSNull(), nil) }
        func json(_ x: [String: Any]) -> Any { (try? JSONSerialization.data(withJSONObject: x)).flatMap { String(data: $0, encoding: .utf8) } ?? NSNull() }
        switch o["was"] as? String {
        case "status": return (json(KI.status()), nil)
        case "eltern": await Eltern.shared.oeffne(); return (json(KI.status()), nil)
        case "frage":
            do { return (json(try await KI.antworte(JSONDecoder().decode(KI.Frage.self, from: Data(t.utf8)))), nil) }
            catch { NSLog("KI ohne Antwort: %@", String(describing: error)); return (NSNull(), nil) }
        default: return (NSNull(), nil)
        }
    }
}

extension Heft: WKUIDelegate {
    #if os(macOS)
    // Für das Hausaufgabenfoto. Auf iPhone und iPad zeigt das System Kamera und Mediathek von selbst.
    func webView(_ w: WKWebView, runOpenPanelWith p: WKOpenPanelParameters, initiatedByFrame f: WKFrameInfo) async -> [URL]? {
        let o = NSOpenPanel(); o.allowedContentTypes = [.image]; o.allowsMultipleSelection = false
        return await o.begin() == .OK ? o.urls : nil
    }
    #endif
}

extension Heft: WKNavigationDelegate {
    // Die App verlässt ihre eigenen Seiten nie.
    func webView(_ w: WKWebView, decidePolicyFor a: WKNavigationAction) async -> WKNavigationActionPolicy {
        a.request.url?.scheme == Dateien.schema ? .allow : .cancel
    }
    // iOS beendet den Webprozess im Hintergrund manchmal. Der Lernstand liegt in der Datei, also einfach neu laden.
    func webViewWebContentProcessDidTerminate(_ w: WKWebView) {
        let c = w.configuration.userContentController
        c.removeAllUserScripts()
        if let stand = Stand.lies() { c.addUserScript(WKUserScript(source: "window.__STAND = \(stand);", injectionTime: .atDocumentStart, forMainFrameOnly: true)) }
        w.load(URLRequest(url: URL(string: "\(Dateien.schema)://heft/index.html")!))
    }
}

/// Der Lernstand als JSON-Datei. Vor jedem Schreiben bleibt der letzte Stand als Sicherung liegen.
enum Stand {
    static var ordner: URL {
        if let p = ProcessInfo.processInfo.environment["TUEFTELHEFT_STAND"] { return URL(fileURLWithPath: p) }
        return URL.applicationSupportDirectory.appending(path: "Tueftelheft")
    }
    private static var datei: URL { ordner.appending(path: "lernstand.json") }
    private static var sicherung: URL { ordner.appending(path: "lernstand-vorher.json") }

    static func lies() -> String? {
        for url in [datei, sicherung] {
            if let d = try? Data(contentsOf: url), let o = try? JSONSerialization.jsonObject(with: d) as? [String: Any], o["v"] as? Int == 3 {
                return String(data: d, encoding: .utf8)
            }
        }
        return nil
    }
    static func schreib(_ text: String) {
        let fm = FileManager.default
        do {
            try fm.createDirectory(at: ordner, withIntermediateDirectories: true)
            if let alt = try? Data(contentsOf: datei) { try? alt.write(to: sicherung, options: .atomic) }
            try Data(text.utf8).write(to: datei, options: .atomic)
        } catch { NSLog("Lernstand nicht gespeichert: %@", error.localizedDescription) }
    }
}
