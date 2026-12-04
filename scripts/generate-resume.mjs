/**
 * Generates S Darnish's updated ATS-friendly engineering resume PDF
 * directly from his supplied resume content and verified portfolio links.
 * Run: npm run resume
 */
import PDFDocument from "pdfkit";
import { mkdirSync, createWriteStream } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public");
mkdirSync(outDir, { recursive: true });
const OUT = join(outDir, "Darnish_Sivaraj_Robotics_Automation_Resume.pdf");

const NAME = "S Darnish";
const HEADLINE =
  "Aspiring Robotics & AI Engineer — Autonomous Systems — Computer Vision — Automation";
const LOCATION = "Coimbatore, Tamil Nadu";
const EMAIL = "darnishcnpm@gmail.com";
const LINKEDIN = "https://www.linkedin.com/in/darnish-sivaraj-395199242/";
const LINKEDIN_SHORT = "linkedin.com/in/darnish-sivaraj-395199242";
const GITHUB = "https://github.com/IZUMI-Xprime";
const GITHUB_SHORT = "github.com/IZUMI-Xprime";

const INK = "#111111";
const MUTED = "#444444";
const RULE = "#999999";
const LINK = "#0b4ea2";

const doc = new PDFDocument({
  size: "A4",
  margins: { top: 26, bottom: 26, left: 34, right: 34 },
});
doc.info.Title = "S Darnish — Robotics & AI Engineering Resume";
doc.info.Author = "S Darnish (Darnish Sivaraj)";
doc.info.Subject =
  "Aspiring Robotics & AI Engineer — Autonomous Systems, Computer Vision, Automation, Embedded & PCB Design";
doc.info.Keywords =
  "S Darnish, Darnish Sivaraj, Robotics, AI, Computer Vision, YOLOv8, MegaDetector, ESP32, Arduino UNO Q, SolidWorks, Creo, Fusion 360, ZF Wind Power, Aakruti 2026, PSG College of Technology";
doc.info.Creator = "S Darnish portfolio (pdfkit)";

const stream = doc.pipe(createWriteStream(OUT));

const W = doc.page.width - doc.page.margins.left - doc.page.margins.right;
const PAGE_LIMIT = doc.page.height - doc.page.margins.bottom;
let y = doc.y;

function ensureSpace(minNeeded = 42) {
  if (y + minNeeded > PAGE_LIMIT) {
    doc.addPage();
    y = doc.page.margins.top;
    doc.y = y;
  }
}

function rule() {
  y += 3;
  doc
    .strokeColor(RULE)
    .lineWidth(0.75)
    .moveTo(doc.page.margins.left, y)
    .lineTo(doc.page.margins.left + W, y)
    .stroke();
  y += 6;
  doc.y = y;
}

function heading(text) {
  ensureSpace(34);
  doc.fillColor(INK).font("Helvetica-Bold").fontSize(10);
  doc.text(text.toUpperCase(), doc.page.margins.left, y, { width: W });
  y = doc.y + 1.5;
  doc
    .strokeColor(RULE)
    .lineWidth(0.5)
    .moveTo(doc.page.margins.left, y)
    .lineTo(doc.page.margins.left + W, y)
    .stroke();
  y += 4.5;
  doc.y = y;
}

function para(text, size = 8.6, gap = 2) {
  ensureSpace(24);
  doc.fillColor(INK).font("Helvetica").fontSize(size);
  doc.text(text, doc.page.margins.left, y, { width: W, lineGap: 1.15, align: "justify" });
  y = doc.y + gap;
  doc.y = y;
}

function bullet(text, boldLead = null, size = 8.5) {
  ensureSpace(18);
  const x = doc.page.margins.left + 10;
  doc.fillColor(INK).font("Helvetica").fontSize(size);
  doc.text("•", doc.page.margins.left, y, { width: 10 });
  if (boldLead) {
    doc.font("Helvetica-Bold").text(boldLead, x, y, { continued: true });
    doc.font("Helvetica").text(" " + text, { width: W - 10, lineGap: 1.1 });
  } else {
    doc.font("Helvetica").text(text, x, y, { width: W - 10, lineGap: 1.1 });
  }
  y = doc.y + 1.5;
  doc.y = y;
}

// ── Header ──
doc.fillColor(INK).font("Helvetica-Bold").fontSize(18);
doc.text(NAME, doc.page.margins.left, y, { width: W, align: "center" });
y = doc.y + 1.5;
doc.font("Helvetica").fontSize(8.8).fillColor(MUTED);
doc.text(HEADLINE, doc.page.margins.left, y, { width: W, align: "center" });
y = doc.y + 3;

