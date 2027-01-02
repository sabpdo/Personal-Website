import { profile, resume } from "@/lib/content";

export const dynamic = "force-static";

type Line = { text: string; size?: number; bold?: boolean; gap?: number; indent?: number; tag?: "H1" | "H2" | "P" | "LI" };
type Link = { uri: string; label: string };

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
    { text: "Sabrina Do", size: 22, bold: true, gap: 4, tag: "H1" },
    { text: "Software Engineer at Instagram (Meta)", size: 11, gap: 2 },
    { text: `New York  |  ${profile.email}  |  github.com/sabpdo  |  linkedin.com/in/sabrina-phuonglan-do`, size: 9, gap: 14 },
  ];
  const section = (title: string) => lines.push({ text: title.toUpperCase(), size: 11, bold: true, gap: 6, tag: "H2" });
  const jobs = (list: typeof resume.experience) => {
    for (const j of list) {
      lines.push({ text: `${j.company} - ${j.title}`, size: 10.5, bold: true, gap: 1 });
      lines.push({ text: [j.dates, j.location].filter(Boolean).join("  |  "), size: 9, gap: 3 });
      for (const b of j.bullets) for (const w of wrap(b, 102)) lines.push({ text: w, size: 9.5, indent: 14, gap: 1, tag: "LI" });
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

// Helvetica advance widths (units of 1/1000 em) for the characters the
// contact line uses, so link rectangles land on the drawn text.
function textWidth(text: string, size: number): number {
  const narrow = "iljtfI.,:;|!/' ";
  const wide = "mwMW@";
  let units = 0;
  for (const ch of text) {
    if (narrow.includes(ch)) units += ch === " " ? 278 : 300;
    else if (wide.includes(ch)) units += 850;
    else if (ch >= "A" && ch <= "Z") units += 680;
    else if (ch >= "0" && ch <= "9") units += 556;
    else units += 520;
  }
  return (units / 1000) * size;
}

const CONTACT_LINKS: Link[] = [
  { label: profile.email, uri: `mailto:${profile.email}` },
  { label: "github.com/sabpdo", uri: profile.github },
  { label: "linkedin.com/in/sabrina-phuonglan-do", uri: profile.linkedin },
];

function makePdf(lines: Line[]): Buffer {
  // Tagged PDF: every drawn line is wrapped in marked content
  // (/H1, /H2, /P, /LI with an MCID) and referenced from the
  // structure tree, and the contact line carries real link
  // annotations, so screen readers and link checkers see structure
  // instead of loose text.
  type Placed = { line: Line; x: number; y: number; mcid: number };
  const pages: Placed[][] = [];
  let placed: Placed[] = [];
  let y = 742;
  const flush = () => { pages.push(placed); placed = []; y = 742; };
  for (const l of lines) {
    const size = l.size ?? 10;
    const lh = size * 1.35 + (l.gap ?? 0);
    if (y - lh < 48) flush();
    if (l.text) placed.push({ line: l, x: 54 + (l.indent ?? 0), y, mcid: placed.length });
    y -= lh;
  }
  if (placed.length) flush();

  const objects: string[] = [];
  const add = (body: string) => { objects.push(body); return objects.length; };
  const font1 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>");
  const font2 = add("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");

  // Reserve page object ids first so structure elements can point at them.
  const pageIds = pages.map(() => add("PAGE"));
  const structIds: number[][] = pages.map((pg) => pg.map(() => add("STRUCT")));
  const rootId = add("ROOT");
  const pagesId = add(`<< /Type /Pages /Kids [${pageIds.map((i) => `${i} 0 R`).join(" ")}] /Count ${pageIds.length} >>`);
  const catalogId = add(
    `<< /Type /Catalog /Pages ${pagesId} 0 R /Lang (en-US) ` +
    `/MarkInfo << /Marked true >> /StructTreeRoot ${rootId} 0 R ` +
    `/ViewerPreferences << /DisplayDocTitle true >> >>`,
  );
  const infoId = add(
    `<< /Title (Sabrina Do - Resume) /Author (Sabrina Do) ` +
    `/Subject (Software Engineer at Instagram \(Meta\); MIT computer science) ` +
    `/Keywords (Sabrina Do, resume, software engineer, Instagram, Meta, MIT) >>`,
  );

  pages.forEach((pg, pi) => {
    const ops: string[] = [];
    const annots: string[] = [];
    for (const { line: l, x, y: ly, mcid } of pg) {
      const size = l.size ?? 10;
      ops.push(`/${l.tag ?? "P"} << /MCID ${mcid} >> BDC`);
      ops.push(`BT /${l.bold ? "F2" : "F1"} ${size} Tf ${x} ${ly.toFixed(1)} Td (${esc(l.text)}) Tj ET`);
      ops.push("EMC");
      if (pi === 0) {
        for (const link of CONTACT_LINKS) {
          const at = l.text.indexOf(link.label);
          if (at < 0) continue;
          const x0 = x + textWidth(l.text.slice(0, at), size);
          const x1 = x0 + textWidth(link.label, size);
          const annotId = add(
            `<< /Type /Annot /Subtype /Link /Rect [${x0.toFixed(1)} ${(ly - 2).toFixed(1)} ${x1.toFixed(1)} ${(ly + size).toFixed(1)}] ` +
            `/Border [0 0 0] /A << /S /URI /URI (${esc(link.uri)}) >> >>`,
          );
          annots.push(`${annotId} 0 R`);
        }
      }
    }
    const content = ops.join("\n");
    const streamId = add(`<< /Length ${Buffer.byteLength(content)} >>\nstream\n${content}\nendstream`);
    objects[pageIds[pi] - 1] =
      `<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 612 792] /StructParents ${pi} ` +
      `/Resources << /Font << /F1 ${font1} 0 R /F2 ${font2} 0 R >> >> /Contents ${streamId} 0 R` +
      (annots.length ? ` /Annots [${annots.join(" ")}]` : "") + " >>";
    pg.forEach(({ line: l, mcid }, i) => {
      objects[structIds[pi][i] - 1] =
        `<< /Type /StructElem /S /${l.tag ?? "P"} /P ${rootId} 0 R /Pg ${pageIds[pi]} 0 R /K ${mcid} >>`;
    });
  });
  const parentTree = pages
    .map((pg, pi) => `${pi} [${pg.map((_, i) => `${structIds[pi][i]} 0 R`).join(" ")}]`)
    .join(" ");
  const allStruct = structIds.flat().map((i) => `${i} 0 R`).join(" ");
  objects[rootId - 1] =
    `<< /Type /StructTreeRoot /K [${allStruct}] /ParentTree << /Nums [${parentTree}] >> ` +
    `/ParentTreeNextKey ${pages.length} >>`;

  let pdf = "%PDF-1.7\n";
  const offsets: number[] = [];
  objects.forEach((body, i) => {
    offsets.push(Buffer.byteLength(pdf));
    pdf += `${i + 1} 0 obj\n${body}\nendobj\n`;
  });
  const xref = Buffer.byteLength(pdf);
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (const o of offsets) pdf += `${String(o).padStart(10, "0")} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R /Info ${infoId} 0 R >>\nstartxref\n${xref}\n%%EOF`;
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
