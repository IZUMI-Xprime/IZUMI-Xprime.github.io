export type CareerCategory = "education" | "internship" | "vision-ai" | "uav-hardware" | "robotics-infra";

export interface CareerNode3D {
  id: string;
  step: string;
  era: string;
  title: string;
  subtitle: string;
  category: CareerCategory;
  categoryLabel: string;
  sourceBadge: string;
  summary: string;
  highlights: string[];
  tags: string[];
  color: string;
  /** 3D position along the rising career helix. */
  position: [number, number, number];
  caseStudySlug?: string;
  repoUrl?: string;
  liveUrl?: string;
}

export const careerNodes3D: CareerNode3D[] = [
  {
    id: "psg-polytechnic",
    step: "01",
    era: "2022 – 2025",
    title: "PSG Polytechnic College",
    subtitle: "Diploma in Mechatronics Engineering · 95%",
    category: "education",
    categoryLabel: "Education",
    sourceBadge: "95% Aggregate",
    summary:
      "Completed Diploma in Mechatronics Engineering with 95% aggregate — building hands-on foundations across mechanics, pneumatics, PLC control, electronics, and embedded hardware.",
    highlights: [
      "95% aggregate in Diploma in Mechatronics Engineering (2022–2025)",
      "Hands-on electromechanical fabrication, pneumatics, and microcontroller control",
    ],
    tags: ["Mechatronics", "95%", "PLC & Pneumatics", "Electronics"],
    color: "#58605c",
    position: [-4.6, -2.5, 2.2],
  },
  {
    id: "perfect-dies",
    step: "02",
    era: "Mar – Apr 2024",
    title: "Perfect Dies — Intern",
    subtitle: "Precision Manufacturing & Tooling Trainee",
    category: "internship",
    categoryLabel: "Internship",
    sourceBadge: "Industry Internship",
    summary:
      "Hands-on industrial training in precision manufacturing, tooling setups, and production machinery — understanding practical constraints of automation in production environments.",
    highlights: [
      "Worked directly with precision tooling and industrial machinery",
      "Studied manufacturing tolerances and real production-floor automation constraints",
    ],
    tags: ["Precision Tooling", "Industrial Machinery", "Manufacturing"],
    color: "#444b46",
    position: [-2.4, -1.6, 4.1],
  },
  {
    id: "zf-wind-power",
    step: "03",
    era: "May – Jun 2024",
    title: "ZF Wind Power — Intern",
    subtitle: "End Assembly & Cleco mPro 400 Torque Systems",
    category: "internship",
    categoryLabel: "Internship",
    sourceBadge: "Wind Turbine Gearboxes",
    summary:
      "Student Intern in the End Assembly & Service Department configuring Cleco electronic torque tools via mPro 400 and ProTight software for ISO-compliant wind turbine gearbox assembly.",
    highlights: [
      "Configured Cleco mPro 400 & ProTight torque/angle tightening programs",
      "Exposure across pre-assembly, main assembly, testing, painting & final assembly",
    ],
    tags: ["Cleco mPro 400", "ProTight", "ISO Fastening", "ZF Wind Power"],
    color: "#315c9b",
    position: [0.8, -0.8, 4.3],
  },
  {
    id: "jasc-janatics",
    step: "04",
    era: "2024 – 2025",
    title: "JASC – JANATICS & YES Club",
    subtitle: "Automated PLC Bearing Assembly & Student Leadership",
    category: "robotics-infra",
    categoryLabel: "Automation",
    sourceBadge: "Completed System",
    summary:
      "Built a sensor-gated PLC & pneumatic bearing assembly system converting manual assembly into an automated cycle, alongside active student membership in Young Entrepreneur School (YES Club).",
    highlights: [
      "Sequential PLC control coordinating clamping, workpiece sensing & bearing press",
      "YES Club student member (Apr 2024 – Mar 2025) building product & leadership skills",
    ],
    tags: ["PLC Control", "Pneumatics", "Sensors", "YES Club"],
    color: "#9a7b33",
    position: [3.6, 0.0, 2.5],
    caseStudySlug: "jasc-janatics-bearing-assembly",
  },
  {
    id: "psg-tech",
    step: "05",
    era: "2025 – 2028",
    title: "PSG College of Technology",
    subtitle: "B.E. Robotics & Automation · CGPA 8.08",
    category: "education",
    categoryLabel: "Education",
    sourceBadge: "CGPA 8.08",
    summary:
      "Pursuing Robotics and Automation Engineering at PSG College of Technology, Coimbatore — integrating kinematics, ROS-ready autonomy, YOLOv8/MegaDetector vision, and custom PCB avionics.",
    highlights: [
      "Current CGPA 8.08 in Robotics & Automation Engineering (2025–2028)",
      "Bridging mechanical CAD (Creo, SolidWorks, Fusion 360) with AI & embedded control",
    ],
    tags: ["Robotics & Automation", "CGPA 8.08", "Autonomous Systems"],
    color: "#315c9b",
    position: [4.2, 0.8, -0.8],
  },
  {
    id: "uav-pcb",
    step: "06",
    era: "2024 – 2026",
    title: "Hexacopter & 20A 6S Monocopter PCB",
    subtitle: "ESM550 Surveillance + EasyEDA V1.0 BLDC Board",
    category: "uav-hardware",
    categoryLabel: "UAV & PCB",
    sourceBadge: "Flight Video + EasyEDA V1.0",
    summary:
      "Outdoor flight-tested ESM550 hexacopter (YOLOv8 + MegaDetector + Mission Planner GPS + servo ESP32-CAM) alongside a custom 2-sided monocopter FC + 20A up-to-6S brushless ESC PCB.",
    highlights: [
      "24s outdoor ESM550 flight test verified with ArduCopter & FlySky FS-i6",
      "EasyEDA V1.0 board: 2.4GHz MCU, ICM-42688-P, BMP390, LMR36506 & 6× VSON8 FETs",
    ],
    tags: ["ESM550", "MegaDetector", "Mission Planner", "20A 6S ESC"],
    color: "#315c9b",
    position: [2.1, 1.7, -3.7],
    caseStudySlug: "autonomous-hexacopter",
  },
  {
    id: "aakruti-masr",
    step: "07",
    era: "2026",
    title: "Aakruti 2026 — MASR Robot",
    subtitle: "National Semi-Finalist · 2-Actuator Coupled Serial Arm",
    category: "robotics-infra",
    categoryLabel: "Robotics",
    sourceBadge: "National Semi-Finalist",
    summary:
      "Designed, analyzed, fabricated, and motion-tested a Minimally Actuated Series Robot (MASR) driving coordinated multi-joint serial movement from just two actuators via mechanical coupling.",
    highlights: [
      "Aakruti 2026 National Semi-Finalist in mechanical & robotic mechanism design",
      "Reduced actuator count through coupled mechanical transmission linkage",
    ],
    tags: ["MASR", "Kinematics", "CAD", "Fabrication"],
    color: "#3f6b4a",
    position: [-1.4, 2.5, -4.1],
    caseStudySlug: "aakruti-2026-masr",
  },
  {
    id: "wildlife-aerobos",
    step: "08",
    era: "2024 – 2026",
    title: "Wildlife Sentinel & AeroBOS",
    subtitle: "GitHub Open-Source & OpenCV AI Competition 2026",
    category: "vision-ai",
    categoryLabel: "Computer Vision",
    sourceBadge: "Open-Source + OpenCV AI '26",
    summary:
      "Published local CUDA Wildlife Sentinel (YOLOv8n-seg, ByteTrack, Cython IoU, Flask + Telegram alerts) and submitted both AeroBOS & Wildlife Sentinel to the OpenCV AI Competition 2026.",
    highlights: [
      "0:16 multi-subject segmentation & persistent ID demo running 100% locally",
      "AeroBOS Schlieren optical gas imaging live interactive demo & repo",
    ],
    tags: ["YOLOv8-Seg", "Cython", "OpenCV", "AeroBOS"],
    color: "#2f6b62",
    position: [-4.1, 3.3, -1.6],
    caseStudySlug: "wildlife-sentinel",
    repoUrl: "https://github.com/IZUMI-Xprime/image-recognition",
    liveUrl: "https://izumi-xprime.github.io/AeroBOS/",
  },
];
