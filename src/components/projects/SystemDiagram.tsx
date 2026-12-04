/**
 * Honest engineering schematics — illustrative block diagrams drawn from the
 * documented system architecture. NOT measured data, NOT photos of hardware.
 * Each diagram mirrors `systemBlocks` in src/data/projects.ts.
 */
import type { ReactNode } from "react";
import type { DiagramKind } from "@/data/projects";
import { cx } from "@/lib/utils";

function Frame({
  title,
  children,
  accent,
}: {
  title: string;
  children: ReactNode;
  accent: string;
}) {
  return (
    <figure className="overflow-hidden border border-[#d8dad4] bg-[#f0efe9]">
      <svg
        viewBox="0 0 640 300"
        role="img"
        aria-label={`${title} — illustrative schematic diagram`}
        className="block h-auto w-full"
      >
        {/* faint grid */}
        <defs>
          <pattern id={`grid-${title}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" stroke="rgba(32,37,34,0.06)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="0" y="0" width="640" height="300" fill={`url(#grid-${title})`} />
        {children}
        {/* corner ticks */}
        <g stroke={accent} strokeWidth="1.5" opacity="0.7">
          <path d="M8 28V8h20" fill="none" />
          <path d="M612 8h20v20" fill="none" />
          <path d="M8 272v20h20" fill="none" />
          <path d="M612 292h20v-20" fill="none" />
        </g>
      </svg>
      <figcaption className="flex items-center justify-between gap-3 border-t border-[#d8dad4] bg-[#f5f3ee] px-4 py-2.5">
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#646b67]">
          SCHEMATIC — ILLUSTRATIVE, NOT MEASURED DATA
        </span>
        <span
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          style={{ background: accent }}
          aria-hidden="true"
        />
      </figcaption>
    </figure>
  );
}

function Block({
  x,
  y,
  w,
  label,
  sub,
  accent,
  dashed = false,
}: {
  x: number;
  y: number;
  w: number;
  label: string;
  sub?: string;
  accent: string;
  dashed?: boolean;
}) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={64}
        rx={4}
        fill="#fafaf7"
        stroke={accent}
        strokeOpacity={dashed ? 0.45 : 0.9}
        strokeWidth={1.5}
        strokeDasharray={dashed ? "6 5" : undefined}
      />
      <text x={x + w / 2} y={y + 27} textAnchor="middle" fill="#202522" fontSize="13" fontFamily="monospace">
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + 46} textAnchor="middle" fill="#58605c" fontSize="10" fontFamily="monospace">
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ x1, y, x2, accent }: { x1: number; y: number; x2: number; accent: string }) {
  return (
    <g stroke={accent} strokeWidth={1.5} opacity={0.85}>
      <line x1={x1} y1={y} x2={x2 - 8} y2={y} />
      <path d={`M${x2 - 8} ${y - 4} L${x2} ${y} L${x2 - 8} ${y + 4}`} fill="none" />
      <circle cx={x1} cy={y} r={2.5} fill={accent} stroke="none" />
    </g>
  );
}

function rowLayout(blocks: { label: string; sub?: string; dashed?: boolean }[], accent: string) {
  const n = blocks.length;
  const gap = 18;
  const totalGap = gap * (n - 1) + 48;
  const w = Math.min(150, (640 - totalGap) / n);
  const startX = (640 - (w * n + gap * (n - 1))) / 2;
  const y = 118;
  return { blocks, w, startX, gap, y, accent };
}

function RowDiagram({
  title,
  blocks,
  accent,
  busLabel,
}: {
  title: string;
  blocks: { label: string; sub?: string; dashed?: boolean }[];
  accent: string;
  busLabel: string;
}) {
  const L = rowLayout(blocks, accent);
  return (
    <Frame title={title} accent={accent}>
      <text x={32} y={44} fill="#646b67" fontSize="11" fontFamily="monospace" letterSpacing={2}>
        {title}
      </text>
      <text x={32} y={64} fill={accent} fontSize="11" fontFamily="monospace" opacity={0.9}>
        {busLabel}
      </text>
      {L.blocks.map((b, i) => {
        const x = L.startX + i * (L.w + L.gap);
        return (
          <g key={b.label}>
            <Block x={x} y={L.y} w={L.w} label={b.label} sub={b.sub} accent={accent} dashed={b.dashed} />
            {i < L.blocks.length - 1 && (
              <Arrow x1={x + L.w} y={L.y + 32} x2={x + L.w + L.gap} accent={accent} />
            )}
          </g>
        );
      })}
      <text x={320} y={232} textAnchor="middle" fill="#646b67" fontSize="10" fontFamily="monospace">
        flow left → right · each block maps to the documented pipeline
      </text>
    </Frame>
  );
}

