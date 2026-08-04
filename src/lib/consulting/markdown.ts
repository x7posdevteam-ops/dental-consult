function inline(text: string) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[\s(])\*([^*]+)\*/g, "$1<em>$2</em>");
}

/** Minimal markdown -> HTML for the document previews (headings, lists, tables, rules). */
export function markdownToHtml(md: string): string {
  const lines = md.split("\n");
  const out: string[] = [];
  let inUl = false;
  let tableBuf: string[] = [];

  const closeUl = () => {
    if (inUl) {
      out.push("</ul>");
      inUl = false;
    }
  };

  const flushTable = () => {
    if (!tableBuf.length) return;
    const rows = tableBuf
      .filter((r) => !/^\|[\s|:-]+\|$/.test(r.trim()))
      .map((r) =>
        r
          .trim()
          .replace(/^\||\|$/g, "")
          .split("|")
          .map((c) => c.trim()),
      );
    const [head, ...body] = rows;
    if (!head) return;
    out.push("<table><thead><tr>");
    head.forEach((c) => out.push(`<th>${inline(c)}</th>`));

    out.push("</tr></thead><tbody>");
    body.forEach((r) => {
      out.push("<tr>");
      r.forEach((c) => out.push(`<td>${inline(c)}</td>`));
      out.push("</tr>");
    });
    out.push("</tbody></table>");
    tableBuf = [];
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (line.trim().startsWith("|")) {
      closeUl();
      tableBuf.push(line);
      continue;
    }
    flushTable();

    if (!line.trim()) {
      closeUl();
      continue;
    }
    if (/^###\s+/.test(line)) {
      closeUl();
      out.push(`<h3>${inline(line.replace(/^###\s+/, ""))}</h3>`);
    } else if (/^##\s+/.test(line)) {
      closeUl();
      out.push(`<h2>${inline(line.replace(/^##\s+/, ""))}</h2>`);
    } else if (/^#\s+/.test(line)) {
      closeUl();
      out.push(`<h1>${inline(line.replace(/^#\s+/, ""))}</h1>`);
    } else if (/^---+$/.test(line.trim())) {
      closeUl();
      out.push("<hr />");
    } else if (/^[-*]\s+/.test(line.trim())) {
      if (!inUl) {
        out.push("<ul>");
        inUl = true;
      }
      out.push(`<li>${inline(line.trim().replace(/^[-*]\s+/, ""))}</li>`);
    } else {
      closeUl();
      out.push(`<p>${inline(line)}</p>`);
    }
  }
  flushTable();
  closeUl();
  return out.join("\n");
}

/** Opens a print-ready window so the document can be saved as PDF. */
export function printDocument(title: string, markdown: string) {
  const html = markdownToHtml(markdown);
  const win = window.open("", "_blank", "width=900,height=1000");
  if (!win) return false;
  win.document.write(`<!doctype html><html lang="es"><head><meta charset="utf-8" />
<title>${title}</title>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Fraunces:wght@400;600;700&family=Manrope:wght@400;500;700&display=swap" />
<style>
  body { font-family: Manrope, system-ui, sans-serif; color:#2a2320; margin:48px; line-height:1.7; font-size:13px; }
  h1,h2,h3 { font-family: Fraunces, Georgia, serif; }
  h1 { font-size:26px; margin:0 0 12px; }
  h2 { font-size:18px; margin:26px 0 8px; border-bottom:1px solid #e6ded5; padding-bottom:4px; }
  h3 { font-size:15px; margin:16px 0 6px; }
  table { width:100%; border-collapse:collapse; margin:12px 0; font-size:12px; }
  th,td { border:1px solid #e6ded5; padding:7px 9px; text-align:left; }
  th { background:#f7f2ec; }
  ul { margin:8px 0 8px 18px; }
  em { color:#7a6a5d; }
  hr { border:0; border-top:1px solid #e6ded5; margin:20px 0; }
</style></head><body>${html}<script>window.onload = function(){ setTimeout(function(){ window.print(); }, 350); };<\/script></body></html>`);
  win.document.close();
  return true;
}
