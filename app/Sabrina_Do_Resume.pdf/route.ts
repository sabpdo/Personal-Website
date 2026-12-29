import { profile, resume } from "@/lib/content";

export const dynamic = "force-static";

type Line = { text: string; size?: number; bold?: boolean; gap?: number; indent?: number };

function wrap(text: string, max: number): string[] {
  const words = text.replace(/[–—]/g, "-").replace(/[‘’]/g, "'").replace(/[“”]/g, '"').split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    if ((cur + " " + w).trim().length > max && cur) { lines.push(cur); cur = w; }
    else cur = (cur + " " + w).trim();
  }
  if (cur) lines.push(cur);
  return lines;
}

function buildLines(): Line[] {
  const lines: Line[] = [
    { text: "Sabrina Do", size: 22, bold: true, gap: 4 },
    { text: "Software Engineer at Instagram (Meta)", size: 11, gap: 2 },
    { text: `New York  |  ${profile.email}  |  github.com/sabpdo  |  linkedin.com/in/sabrina-phuonglan-do`, size: 9, gap: 14 },
  ];
  const section = (title: string) => lines.push({ text: title.toUpperCase(), size: 11, bold: true, gap: 6 });
  const jobs = (list: typeof resume.experience) => {
    for (const j of list) {
      lines.push({ text: `${j.company} - ${j.title}`, size: 10.5, bold: true, gap: 1 });
      lines.push({ text: [j.dates, j.location].filter(Boolean).join("  |  "), size: 9, gap: 3 });
      for (const b of j.bullets) for (const w of wrap(b, 102)) lines.push({ text: w, size: 9.5, indent: 14, gap: 1 });
      lines.push({ text: "", size: 4, gap: 5 });
    }
  };
  section("Experience"); jobs(resume.experience);
  const ed = resume.education;
  section("Education");
  lines.push({ text: ed.school, size: 10.5, bold: true, gap: 1 });
  lines.push({ text: `${ed.degree}  |  ${ed.years}  |  ${ed.gpa}`, size: 9.5, gap: 3 });
  for (const w of wrap(`Classes: ${ed.classes.join(", ")}`, 108)) lines.push({ text: w, size: 9.5, gap: 1 });
  for (const w of wrap(`Awards: ${ed.awards.join(" | ")}`, 108)) lines.push({ text: w, size: 9.5, gap: 1 });
  for (const w of wrap(`Organizations: ${ed.orgs.join(" | ")}`, 108)) lines.push({ text: w, size: 9.5, gap: 10 });
  section("Research"); jobs(resume.research);
  section("Fellowships & Programs"); jobs(resume.fellowships);
  section("Leadership & Service"); jobs(resume.leadership);
  section("Skills");
  for (const w of wrap(resume.skills.join(", "), 108)) lines.push({ text: w, size: 9.5, gap: 1 });
  return lines;
}

function esc(s: string) { return s.replace(/[–—]/g, "-").replace(/[^\x20-\x7E]/g, "").replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)"); }

function makePdf(lines: Line[]): Buffer {
  const pages: string[] = [];
  let ops: string[] = [];
  let y = 742;
  const flush = () => { pages.push(ops.join("\n")); ops = []; y = 742; };
  for (const l of lines) {
    const size = l.size ?? 10;
    const lh = size * 1.35 + (l.gap ?? 0);
    if (y - lh < 48) flush();
    if (l.text) ops.push(`BT /${l.bold ? "F2" : "F1"} ${size} Tf ${54 + (l.indent ?? 0)} ${y.toFixed(1)} Td (${esc(l.text)}) Tj ET`);
    y -= lh;
  }
  if (ops.length) flush();
  const objects: string[] = [];
  const add = (body: string) => { objects.push(body); return objects.length; };
  const font1 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  const font2 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
  const pageIds: number[] = [];
  for (const content of pages) {
    const streamId = add(`<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}\nendstream`);
    pageIds.push(add(`<< /Type /Page /Parent PAGES /MediaBox [0 0 612 792] /Resources << /Font << /F1 ${font1} 0 R /F2 ${font2} 0 R >> >> /Contents ${streamId} 0 R >>`));
  }
  const pagesId = add(`<< /Type /Pages /Kids [${pageIds.map((i) => `${i} 0 R`).join(" ")}] /Count ${pageIds.length} >>`);
  const catalogId = add(`<< /Type /Catalog /Pages ${pagesId} 0 R >>`);
  let pdf = "%PDF-1.4\n";
  const offsets: number[] = [];
  objects.forEach((body, i) => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${i + 1} 0 obj\n${body.replace("PAGES", `${pagesId} 0 R`)}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const o of offsets) pdf += `${String(o).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xref}\n%%EOF`;
  return Buffer.from(pdf, "utf8");
}

export function GET() {
  return new Response(new Uint8Array(makePdf(buildLines())), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'inline; filename="Sabrina_Do_Resume.pdf"',
      "Cache-Control": "public, max-age=3600",
    },
  });
}
