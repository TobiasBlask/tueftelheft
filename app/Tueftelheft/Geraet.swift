#if os(macOS)
import AppKit
#else
import UIKit
#endif

@MainActor
enum Geraet {
    static func kopiere(_ text: String) {
        #if os(macOS)
        NSPasteboard.general.clearContents()
        NSPasteboard.general.setString(text, forType: .string)
        #else
        UIPasteboard.general.string = text
        #endif
    }
    static func spuere(_ art: String) {
        #if os(iOS)
        UINotificationFeedbackGenerator().notificationOccurred(art == "falsch" ? .warning : .success)
        #endif
    }
}
