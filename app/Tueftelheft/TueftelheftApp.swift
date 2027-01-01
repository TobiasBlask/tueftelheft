import SwiftUI

@main
struct TueftelheftApp: App {
    @StateObject private var eltern = Eltern.shared
    var body: some Scene {
        #if os(macOS)
        Window("Tüftelheft", id: "heft") {
            HeftView().frame(minWidth: 420, minHeight: 600)
                .sheet(isPresented: $eltern.offen, onDismiss: eltern.geschlossen) { ElternAnsicht() }
        }
        .defaultSize(width: 1100, height: 800)
        .commands {
            CommandGroup(replacing: .newItem) {}
            CommandGroup(replacing: .help) {}
            CommandMenu("Gehe zu") {
                Button("Start") { Heft.shared.gehe("#/") }.keyboardShortcut("1")
                Button("Kurse") { Heft.shared.gehe("#/kurse") }.keyboardShortcut("2")
                Button("Mein Heft") { Heft.shared.gehe("#/fortschritt") }.keyboardShortcut("3")
                Button("Profil") { Heft.shared.gehe("#/profil") }.keyboardShortcut("4")
            }
        }
        #else
        WindowGroup {
            HeftView().ignoresSafeArea().persistentSystemOverlays(.hidden)
                .sheet(isPresented: $eltern.offen, onDismiss: eltern.geschlossen) { ElternAnsicht() }
        }
        #endif
    }
}

#if os(macOS)
struct HeftView: NSViewRepresentable {
    func makeNSView(context: Context) -> NSView { Heft.shared.web }
    func updateNSView(_ view: NSView, context: Context) {}
}
#else
struct HeftView: UIViewRepresentable {
    func makeUIView(context: Context) -> UIView { Heft.shared.web }
    func updateUIView(_ view: UIView, context: Context) {}
}
#endif
