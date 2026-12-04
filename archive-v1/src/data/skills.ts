import {
  Cpu,
  Eye,
  Code2,
  CircuitBoard,
  type LucideIcon,
} from "lucide-react";

export interface SkillCategory {
  id: string;
  title: string;
  icon: LucideIcon;
  summary: string;
  skills: string[];
  level: "core" | "working" | "exploring";
  levelLabel: string;
}

export const skillCategories: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming & Frameworks",
    icon: Code2,
    summary: "Core languages, numerical computing, C-speed extensions, and web streaming servers.",
    skills: ["Python", "C / C++", "NumPy", "Flask", "Cython", "Git"],
    level: "core",
    levelLabel: "Core stack",
  },
  {
    id: "robotics",
    title: "Robotics & Embedded Systems",
    icon: Cpu,
    summary: "Kinematics, actuation, embedded targets, and ROS-ready hardware control pipelines.",
    skills: [
      "Forward / Inverse Kinematics",
      "Motor Control",
      "Sensors & Actuators",
      "ESP32",
      "Arduino UNO Q",
    ],
    level: "core",
    levelLabel: "Core stack",
  },
  {
    id: "vision",
    title: "Computer Vision & AI",
    icon: Eye,
    summary: "Real-time detection, multi-object tracking, instance segmentation, and model training.",
    skills: [
      "OpenCV",
      "YOLOv8",
      "MegaDetector",
      "Object Detection",
      "Object Tracking",
      "Instance Segmentation",
      "Model Training",
    ],
    level: "core",
    levelLabel: "Core stack",
  },
  {
    id: "design",
    title: "PCB & Mechanical Design",
    icon: CircuitBoard,
    summary: "Power electronics, custom BLDC motor driver PCBs, and 3D mechanical CAD.",
    skills: [
      "PCB Design",
      "Power Electronics",
      "BLDC Motor Driver Design",
      "Creo 6.0",
      "Fusion 360",
      "SolidWorks",
    ],
    level: "working",
    levelLabel: "Applied in builds",
  },
];
