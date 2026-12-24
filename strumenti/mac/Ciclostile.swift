// Ciclostile per Mac: una finestra con le stesse pagine di app/ e calendari/, disegnate dal motore di Safari che c'è già nel Mac. La compila app.sh.
// Con -D PROVA nasce una seconda copia, mai pubblicata, che prova.sh comanda da fuori (in fondo al file).
import Cocoa
import WebKit

let programma = Bundle.main.resourceURL!.appendingPathComponent("programma", isDirectory: true).standardizedFileURL

final class Avvio: NSObject, NSApplicationDelegate, WKNavigationDelegate, WKUIDelegate, WKDownloadDelegate {
  var finestra: NSWindow!, vista: WKWebView!, arrivi: [ObjectIdentifier: (da: URL, a: URL)] = [:]

  func applicationDidFinishLaunching(_ n: Notification) {
    let c = WKWebViewConfiguration(); prepara(c)
    vista = WKWebView(frame: NSRect(x: 0, y: 0, width: 1440, height: 900), configuration: c); vista.navigationDelegate = self; vista.uiDelegate = self
    finestra = NSWindow(contentRect: vista.frame, styleMask: [.titled, .closable, .miniaturizable, .resizable], backing: .buffered, defer: false)
    finestra.title = "Ciclostile"; finestra.contentView = vista; finestra.contentMinSize = NSSize(width: 380, height: 500); finestra.isReleasedWhenClosed = false; finestra.tabbingMode = .disallowed
    finestra.center(); if !inProva { finestra.setFrameAutosaveName("Ciclostile") }
    NSApp.mainMenu = menu(); volantini(); finestra.makeKeyAndOrderFront(nil); finestra.makeFirstResponder(vista); NSApp.activate(ignoringOtherApps: true); pronta()
  }
  func applicationShouldTerminateAfterLastWindowClosed(_ a: NSApplication) -> Bool { true }
  // il lavoro si salva da solo poco dopo ogni modifica: se si esce prima, la pagina lo registra adesso
  func applicationShouldTerminate(_ a: NSApplication) -> NSApplication.TerminateReply {
    guard vista != nil else { return .terminateNow }
    vista.evaluateJavaScript("dispatchEvent(new Event('beforeunload',{cancelable:true}));0") { _, _ in DispatchQueue.main.asyncAfter(deadline: .now() + 0.6) { a.reply(toApplicationShouldTerminate: true) } }
    return .terminateLater
  }

  func apri(_ pagina: String) { vista.loadFileURL(programma.appendingPathComponent(pagina), allowingReadAccessTo: programma) }
  @objc func volantini() { apri("app/index.html") }
  @objc func calendari() { apri("calendari/index.html") }
  @objc func piuGrande() { vista.pageZoom = min(vista.pageZoom + 0.1, 2) }
  @objc func piuPiccolo() { vista.pageZoom = max(vista.pageZoom - 0.1, 0.5) }
  @objc func grandezzaVera() { vista.pageZoom = 1 }

  // resta sulle pagine di Ciclostile; un indirizzo Internet scelto con un clic si apre nel browser
  func webView(_ v: WKWebView, decidePolicyFor n: WKNavigationAction, decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
    guard let u = n.request.url else { return decisionHandler(.cancel) }
    if n.shouldPerformDownload { return decisionHandler(u.scheme == "blob" || u.scheme == "data" ? .download : .cancel) }
    if u.isFileURL && u.standardizedFileURL.path.hasPrefix(programma.path + "/") { return decisionHandler(.allow) }
    fuori(u, n); decisionHandler(.cancel)
  }
  func webView(_ v: WKWebView, createWebViewWith c: WKWebViewConfiguration, for n: WKNavigationAction, windowFeatures f: WKWindowFeatures) -> WKWebView? { if let u = n.request.url { fuori(u, n) }; return nil }
  func fuori(_ u: URL, _ n: WKNavigationAction) { if n.navigationType == .linkActivated, ["https", "http", "mailto"].contains(u.scheme ?? "") { NSWorkspace.shared.open(u) } }