const DIAGRAMS: Record<DiagramKind, { title: string; bus: string; blocks: { label: string; sub?: string; dashed?: boolean }[] }> = {
  aerobos: {
    title: "AEROBOS — SCHLIEREN + AGENTIC ISOLATION",
    bus: "BOS FLOW → POISSON FFT → SAGEMAKER → BEDROCK → MQTT ESD",
    blocks: [
      { label: "RTSP CAM", sub: "visible/NIR" },
      { label: "DIS + FFT", sub: "BOS ΔΦ" },
      { label: "SAGEMAKER", sub: "plume class" },
      { label: "BEDROCK", sub: "Claude MCP" },
      { label: "IoT SCADA", sub: "valve trip" },
    ],
  },
  vision: {
    title: "WILDLIFE SENTINEL — LOCAL PERCEPTION LOOP",
    bus: "100% LOCAL CUDA: camera/upload → YOLOv8n-seg → Cython IoU → seen_ids → Flask + alerts",
    blocks: [
      { label: "CAMERA", sub: "stream / upload" },
      { label: "YOLOv8-SEG", sub: "polygon masks" },
      { label: "BYTETRACK", sub: "+Cython IoU" },
      { label: "SEEN IDs", sub: "unique count" },
      { label: "FLASK+TG", sub: "heatmap + alert" },
    ],
  },
  hexacopter: {
    title: "HEXACOPTER — AIR / LINK / GROUND",
    bus: "AIR ─ ─ link ─ ─ GROUND (detection on ground)",
    blocks: [
      { label: "ESP32-CAM", sub: "air payload" },
      { label: "MJPEG", sub: "radio link", dashed: true },
      { label: "YOLOv8n", sub: "ground detect" },
      { label: "FLASK", sub: "monitor" },
      { label: "ALERT", sub: "telegram" },
    ],
  },
  avionics: {
    title: "FLIGHT CTRL + 20A 6S ESC — POWER DOMAINS",
    bus: "UP TO 6S VBAT · LMR36506 3V3 · SPI GATE DRV + 6× VSON8",
    blocks: [
      { label: "6S LIPO", sub: "up to 25.2V" },
      { label: "LMR36506", sub: "3.3V buck" },
      { label: "MCU + IMU", sub: "ICM42688" },
      { label: "GATE DRV", sub: "SPI + BEMF" },
      { label: "6× VSON8", sub: "20A 3-ph" },
    ],
  },
  monocopter: {
    title: "MONOCOPTER FC + 20A 6S ESC — ALL-IN-ONE PCB",
    bus: "SINGLE 2-SIDED PCB · U4 2.4GHz + ICM42688 + BMP390 + 20A 6S ESC",
    blocks: [
      { label: "6S VBAT", sub: "OR-ing+sense" },
      { label: "U4 2.4GHz", sub: "USB-C + RF" },
      { label: "IMU+BMP", sub: "SPI + I2C" },
      { label: "U6 DRV", sub: "3-ph gate" },
      { label: "BLDC ×1", sub: "single rotor" },
    ],
  },
  ros2: {
    title: "ROS 2 LAB — SIM-FIRST GRAPH",
    bus: "SAME INTERFACES SIM → HARDWARE BRIDGE",
    blocks: [
      { label: "URDF", sub: "xacro model" },
      { label: "GAZEBO", sub: "simulate" },
      { label: "RVIZ", sub: "verify TF" },
      { label: "KINEMAT.", sub: "FK / IK" },
      { label: "CTRL", sub: "trajectory" },
    ],
  },
  server: {
    title: "UNO-Q — DISCOVERY ║ PLAY PATHS",
    bus: "mDNS (lobby) separate from WS game loop",
    blocks: [
      { label: "mDNS", sub: "discover", dashed: true },
      { label: "LOBBY", sub: "rooms" },
      { label: "WS ENGINE", sub: "authority" },
      { label: "VALIDATE", sub: "turns" },
      { label: "SQLITE", sub: "history" },
    ],
  },
  masr: {
    title: "AAKRUTI 2026 MASR — COUPLED 2-ACTUATOR ARM",
    bus: "2 MOTORS → COUPLED TRANSMISSION → MULTI-JOINT SERIAL MOTION",
    blocks: [
      { label: "MOTOR 1+2", sub: "base drive" },
      { label: "LINKAGE", sub: "coupled" },
      { label: "TRANSMIT", sub: "torque split" },
      { label: "JOINTS ×N", sub: "coordinated" },
      { label: "EFFECTOR", sub: "trajectory" },
    ],
  },
  janatics: {
    title: "JASC JANATICS — PLC BEARING ASSEMBLY",
    bus: "SENSOR INTERLOCKS → PLC SEQUENCE → PNEUMATIC ACTUATION",
    blocks: [
      { label: "LOAD PART", sub: "sensor check" },
      { label: "CLAMP", sub: "pneumatic" },
      { label: "PLC SEQ", sub: "interlock" },
      { label: "PRESS CYL", sub: "insert brg" },
      { label: "EJECT/OK", sub: "repeatable" },
    ],
  },
};

export function SystemDiagram({ kind, accent }: { kind: DiagramKind; accent: string }) {
  const d = DIAGRAMS[kind];
  return (
    <div className={cx("relative")}>
      <RowDiagram title={d.title} blocks={d.blocks} accent={accent} busLabel={d.bus} />
    </div>
  );
}
