// Run from the repository root: swift scripts/cv/generate.swift
// Uses macOS AppKit/Core Graphics. The editable content is in content.json.
import AppKit
import CoreGraphics

struct Block: Decodable { let kind: String; let text: String; let slug: String? }
let source = URL(fileURLWithPath: "scripts/cv/content.json")
let documents = try JSONDecoder().decode([String: [Block]].self, from: Data(contentsOf: source))
let width: CGFloat = 595.28, height: CGFloat = 841.89, margin: CGFloat = 38
let contentWidth = width - 2 * margin

func styled(_ block: Block) -> NSAttributedString {
    let paragraph = NSMutableParagraphStyle()
    paragraph.lineSpacing = 2.6
    let size: CGFloat = block.kind == "title" ? 24 : ["heading", "page"].contains(block.kind) ? 14 : block.kind == "project" ? 12 : 11.5
    let bold = ["title", "heading", "job", "page", "project"].contains(block.kind)
    let font = NSFont(name: bold ? "Georgia-Bold" : "Helvetica", size: size) ?? NSFont.systemFont(ofSize: size)
    if block.kind == "bullet" { paragraph.headIndent = 12 }
    return NSAttributedString(string: (block.kind == "bullet" ? "• " : "") + block.text,
        attributes: [.font: font, .foregroundColor: block.slug == nil ? NSColor.black : NSColor(red: 0.16, green: 0.18, blue: 0.65, alpha: 1), .paragraphStyle: paragraph])
}
func measured(_ block: Block) -> CGFloat {
    ceil(styled(block).boundingRect(with: NSSize(width: contentWidth, height: 10000), options: [.usesLineFragmentOrigin, .usesFontLeading]).height)
}
func gap(_ block: Block) -> CGFloat { ["page","heading","project"].contains(block.kind) ? 13 : 5 }

for language in ["FR", "EN"] {
    let blocks = documents[language]!
    var pages: [[Block]] = [[]]
    var used: CGFloat = 0
    let available = height - 2 * margin - 14
    for (index, block) in blocks.enumerated() {
        if block.kind == "page" { pages.append([]); used = 0 }
        let required = gap(block) + measured(block)
        var keep = required
        if ["heading", "job"].contains(block.kind) {
            for next in blocks.dropFirst(index + 1).prefix(block.kind == "job" ? 2 : 1) { keep += gap(next) + measured(next) }
        }
        // Keep shorter project entries together, including their technology line.
        if block.kind == "project" {
            let following = blocks.dropFirst(index + 1).prefix { !["project", "page", "job", "heading"].contains($0.kind) }
            let groupHeight = required + following.reduce(CGFloat(0)) { $0 + gap($1) + measured($1) }
            if groupHeight <= available { keep = groupHeight }
        }
        if used + keep > available && !pages[pages.count - 1].isEmpty { pages.append([]); used = 0 }
        pages[pages.count - 1].append(block)
        used += required
    }
    let output = URL(fileURLWithPath: "public/cv/Mohamed-Amine-Gharrab-CV-\(language).pdf")
    var box = CGRect(x: 0, y: 0, width: width, height: height)
    let metadata: [CFString: Any] = [kCGPDFContextTitle: "Mohamed Amine Gharrab - CV \(language)", kCGPDFContextAuthor: "Mohamed Amine Gharrab"]
    guard let pdf = CGContext(output as CFURL, mediaBox: &box, metadata as CFDictionary) else { fatalError("Cannot create PDF") }
    for (index, page) in pages.enumerated() {
        pdf.beginPDFPage(nil)
        pdf.saveGState()
        pdf.translateBy(x: 0, y: height); pdf.scaleBy(x: 1, y: -1)
        let graphics = NSGraphicsContext(cgContext: pdf, flipped: true)
        NSGraphicsContext.saveGraphicsState(); NSGraphicsContext.current = graphics
        var y = margin
        for block in page {
            y += gap(block)
            let h = measured(block)
            styled(block).draw(with: CGRect(x: margin, y: y, width: contentWidth, height: h + 1), options: [.usesLineFragmentOrigin, .usesFontLeading])
            let links = ["Email": "mailto:contact.maminegh@gmail.com", "Téléphone": "tel:+212644589207", "Phone": "tel:+212644589207", "LinkedIn": "https://linkedin.com/in/m-amine-gharrab", "GitHub": "https://github.com/M-A-Gharr", "Portfolio": "https://www.maminegh.com"]
            if let link = links.first(where: { block.text.hasPrefix($0.key) }), let url = URL(string: link.value) {
                pdf.setURL(url as CFURL, for: CGRect(x: margin, y: height - y - h, width: contentWidth, height: h))
            }
            if let slug = block.slug {
                let prefix = language == "FR" ? "fr/etudes-de-cas" : "case-studies"
                let url = URL(string: "https://www.maminegh.com/\(prefix)/\(slug)/")!
                pdf.setURL(url as CFURL, for: CGRect(x: margin, y: height - y - h, width: contentWidth, height: h))
            }
            y += h
        }
        let footer = "CV - Mohamed Amine Gharrab (\(language))    |    \(index + 1) / \(pages.count)"
        (footer as NSString).draw(at: NSPoint(x: margin, y: height - 27), withAttributes: [.font: NSFont.systemFont(ofSize: 7), .foregroundColor: NSColor.darkGray])
        NSGraphicsContext.restoreGraphicsState(); pdf.restoreGState(); pdf.endPDFPage()
    }
    pdf.closePDF()
    print("\(language): \(pages.count) pages - \(output.path)")
}
