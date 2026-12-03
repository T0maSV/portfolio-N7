// Renders a one-page HTML CV or cover letter to an A4 PDF with WebKit (no dependency).
// Usage (from the repo root): swift cv/render.swift cv/cv-en.html assets/docs/CV_EN.pdf
// Links in the HTML stay clickable in the PDF.
import AppKit
import WebKit

let args = CommandLine.arguments
guard args.count == 3 else {
  print("usage: swift cv/render.swift <input.html> <output.pdf>")
  exit(1)
}
let cwd = URL(fileURLWithPath: FileManager.default.currentDirectoryPath)
let input = URL(fileURLWithPath: args[1], relativeTo: cwd).standardizedFileURL
let output = URL(fileURLWithPath: args[2], relativeTo: cwd).standardizedFileURL

let a4 = CGRect(x: 0, y: 0, width: 595.28, height: 841.89) // points

final class Renderer: NSObject, WKNavigationDelegate {
  // The page is laid out at 794 × 1123 CSS px and scaled to 75 %, so it fills an A4 page in points.
  // A transform is used, not zoom: with zoom, WebKit enlarges small text and the page overflows.
  let web = WKWebView(frame: a4)

  func start() {
    web.navigationDelegate = self
    web.loadFileURL(input, allowingReadAccessTo: cwd)
  }

  func webView(_ webView: WKWebView, didFinish navigation: WKNavigation!) {
    let js = "document.body.style.transformOrigin = '0 0'; document.body.style.transform = 'scale(0.75)'"
    webView.evaluateJavaScript(js) { _, _ in
      // let images decode before capturing
      DispatchQueue.main.asyncAfter(deadline: .now() + 0.8) { self.capture() }
    }
  }

  func capture() {
    let config = WKPDFConfiguration()
    config.rect = a4
    web.createPDF(configuration: config) { result in
      switch result {
      case .success(let data):
        do {
          try data.write(to: output)
          print("written \(output.path)")
          exit(0)
        } catch {
          print("write error: \(error)")
          exit(3)
        }
      case .failure(let error):
        print("error: \(error)")
        exit(4)
      }
    }
  }

  func webView(_ webView: WKWebView, didFail navigation: WKNavigation!, withError error: Error) {
    print("load error: \(error)")
    exit(5)
  }
}

let app = NSApplication.shared
let renderer = Renderer()
renderer.start()
app.run()
