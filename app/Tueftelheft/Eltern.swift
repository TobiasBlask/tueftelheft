import SwiftUI
import LocalAuthentication

/// Öffnet die KI-Einstellungen erst nach Face ID, Touch ID oder Gerätecode.
@MainActor
final class Eltern: ObservableObject {
    static let shared = Eltern()
    @Published var offen = false
    private var fertig: CheckedContinuation<Void, Never>?

    func oeffne() async {
        guard fertig == nil, await erlaubt() else { return }
        await withCheckedContinuation { fertig = $0; offen = true }
    }
    func geschlossen() { fertig?.resume(); fertig = nil }
    private func erlaubt() async -> Bool {
        let k = LAContext(); var e: NSError?
        guard k.canEvaluatePolicy(.deviceOwnerAuthentication, error: &e) else { return true } // Gerät ohne Code: Hier gibt es nichts zu prüfen.
        return (try? await k.evaluatePolicy(.deviceOwnerAuthentication, localizedReason: "Die KI-Einstellungen sind für Eltern.")) ?? false
    }
}

struct ElternAnsicht: View {
    @Environment(\.dismiss) private var zu
    @State private var an = KI.claudeAn
    @State private var eingabe = ""
    @State private var hat = Schluessel.lies() != nil
    @State private var meldung = ""
    @State private var prueft = false

    var body: some View {
        NavigationStack {
            Form {
                Section("Auf diesem Gerät") {
                    Text(KI.appleGrund() ?? "Die KI von Apple ist bereit. Sie braucht kein Internet, kostet nichts, und nichts verlässt das Gerät.")
                }
                Section {
                    Toggle("Claude über das Internet nutzen", isOn: $an).onChange(of: an) { _, neu in KI.claudeAn = neu }
                    if an {
                        if hat {
                            LabeledContent("Zugang", value: "gespeichert")
                            LabeledContent("Heute genutzt", value: "\(KI.heuteGenutzt) von höchstens \(KI.tageslimit)")
                            Button("Zugang löschen", role: .destructive) { Schluessel.loesche(); hat = false; meldung = "" }
                        } else {
                            SecureField("API-Schlüssel", text: $eingabe).autocorrectionDisabled()
                            Button(prueft ? "Wird geprüft …" : "Prüfen und speichern", action: speichere).disabled(eingabe.isEmpty || prueft)
                        }
                    }
                    if !meldung.isEmpty { Text(meldung) }
                } header: { Text("Claude von Anthropic") } footer: {
                    Text("Claude erklärt ausführlicher und erkennt Hausaufgaben auf Fotos. Dafür gehen die Aufgabe, die Antwort deines Kindes, die Fragen, die es zu einer Aufgabe tippt, die Klasse, das Lieblingsthema und Fotos an Anthropic. Der Name geht nicht mit. Anthropic bewahrt die Daten bei diesem Modell 30 Tage auf. Den Schlüssel erstellst du unter platform.claude.com. Abgerechnet wird nach Verbrauch über dein Konto dort. Der Schlüssel liegt nur im Schlüsselbund dieses Geräts.")
                }
            }
            .formStyle(.grouped).navigationTitle("KI-Hilfe")
            .toolbar { ToolbarItem(placement: .confirmationAction) { Button("Fertig") { zu() } } }
        }
        #if os(macOS)
        .frame(width: 520, height: 560)
        #endif
    }
    private func speichere() {
        let s = eingabe.trimmingCharacters(in: .whitespacesAndNewlines); prueft = true; meldung = ""
        Task {
            if let f = await KI.pruefe(s) { meldung = f } else if Schluessel.setze(s) { hat = true; eingabe = ""; meldung = "Der Zugang funktioniert." } else { meldung = "Der Schlüsselbund hat den Zugang nicht angenommen." }
            prueft = false
        }
    }
}
