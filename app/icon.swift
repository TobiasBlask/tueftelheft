// Zeichnet das App-Symbol (1024 px) als PNG: swift app/icon.swift ziel.png [rund]
import AppKit
let rund = CommandLine.arguments.count > 2
let n = 1024, rep = NSBitmapImageRep(bitmapDataPlanes: nil, pixelsWide: n, pixelsHigh: n, bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false, colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0)!
NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
let c = NSGraphicsContext.current!.cgContext
func f(_ h: Int) -> CGColor { CGColor(red: CGFloat(h >> 16 & 255) / 255, green: CGFloat(h >> 8 & 255) / 255, blue: CGFloat(h & 255) / 255, alpha: 1) }
let tinte = f(0x1b2559)
if rund { c.addPath(CGPath(roundedRect: CGRect(x: 100, y: 100, width: 824, height: 824), cornerWidth: 186, cornerHeight: 186, transform: nil)); c.clip() }
c.setFillColor(f(0x2f7de1)); c.fill(CGRect(x: 0, y: 0, width: n, height: n))
c.setStrokeColor(CGColor(red: 1, green: 1, blue: 1, alpha: 0.16)); c.setLineWidth(6)
for i in stride(from: 32, to: n, by: 96) { c.move(to: CGPoint(x: i, y: 0)); c.addLine(to: CGPoint(x: i, y: n)); c.move(to: CGPoint(x: 0, y: i)); c.addLine(to: CGPoint(x: n, y: i)) }
c.strokePath()
// Spitz (Koordinaten 80 × 110, y nach unten)
let s: CGFloat = rund ? 5.7 : 6.9
c.translateBy(x: 512, y: 512); c.rotate(by: -0.16); c.scaleBy(x: s, y: -s); c.translateBy(x: -40, y: -55)
c.setLineWidth(4); c.setLineJoin(.round); c.setLineCap(.round); c.setStrokeColor(tinte)
func poly(_ p: [(CGFloat, CGFloat)], _ farbe: Int, _ rand: Bool = true) { c.beginPath(); c.move(to: CGPoint(x: p[0].0, y: p[0].1)); p.dropFirst().forEach { c.addLine(to: CGPoint(x: $0.0, y: $0.1)) }; c.closePath(); c.setFillColor(f(farbe)); c.drawPath(using: rand ? .fillStroke : .fill) }
c.addPath(CGPath(roundedRect: CGRect(x: 18, y: 80, width: 44, height: 26), cornerWidth: 9, cornerHeight: 9, transform: nil)); c.setFillColor(f(0xf0588c)); c.drawPath(using: .fillStroke)
poly([(18, 34), (62, 34), (62, 90), (18, 90)], 0xffc933)
poly([(18, 34), (40, 4), (62, 34)], 0xffe3b8)
poly([(33, 13.5), (40, 4), (47, 13.5)], 0x1b2559, false)
c.setFillColor(tinte); c.fillEllipse(in: CGRect(x: 26, y: 49, width: 10, height: 10)); c.fillEllipse(in: CGRect(x: 44, y: 49, width: 10, height: 10))
c.beginPath(); c.move(to: CGPoint(x: 29, y: 66)); c.addQuadCurve(to: CGPoint(x: 51, y: 66), control: CGPoint(x: 40, y: 81)); c.closePath(); c.fillPath()
try rep.representation(using: .png, properties: [:])!.write(to: URL(fileURLWithPath: CommandLine.arguments[1]))
