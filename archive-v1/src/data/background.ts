/**
 * Verified internships, education, and achievements from S Darnish's resume.
 */

export interface TimelineItem {
  period: string;
  title: string;
  org: string;
  location?: string;
  body: string;
  bullets?: string[];
  tags: string[];
  verificationPending?: boolean;
}

export const experience: TimelineItem[] = [
  {
    period: "May 2024 – June 2024",
    title: "Internship Trainee — End Assembly & Service",
    org: "ZF Wind Power",
    location: "Coimbatore, Tamil Nadu",
    body: "Worked in the End Assembly and Service Department, gaining practical exposure to wind turbine gearbox manufacturing and controlled industrial assembly operations.",
    bullets: [
      "Contributed to implementing Cleco electronic torque tools for controlled, consistent bolt tightening in End Assembly.",
      "Configured tools, torque/angle parameters, and tightening programs using the Cleco mPro 400 controller and ProTight software.",
      "Applied ISO-based fastening requirements to improve assembly accuracy, repeatability, quality, and traceability.",
      "Gained end-to-end exposure across pre-assembly, main assembly, testing, painting, dressing, accessory installation, and final assembly.",
    ],
    tags: ["Cleco mPro 400", "ProTight", "Torque Control", "ISO Fastening", "Wind Turbine Gearboxes"],
  },
  {
    period: "Mar 2024 – Apr 2024",
    title: "Internship Trainee — Precision Manufacturing",
    org: "Perfect Dies",
    location: "Coimbatore, Tamil Nadu",
    body: "Hands-on industrial training in precision manufacturing, tooling, and production machinery.",
    bullets: [
      "Worked directly with precision tooling setups and industrial production machinery.",
      "Understood practical mechanical tolerances and constraints for deploying automation in production environments.",
    ],
    tags: ["Precision Tooling", "Industrial Machinery", "Manufacturing Constraints"],
  },
  {
    period: "Apr 2024 – Mar 2025",
    title: "Active Student Member",
    org: "Young Entrepreneur School (YES Club)",
    body: "Active student member developing structured problem-solving, leadership, and product-thinking skills alongside engineering coursework.",
    tags: ["Leadership", "Product Thinking", "Problem Solving"],
  },
];

export const education: TimelineItem[] = [
  {
    period: "2025 – 2028 · CGPA 8.08",
    title: "B.E. Robotics and Automation Engineering",
    org: "PSG College of Technology, Coimbatore",
    body: "Undergraduate engineering degree integrating autonomous robotics, computer vision, kinematics, embedded systems, and industrial automation.",
    tags: ["Robotics & Automation", "CGPA 8.08", "Autonomous Systems", "Computer Vision"],
  },
  {
    period: "2022 – 2025 · 95%",
    title: "Diploma in Mechatronics Engineering",
    org: "PSG Polytechnic College, Coimbatore",
    body: "Completed Diploma in Mechatronics Engineering with 95% aggregate — building deep hands-on fundamentals across mechanics, pneumatics, PLC control, electronics, and embedded hardware.",
    tags: ["Mechatronics", "95% Aggregate", "PLC & Pneumatics", "Electronics"],
  },
];

export interface Achievement {
  title: string;
  issuer: string;
  period: string;
  badge: string;
  note: string;
}

export const achievements: Achievement[] = [
  {
    title: "Aakruti 2026 — National Semi-Finalist",
    issuer: "Minimally Actuated Series Robot (MASR)",
    period: "2026",
    badge: "NATIONAL SEMI-FINALIST",
    note: "Designed, analyzed, fabricated, and demonstrated a two-actuator mechanically coupled serial robot achieving coordinated multi-joint motion with reduced motor count.",
  },
  {
    title: "OpenCV AI Competition 2026",
    issuer: "Two Official Competition Submissions",
    period: "2026",
    badge: "2 SUBMISSIONS",
    note: "Submitted two computer vision systems — AeroBOS (Software-Defined Optical Gas Imaging) and Wildlife Sentinel.",
  },
  {
    title: "Open-Source Contribution — Wildlife Sentinel",
    issuer: "GitHub (@IZUMI-Xprime/image-recognition)",
    period: "2024 – 2026",
    badge: "OPEN SOURCE",
    note: "Developed and published Wildlife Sentinel, an open-source local YOLOv8n-seg + ByteTrack + Cython wildlife monitoring and alerting system on GitHub.",
  },
  {
    title: "YES Club — Active Student Member",
    issuer: "Young Entrepreneur School",
    period: "2024 – 2025",
    badge: "LEADERSHIP",
    note: "Active student member focused on engineering leadership, teamwork, and product-oriented problem solving.",
  },
];