doc.fontSize(8.3);
const c1 = `${EMAIL}  |  `;
const c2 = LINKEDIN_SHORT;
const c3 = "  |  ";
const c4 = GITHUB_SHORT;
const c5 = `  |  ${LOCATION}`;
const full = c1 + c2 + c3 + c4 + c5;
const cx0 = doc.page.margins.left + (W - doc.widthOfString(full)) / 2;
doc.fillColor(LINK).text(EMAIL, cx0, y);
doc.link(cx0, y, doc.widthOfString(EMAIL), 11, `mailto:${EMAIL}`);
let lx = cx0 + doc.widthOfString(EMAIL);
doc.fillColor(INK).text("  |  ", lx, y);
lx += doc.widthOfString("  |  ");
doc.fillColor(LINK).text(c2, lx, y);
doc.link(lx, y, doc.widthOfString(c2), 11, LINKEDIN);
lx += doc.widthOfString(c2);
doc.fillColor(INK).text(c3, lx, y);
lx += doc.widthOfString(c3);
doc.fillColor(LINK).text(c4, lx, y);
doc.link(lx, y, doc.widthOfString(c4), 11, GITHUB);
lx += doc.widthOfString(c4);
doc.fillColor(INK).text(c5, lx, y);
y += 12;
doc.y = y;
rule();

// ── Professional Summary ──
heading("Professional Summary");
para(
  "Robotics and Automation Engineering student with a strong foundation in robotics, computer vision, embedded systems, and AI model deployment. Hands-on experience in drone-based wildlife monitoring, real-time object detection, automation systems, and manufacturing environments. Actively building end-to-end robotic systems integrating YOLOv8, ESP32, Python, ROS-ready pipelines, and simulation tools. Seeking core robotics roles with growth toward advanced autonomous systems."
);

// ── Technical Skills ──
heading("Technical Skills");
const skills = [
  ["Programming & Frameworks:", "Python, C/C++, NumPy, Flask, Cython, Git"],
  ["Robotics & Embedded Systems:", "Forward/Inverse Kinematics, Motor Control, Sensors & Actuators, ESP32, Arduino UNO Q"],
  ["Computer Vision & AI:", "OpenCV, YOLOv8, MegaDetector, Object Detection, Object Tracking, Instance Segmentation, Model Training"],
  ["PCB & Mechanical Design:", "PCB Design, Power Electronics, BLDC Motor Driver Design, Creo 6.0, Fusion 360, SolidWorks"],
];
for (const [lead, rest] of skills) bullet(rest, lead);

// ── Key Projects ──
heading("Key Projects");
const keyProjects = [
  {
    title: "Animal Detection in Forest Boundaries Using Hexacopter Drone",
    bullets: [
      "Designed a guided wildlife surveillance system using a hexacopter and ESP32-CAM.",
      "Implemented real-time object detection for animals and humans using YOLOv8 and MegaDetector.",
      "Built a Flask-based video streaming server with detection overlays including date, time, and GPS data.",
      "Enabled Telegram bot integration for live monitoring and alert-based access to detected events.",
      "Focused on low-latency processing and automatic stream reconnection for field deployment.",
    ],
  },
  {
    title: "Smart Surveillance Drone for Forest Boundary Monitoring",
    bullets: [
      "Developed AI-powered surveillance logic to detect human intrusion and wildlife movement.",
      "Integrated Mission Planner GPS data for geo-tagged detection logging.",
      "Optimized inference pipelines for edge deployment on low-power hardware.",
    ],
  },
  {
    title: "JASC – JANATICS Automation System Challenge | Bearing Assembly",
    bullets: [
      "Developed an automated bearing assembly system that performs the bearing assembly operation through a predefined sequence.",
      "Built the system by integrating pneumatic mechanisms, sensors, and PLC control, with each actuator triggered according to the required assembly sequence.",
      "Programmed the PLC to coordinate workpiece positioning, bearing insertion, and sequential actuator operations, converting the manual assembly process into an automated cycle.",
      "Integrated and tested the complete pneumatic and control system to achieve consistent bearing assembly with repeatable operation.",
    ],
  },
  {
    title: "Aakruti 2026 | Minimally Actuated Series Robot (MASR) — National Semi-Finalist",
    bullets: [
      "Developed a two-actuator serial robot where a reduced number of motors generates motion across multiple joints through a mechanically coupled actuation mechanism.",
      "Designed the mechanical linkage and transmission mechanism to distribute actuator motion between the robot's joints.",
      "Developed the robot through mechanical design, kinematic analysis, fabrication, motor integration, and motion testing.",
      "Demonstrated coordinated multi-joint movement while reducing the number of actuators required compared with conventional independently actuated robots.",
    ],
  },
];
for (const p of keyProjects) {
  ensureSpace(28);
  doc.fillColor(INK).font("Helvetica-Bold").fontSize(9.0);
  doc.text(p.title, doc.page.margins.left, y, { width: W });
  if (p.link) doc.link(doc.page.margins.left, y, doc.widthOfString(p.title), 11, p.link);
  y = doc.y + 1;
  doc.y = y;
  for (const b of p.bullets) bullet(b);
  y += 1;
  doc.y = y;
}