  // esportazioni: chiede dove salvare, scrive in una cartella provvisoria e solo alla fine mette il file al suo posto
  func webView(_ v: WKWebView, navigationAction: WKNavigationAction, didBecome d: WKDownload) { d.delegate = self }
  func download(_ d: WKDownload, decideDestinationUsing r: URLResponse, suggestedFilename nome: String, completionHandler ok: @escaping (URL?) -> Void) {
    dove((nome as NSString).lastPathComponent) { [self] a in
      guard let a = a, let t = try? FileManager.default.url(for: .itemReplacementDirectory, in: .userDomainMask, appropriateFor: a, create: true) else { return ok(nil) }
      let da = t.appendingPathComponent("arrivo"); arrivi[ObjectIdentifier(d)] = (da, a); ok(da)
    }
  }
  func dove(_ nome: String, _ ok: @escaping (URL?) -> Void) {
    if let c = cartellaProva { return ok(c.appendingPathComponent(nome)) }
    let p = NSSavePanel(); p.nameFieldStringValue = nome; p.canCreateDirectories = true; p.isExtensionHidden = false; p.directoryURL = FileManager.default.urls(for: .downloadsDirectory, in: .userDomainMask).first
    p.beginSheetModal(for: finestra) { ok($0 == .OK ? p.url : nil) }
  }
  func downloadDidFinish(_ d: WKDownload) {
    guard let x = arrivi.removeValue(forKey: ObjectIdentifier(d)) else { return }
    do { if FileManager.default.fileExists(atPath: x.a.path) { _ = try FileManager.default.replaceItemAt(x.a, withItemAt: x.da) } else { try FileManager.default.moveItem(at: x.da, to: x.a) } } catch { avviso("Non riesco a salvare «\(x.a.lastPathComponent)».", error.localizedDescription) }
    try? FileManager.default.removeItem(at: x.da.deletingLastPathComponent())
  }
  func download(_ d: WKDownload, didFailWithError e: Error, resumeData: Data?) { guard let x = arrivi.removeValue(forKey: ObjectIdentifier(d)) else { return }; try? FileManager.default.removeItem(at: x.da.deletingLastPathComponent()); avviso("Non riesco a salvare «\(x.a.lastPathComponent)».", e.localizedDescription) }
  func avviso(_ t: String, _ i: String) { let a = NSAlert(); a.messageText = t; a.informativeText = i; a.beginSheetModal(for: finestra) }

  func webView(_ v: WKWebView, runOpenPanelWith o: WKOpenPanelParameters, initiatedByFrame f: WKFrameInfo, completionHandler ok: @escaping ([URL]?) -> Void) {
    let p = NSOpenPanel(); p.allowsMultipleSelection = o.allowsMultipleSelection; p.canChooseDirectories = false; p.beginSheetModal(for: finestra) { ok($0 == .OK ? p.urls : nil) }
  }
  func webViewWebContentProcessDidTerminate(_ v: WKWebView) { volantini() }

