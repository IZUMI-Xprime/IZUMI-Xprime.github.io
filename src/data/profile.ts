/**
 * ─────────────────────────────────────────────────────────────
 *  S. DARNISH (DARNISH SIVARAJ) — CENTRAL PROFILE SOURCE OF TRUTH
 * ─────────────────────────────────────────────────────────────
 *  LinkedIn: https://www.linkedin.com/in/darnish-sivaraj-395199242/
 *  GitHub:   https://github.com/IZUMI-Xprime
 *  Email:    darnishcnpm@gmail.com
 */

export const LINKEDIN_URL = "https://www.linkedin.com/in/darnish-sivaraj-395199242/";
export const LINKEDIN_HANDLE = "darnish-sivaraj-395199242";

export const GITHUB_USERNAME = "IZUMI-Xprime";
export const GITHUB_URL = `https://github.com/${GITHUB_USERNAME}`;

export const EMAIL = "darnishcnpm@gmail.com";

export const profile = {
  name: "S Darnish",
  fullName: "Darnish Sivaraj",
  shortName: "S. Darnish",
  firstName: "Darnish",
  headline:
    "Aspiring Robotics & AI Engineer — Autonomous Systems — Computer Vision — Automation",
  tagline:
    "Robotics and Automation Engineering student with a strong foundation in robotics, computer vision, embedded systems, and AI model deployment. Actively building end-to-end robotic systems integrating YOLOv8, ESP32, Python, ROS-ready pipelines, and simulation tools.",
  location: "Coimbatore, Tamil Nadu",
  availability: "Seeking core robotics roles · autonomous systems · AI & automation",
  institution: "PSG College of Technology",
  department: "Robotics and Automation Engineering",
  priorDepartment: "Diploma in Mechatronics Engineering · PSG Polytechnic College",
  educationStatus: "B.E. Robotics & Automation (2025 – 2028) · CGPA 8.08",
  educationShort: "PSG College of Technology · Robotics & Automation (2025–2028)",
  initials: "SD",
  /** Hero portrait. Empty string keeps the 3D hardware plate in the hero. */
  portrait: "/Darnish_Sivaraj/media/profile/portrait.webp",
  socials: {
    linkedin: LINKEDIN_URL,
    github: GITHUB_URL,
    email: `mailto:${EMAIL}`,
  },
  domains: [
    "Autonomous Systems",
    "Computer Vision",
    "Robotics & Automation",
    "Embedded Systems (ESP32 / UNO Q)",
    "Industrial PLC & Torque Automation",
    "UAV & Drone Surveillance",
    "PCB & BLDC Driver Design",
    "CAD (Creo · Fusion 360 · SolidWorks)",
  ],
  summary:
    "Robotics and Automation Engineering student with a strong foundation in robotics, computer vision, embedded systems, and AI model deployment. Hands-on experience in drone-based wildlife monitoring, real-time object detection, automation systems, and manufacturing environments. Actively building end-to-end robotic systems integrating YOLOv8, ESP32, Python, ROS-ready pipelines, and simulation tools. Seeking core robotics roles with growth toward advanced autonomous systems.",
  about: [
    "I'm S Darnish (Darnish Sivaraj), an aspiring Robotics & AI Engineer studying Robotics and Automation Engineering at PSG College of Technology, Coimbatore (2025–2028, CGPA 8.08) after completing my Diploma in Mechatronics Engineering at PSG Polytechnic College (2022–2025, 95%).",
    "Across industrial internships at ZF Wind Power (wind turbine gearbox End Assembly, Cleco electronic torque tools, mPro 400 controller & ProTight software) and Perfect Dies (precision manufacturing & tooling), I learned firsthand how precision hardware, ISO fastening traceability, and production constraints shape real automation.",
    "On the R&D and software front, I build complete end-to-end systems: from YOLOv8 + MegaDetector hexacopter forest boundary surveillance with Mission Planner GPS logging and local Cython/ByteTrack Wildlife Sentinel pipelines, to PLC-pneumatic bearing assembly (JASC – JANATICS) and a two-actuator Minimally Actuated Series Robot (Aakruti 2026 National Semi-Finalist).",
    "My engineering workbench spans CAD (Creo 6.0, Fusion 360, SolidWorks), custom 20A 6S PCB/BLDC motor driver design, ESP32 / Arduino UNO Q firmware, and ROS-ready autonomy pipelines.",
  ],
  principles: [
    {
      title: "Production-grounded automation",
      body: "Shop-floor exposure at ZF Wind Power and Perfect Dies taught me that repeatability, torque/sensor feedback, and maintainability matter as much as algorithms.",
    },
    {
      title: "Edge-ready perception & control",
      body: "From YOLOv8 + MegaDetector + ByteTrack with Cython IoU optimization to low-latency ESP32-CAM reconnection for field UAV deployment.",
    },
    {
      title: "Electromechanical co-design",
      body: "Mechanical linkages (Creo / SolidWorks / Fusion 360), custom 6S BLDC driver PCBs, and kinematics control loops engineered as one unified machine.",
    },
  ],
  workflow: [
    {
      id: "idea",
      step: "01",
      title: "Requirement",
      body: "Define the operational goal — whether forest boundary intrusion detection, PLC cycle sequence, or actuator reduction.",
    },
    {
      id: "research",
      step: "02",
      title: "Kinematics & Tech",
      body: "Select mechanical linkages, pneumatic/BLDC actuation, vision models (YOLOv8 / MegaDetector), and embedded targets.",
    },
    {
      id: "design",
      step: "03",
      title: "CAD & PCB",
      body: "Model linkages in Creo 6.0 / Fusion 360 / SolidWorks and design custom power electronics & ESC schematics in EasyEDA.",
    },
    {
      id: "development",
      step: "04",
      title: "Integration",
      body: "Write Python/C++ pipelines, Flask streaming servers, PLC sequences, and ESP32 / Arduino UNO Q motor control loops.",
    },
    {
      id: "testing",
      step: "05",
      title: "Field & Bench",
      body: "Outdoor UAV flight tests, pneumatic cycle validation, and repeatability checks against real operating disturbances.",
    },
    {
      id: "optimization",
      step: "06",
      title: "Optimization",
      body: "Optimize edge inference, Cython hot paths, stream reconnection, and mechanical transmission efficiency.",
    },
  ],
};

export type Profile = typeof profile;
