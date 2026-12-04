/**
 * Verifies the generated resume PDF: file validity, metadata,
 * extractable text content, and required sections from the user's resume.
 * Run: npm run resume:verify
 */
import { readFileSync, existsSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { PDFParse } from "pdf-parse";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const PDF = join(root, "public", "Darnish_Sivaraj_Robotics_Automation_Resume.pdf");

let failures = 0;
function check(label, ok, extra = "") {
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${extra ? ` — ${extra}` : ""}`);
  if (!ok) failures += 1;
}

check("PDF file exists", existsSync(PDF));
const size = existsSync(PDF) ? statSync(PDF).size : 0;
check("PDF non-trivial size", size > 3000, `${size} bytes`);

const buf = readFileSync(PDF);
check("PDF header", buf.subarray(0, 5).toString() === "%PDF-");

const parser = new PDFParse({ data: buf });
const textResult = await parser.getText();
const t = textResult.text ?? "";
const pages = textResult.pages?.length ?? textResult.total ?? 0;
check("Clean page count (1-2 pages)", pages >= 1 && pages <= 2, `${pages} page(s)`);
check("Text extractable", t.trim().length > 1200, `${t.trim().length} chars`);

const infoParser = new PDFParse({ data: buf });
const info = await infoParser.getInfo();
const title = info?.info?.Title ?? "";
const author = info?.info?.Author ?? "";
check("Metadata title", title.includes("S Darnish"), title || "(none)");
check("Metadata author", author.includes("S Darnish"), author || "(none)");

for (const s of [
  "S Darnish",
  "darnishcnpm@gmail.com",
  "github.com/IZUMI-Xprime",
  "linkedin.com/in/darnish-sivaraj-395199242",
  "Coimbatore",
  "PSG College of Technology",
  "8.08",
  "PSG Polytechnic College",
  "95%",
  "PROFESSIONAL SUMMARY",
  "TECHNICAL SKILLS",
  "MegaDetector",
  "Arduino UNO Q",
  "Creo 6.0",
  "Fusion 360",
  "SolidWorks",
  "KEY PROJECTS",
  "Hexacopter",
  "Mission Planner",
  "JASC",
  "JANATICS",
  "Aakruti 2026",
  "MASR",
  "INTERNSHIP & EXPERIENCE",
  "ZF Wind Power",
  "Cleco mPro 400",
  "Perfect Dies",
  "Young Entrepreneur School",
  "EDUCATION",
  "ACHIEVEMENTS & HIGHLIGHTS",
  "National Semi-Finalist",
  "AeroBOS",
  "Wildlife Sentinel",
]) {
  check(`Contains "${s}"`, t.includes(s));
}

if (failures > 0) {
  console.error(`\n${failures} check(s) failed.`);
  process.exit(1);
}
console.log("\nAll resume checks passed.");