  func menu() -> NSMenu {
    let m = NSMenu()
    func gruppo(_ t: String, _ voci: [(String, Selector, String, NSEvent.ModifierFlags, AnyObject?)?]) {
      let s = NSMenu(title: t); for v in voci { if let v = v { let i = NSMenuItem(title: v.0, action: v.1, keyEquivalent: v.2); i.keyEquivalentModifierMask = v.3; i.target = v.4; s.addItem(i) } else { s.addItem(.separator()) } }
      let i = NSMenuItem(); i.submenu = s; m.addItem(i)
    }
    gruppo("Ciclostile", [("Informazioni su Ciclostile", #selector(NSApplication.orderFrontStandardAboutPanel(_:)), "", [], nil), nil, ("Nascondi Ciclostile", #selector(NSApplication.hide(_:)), "h", .command, nil), ("Nascondi altre", #selector(NSApplication.hideOtherApplications(_:)), "h", [.command, .option], nil), nil, ("Esci da Ciclostile", #selector(NSApplication.terminate(_:)), "q", .command, nil)])
    gruppo("Modifica", [("Annulla", Selector(("undo:")), "z", .command, nil), ("Ripeti", Selector(("redo:")), "z", [.command, .shift], nil), nil, ("Taglia", #selector(NSText.cut(_:)), "x", .command, nil), ("Copia", #selector(NSText.copy(_:)), "c", .command, nil), ("Incolla", #selector(NSText.paste(_:)), "v", .command, nil), ("Seleziona tutto", #selector(NSText.selectAll(_:)), "a", .command, nil)])
    gruppo("Vista", [("Volantini", #selector(volantini), "1", .command, self), ("Calendari", #selector(calendari), "2", .command, self), nil, ("Più grande", #selector(piuGrande), "+", .command, self), ("Più piccolo", #selector(piuPiccolo), "-", .command, self), ("Grandezza vera", #selector(grandezzaVera), "0", .command, self), nil, ("A tutto schermo", #selector(NSWindow.toggleFullScreen(_:)), "f", [.command, .control], nil)])
    gruppo("Finestra", [("Contrai", #selector(NSWindow.performMiniaturize(_:)), "m", .command, nil), ("Chiudi", #selector(NSWindow.performClose(_:)), "w", .command, nil)])
    return m
  }

  #if !PROVA
  let inProva = false, cartellaProva: URL? = nil
  func prepara(_ c: WKWebViewConfiguration) {}
  func pronta() {}
  #else
  // legge un comando JSON per riga e risponde con una riga: lo usa pilota.mjs, che fa le veci di chrome.mjs
  let inProva = true, cartellaProva: URL? = ProcessInfo.processInfo.environment["CICLOSTILE_SCARICA"].map { URL(fileURLWithPath: $0) }
  func prepara(_ c: WKWebViewConfiguration) {
    // senza questo WebKit nasconde il testo degli errori degli script aperti da file
    if ProcessInfo.processInfo.environment["CICLOSTILE_DIAGNOSI"] != nil { c.preferences.setValue(true, forKey: "allowFileAccessFromFileURLs") }
    c.userContentController.addUserScript(WKUserScript(source: "window.__errori=[];addEventListener('error',e=>__errori.push([e.message||e.target?.src||e,e.filename,e.lineno,e.colno,location.hash].join(' ')));addEventListener('unhandledrejection',e=>__errori.push(String(e.reason?.stack||e.reason)))", injectionTime: .atDocumentStart, forMainFrameOnly: true))
  }
  func pronta() { Thread.detachNewThread { while let r = readLine() { DispatchQueue.main.async { self.comando(r) } }; DispatchQueue.main.async { NSApp.terminate(nil) } } }
  func rispondi(_ id: Int, _ v: Any?, _ e: String? = nil) { var o: [String: Any] = ["id": id, "v": v ?? NSNull()]; if let e = e { o["errore"] = e }; let d = try! JSONSerialization.data(withJSONObject: o); FileHandle.standardOutput.write(d + Data([10])) }
  func comando(_ r: String) {
    guard let o = (try? JSONSerialization.jsonObject(with: Data(r.utf8))) as? [String: Any], let id = o["id"] as? Int, let c = o["c"] as? String else { return }
    switch c {
    case "carica": rispondi(id, vista.isLoading)
    case "js": vista.callAsyncJavaScript(o["f"] as! String, arguments: [:], in: nil, in: .page) { q in switch q { case .success(let v): self.rispondi(id, v as? String); case .failure(let e): self.rispondi(id, nil, "\((e as NSError).userInfo)") } }
    case "misura": finestra.setContentSize(NSSize(width: o["w"] as! Int, height: o["h"] as! Int)); rispondi(id, ["w": vista.frame.width, "h": vista.frame.height])
    case "foto": vista.takeSnapshot(with: nil) { i, e in
      guard let t = i?.tiffRepresentation, let b = NSBitmapImageRep(data: t), let j = b.representation(using: .jpeg, properties: [.compressionFactor: 0.82]) else { return self.rispondi(id, nil, "foto: \(String(describing: e))") }
      do { try j.write(to: URL(fileURLWithPath: o["file"] as! String)); self.rispondi(id, true) } catch { self.rispondi(id, nil, "\(error)") } }
    case "mouse":
      let t: NSEvent.EventType = ["mousePressed": .leftMouseDown, "mouseReleased": .leftMouseUp, "mouseMoved": .leftMouseDragged][o["type"] as! String]!
      let p = NSPoint(x: (o["x"] as! NSNumber).doubleValue, y: Double(vista.frame.height) - (o["y"] as! NSNumber).doubleValue)
      finestra.sendEvent(NSEvent.mouseEvent(with: t, location: p, modifierFlags: [], timestamp: ProcessInfo.processInfo.systemUptime, windowNumber: finestra.windowNumber, context: nil, eventNumber: id, clickCount: 1, pressure: t == .leftMouseUp ? 0 : 1)!); rispondi(id, true)
    case "tasto":
      let k = o["key"] as! String, tasti: [String: (String, UInt16)] = ["Escape": ("\u{1B}", 53), "Delete": ("\u{F728}", 117), "Enter": ("\r", 36), "z": ("z", 6)], x = tasti[k]!, giu = o["type"] as! String == "keyDown"
      finestra.sendEvent(NSEvent.keyEvent(with: giu ? .keyDown : .keyUp, location: .zero, modifierFlags: o["mod"] as! Bool ? .command : [], timestamp: ProcessInfo.processInfo.systemUptime, windowNumber: finestra.windowNumber, context: nil, characters: x.0, charactersIgnoringModifiers: x.0, isARepeat: false, keyCode: x.1)!); rispondi(id, true)
    case "menu": let v = NSApp.mainMenu!.items.compactMap { $0.submenu?.items.first { $0.title == o["voce"] as! String } }.first!; rispondi(id, NSApp.sendAction(v.action!, to: v.target, from: v))
    default: rispondi(id, nil, "comando sconosciuto")
    }
  }
  #endif
}

let avvio = Avvio(); NSApplication.shared.setActivationPolicy(.regular); NSApp.delegate = avvio; NSApp.run()