// ── Internship & Experience ──
heading("Internship & Experience");
const internships = [
  {
    header: "ZF Wind Power — Internship Trainee (Student Intern)",
    meta: "May 2024 – June 2024 | Coimbatore, Tamil Nadu",
    bullets: [
      "Worked in the End Assembly and Service Department, gaining practical exposure to wind turbine gearbox manufacturing and assembly processes.",
      "Contributed to the implementation of Cleco electronic torque tools for controlled and consistent bolt tightening in the End Assembly area.",
      "Worked with the Cleco mPro 400 controller and ProTight software to configure tools, define torque parameters, and manage tightening programs.",
      "Gained practical understanding of torque, tightening angle, bolt specifications, and ISO-based fastening requirements used in industrial assembly.",
      "Studied the application of controlled torque tightening to improve assembly accuracy, repeatability, quality, and traceability.",
      "Gained exposure to industrial manufacturing operations including pre-assembly, main assembly, testing, painting, dressing, accessory installation, and final assembly.",
    ],
  },
  {
    header: "Perfect Dies — Internship Trainee",
    meta: "Mar 2024 – Apr 2024",
    bullets: [
      "Hands-on experience with precision manufacturing, tooling, and industrial machinery, understanding practical constraints of automation in production environments.",
    ],
  },
  {
    header: "Young Entrepreneur School — Student Member",
    meta: "Apr 2024 – Mar 2025",
    bullets: [
      "Developed structured problem-solving, leadership, and product-thinking skills.",
    ],
  },
];
for (const item of internships) {
  ensureSpace(28);
  doc.fillColor(INK).font("Helvetica-Bold").fontSize(9.0);
  doc.text(item.header, doc.page.margins.left, y, { continued: true });
  doc.font("Helvetica").fontSize(8.4).fillColor(MUTED).text(`   (${item.meta})`, { align: "left" });
  y = doc.y + 1;
  doc.y = y;
  for (const b of item.bullets) bullet(b);
  y += 1;
  doc.y = y;
}

// ── Education ──
heading("Education");
ensureSpace(26);
doc.fillColor(INK).font("Helvetica-Bold").fontSize(9.0);
doc.text("PSG College of Technology, Coimbatore — B.E. Robotics and Automation Engineering (CGPA: 8.08)", doc.page.margins.left, y, { continued: true });
doc.font("Helvetica").fontSize(8.4).fillColor(MUTED).text("   2025 – 2028");
y = doc.y + 2;
doc.fillColor(INK).font("Helvetica-Bold").fontSize(9.0);
doc.text("PSG Polytechnic College, Coimbatore — Diploma in Mechatronics Engineering (95%)", doc.page.margins.left, y, { continued: true });
doc.font("Helvetica").fontSize(8.4).fillColor(MUTED).text("   2022 – 2025");
y = doc.y + 4;
doc.y = y;

// ── Achievements & Highlights ──
heading("Achievements & Highlights");
const highlights = [
  ["Aakruti 2026:", "National Semi-Finalist (Minimally Actuated Series Robot — MASR)."],
  ["OpenCV AI Competition:", "Submitted two projects — AeroBOS and Wildlife Sentinel."],
  ["Open-Source Contribution:", "Developed and published Wildlife Sentinel, an open-source wildlife monitoring project on GitHub."],
  ["YES Club:", "Active Student Member (2024–2025)."],
];
for (const [lead, rest] of highlights) bullet(rest, lead);

doc.end();
await new Promise((res) => stream.on("finish", res));
console.log(`Wrote ${OUT}`);
