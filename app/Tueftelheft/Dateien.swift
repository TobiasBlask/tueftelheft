import WebKit
import UniformTypeIdentifiers

/// Liefert die Web-Dateien aus dem App-Paket unter einer festen Adresse aus.
final class Dateien: NSObject, WKURLSchemeHandler {
    static let schema = "tueftelheft"
    private let wurzel = Bundle.main.resourceURL!.appending(path: "web").standardizedFileURL

    func webView(_ w: WKWebView, start task: WKURLSchemeTask) {
        let url = task.request.url!
        let datei = wurzel.appending(path: url.path).standardizedFileURL
        guard datei.path.hasPrefix(wurzel.path + "/"), let daten = try? Data(contentsOf: datei) else {
            task.didFailWithError(URLError(.fileDoesNotExist)); return
        }
        let typ = UTType(filenameExtension: datei.pathExtension)?.preferredMIMEType ?? "application/octet-stream"
        let kopf = ["Content-Type": typ + (typ.hasPrefix("text") ? "; charset=utf-8" : ""), "Content-Length": String(daten.count), "Cache-Control": "no-store"]
        task.didReceive(HTTPURLResponse(url: url, statusCode: 200, httpVersion: "HTTP/1.1", headerFields: kopf)!)
        task.didReceive(daten)
        task.didFinish()
    }
    func webView(_ w: WKWebView, stop task: WKURLSchemeTask) {}
}
