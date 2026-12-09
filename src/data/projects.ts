/**
 * Project catalogue. Status is explicit — never present
 * ongoing/conceptual work as finished.
 *  - "completed": built & demonstrated (public repo / verified build)
 *  - "ongoing":   actively being developed / hardware bring-up
 *  - "concept":   architecture defined, build in planning
 *
 * HONESTY RULES:
 *  - Claims match verified workspace data or public GitHub (@IZUMI-Xprime) READMEs.
 *  - Results describe demonstrated behaviour; limitations state bounds explicitly.
 */

export type ProjectStatus = "completed" | "ongoing" | "concept";

export type ProjectDomain = "vision-ai" | "uav-hardware" | "robotics-ros2" | "infrastructure";

export type DiagramKind =
  | "aerobos"
  | "vision"
  | "hexacopter"
  | "avionics"
  | "monocopter"
  | "ros2"
  | "server"
  | "janatics"
  | "masr";

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface ProjectRepoLink {
  label: string;
  url: string;
}

export interface ProjectPhoto {
  src: string;
  title: string;
  caption: string;
  tag: string;
  /** "photo" uses object-cover; "studio" floats transparent 3D renders / CAD sheets with object-contain on a radial dark glow. */
  surface?: "photo" | "studio";
}

export interface ProjectVideo {
  src: string;
  poster: string;
  title: string;
  caption: string;
  duration: string;
  tag?: string;
  cardLabel?: string;
  specLine?: string;
}

export interface ProjectMedia {
  video?: ProjectVideo;
  photos: ProjectPhoto[];
  galleryLabel?: string;
  buttonLabel?: string;
}

export interface ProjectJournalEntry {
  /** Short mono label, e.g. "Stage 02 — CAD assembly". */
  stage: string;
  title: string;
  body: string;
  /** Optional artifact reference shown beside the stage label. */
  evidence?: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  domain: ProjectDomain;
  domainLabel: string;
  status: ProjectStatus;
  statusLabel: string;
  description: string;
  problem: string;
  objectives: string[];
  implementation: string[];
  /** Ordered pipeline blocks rendered in the architecture diagram + list. */
  systemBlocks: string[];
  systemNotes: string;
  /** null => software/cloud-only project; UI renders "Not applicable". */
  hardware: string[] | null;
  software: string[];
  methodology: string[];
  tech: string[];
  contributions: string[];
  challenges: ProjectChallenge[];
  testing: string[];
  /** Demonstrated behaviour & repo-verified verification scope. */
  results: string;
  limitations: string[];
  future: string[];
  diagram: DiagramKind;
  diagramCaption: string;
  repo: string;
  repos?: ProjectRepoLink[];
  liveUrl?: string;
  media?: ProjectMedia;
  journal?: ProjectJournalEntry[];
  year: string;
  accent: string;
}

export const projects: Project[] = [
  {
    slug: "wildlife-sentinel",
    index: "01",
    title: "Wildlife Sentinel",
    subtitle: "100% local YOLOv8n-seg, ByteTrack, Cython IoU & Flask surveillance dashboard",
    domain: "vision-ai",
    domainLabel: "Computer Vision · Local GPU",
    status: "completed",
    statusLabel: "Completed — public repository & live tracking demo",
    description:
      "Full-stack local computer vision platform combining YOLOv8n-seg polygon segmentation, ByteTrack persistent tracking, a C-speed Cython IoU matching kernel, CUDA batch inference, Matplotlib mask heatmaps, and Telegram + email alerting inside a self-hosted Flask 3.x dashboard.",
    problem:
      "Manual wildlife and perimeter monitoring is slow and naive frame-by-frame counters inflate totals — one animal standing in frame for 10 minutes gets counted thousands of times unless identities persist across frames and occlusions.",
    objectives: [
      "Trace exact subject bodies using YOLOv8n-seg polygon masks rather than coarse boxes",
      "Count unique individuals via ByteTrack persistent IDs and a seen_track_ids registry",
      "Accelerate IoU cost matching in Cython (tracker_cy.pyx) and run batch=8 CUDA GPU analysis",
      "Run live MJPEG streaming and long-video analysis concurrently without model lock deadlocks",
      "Generate exact-mask density heatmaps and dispatch Telegram + SMTP clip alerts 100% locally",
    ],
    implementation: [
      "webcam_full_v5.py: self-contained Flask 3.x server with auth, MJPEG feed, and REST polling APIs",
      "Dual independent YOLO model instances (model_stream + model_analysis) for deadlock-free parallel execution",
      "ByteTrack association with 90-frame track buffer and seen_track_ids unique individual counting",
      "tracker_cy.pyx + build_tracker.py: Cython + GCC compiled C-speed IoU matching kernel",
      "Chunked 4 MB streaming video uploader with localStorage job resumption & annotated MP4 export",
      "Matplotlib mask-based spatial heatmap generator + async ThreadPoolExecutor Telegram & Gmail SMTP alerts",
    ],
    systemBlocks: [
      "Camera / Upload",
      "YOLOv8n-Seg",
      "ByteTrack + Cython",
      "Unique ID Set",
      "Flask + Heatmap",
      "Telegram + SMTP",
    ],
    systemNotes:
      "Runs 100% locally with zero cloud APIs or external subscriptions. Two separate YOLOv8n-seg model instances run in independent CUDA contexts — one driving the live MJPEG feed while the other executes batch=8 video analysis — feeding a shared Flask dashboard and async Telegram/SMTP alert pool.",
    hardware: null,
    software: [
      "webcam_full_v5.py: Flask 3.x app with HMAC session auth, live MJPEG feed, /analyse, /recordings & /heatmap",
      "tracker_cy.pyx + build_tracker.py: Cython IoU matching kernel compiled directly via GCC",
      "Dual CUDA YOLOv8n-seg instances: parallel live stream + 8-frame GPU batch video worker",
      "Chunked video ingestion (<4 MB RAM) + species breakdown table & annotated MP4 export",
      "Async ThreadPoolExecutor alerting: python-telegram-bot clip uploads + Gmail SMTP fallback",
    ],
    methodology: [
      "Separated stream and analysis model instances after profiling single-lock deadlocks",
      "Replaced naive per-frame counts with ByteTrack persistent IDs + seen_track_ids set",
      "Moved the IoU matching bottleneck to typed Cython (tracker_cy.pyx) with pure-Python fallback",
      "Built 4 MB streaming upload chunks and localStorage job state so multi-hour analyses survive reloads",
    ],
    tech: [
      "Python",
      "YOLOv8n-Seg",
      "ByteTrack",
      "Cython / GCC",
      "PyTorch CUDA",
      "OpenCV",
      "Flask 3.x",
      "Telegram + SMTP",
    ],
    contributions: [
      "Built end-to-end local segmentation, tracking, unique counting, and alerting system",
      "Authored tracker_cy.pyx Cython IoU extension and custom build_tracker.py compiler",
      "Engineered deadlock-free dual-model CUDA pipeline, mask heatmaps, and chunked video analyzer",
    ],
    challenges: [
      {
        challenge: "Stationary or temporarily occluded animals caused massive double-counting.",
        solution: "ByteTrack persistent track IDs with a 90-frame retirement buffer and a seen_track_ids set.",
      },
      {
        challenge: "Sharing one YOLO model instance caused video analysis to deadlock against the live stream.",
        solution: "Instantiated two independent YOLO models with separate _stream_lock and _analysis_lock contexts.",
      },
      {
        challenge: "Large multi-hour video uploads exhausted server memory and Python IoU loops slowed tracking.",
        solution: "Streamed uploads in 4 MB chunks to disk and compiled IoU matching to C via Cython.",
      },
    ],
    testing: [
      "Multi-subject wildlife segmentation & occlusion video tests verifying unique persistent track colors/IDs",
      "Long-duration uploaded video soak tests (up to 2-hour files) with page-reload job resumption",
      "Cython extension verification and CPU/GPU CUDA fallback checks",
      "Telegram clip delivery, SMTP email fallback, and mask-based heatmap endpoint verification",
    ],
    results:
      "Demonstrated end-to-end in public repository and live segmentation tracking video: distinct polygon masks and persistent ByteTrack IDs hold across multi-subject occlusions (#1, #2, #3), alongside batch GPU video export, mask heatmaps, and Telegram/email clip alerts running 100% locally.",
    limitations: [
      "Throughput scales with local GPU/webcam resolution; CPU-only mode runs at lower FPS",
      "Tracks retiring beyond the 90-frame buffer are treated as new entries without cross-gap re-ID embeddings",
      "Night/low-light detection accuracy depends on camera sensor sensitivity and IR illumination",
    ],
    future: [
      "Lightweight Re-ID embeddings (OSNet/FastReID) for long-absence individual matching",
      "RTSP/IP camera ingestion alongside local USB webcams",
      "SQLite/PostgreSQL persistence for surviving server restarts across queued video jobs",
    ],
    diagram: "vision",
    diagramCaption: "100% local pipeline: Camera/Video → YOLOv8n-Seg → ByteTrack + Cython IoU → Flask & Alerts.",
    repo: "https://github.com/IZUMI-Xprime/image-recognition",
    repos: [
      {
        label: "GitHub Repo (image-recognition)",
        url: "https://github.com/IZUMI-Xprime/image-recognition",
      },
    ],
    media: {
      galleryLabel: "SEGMENTATION & TRACKING FRAMES",
      buttonLabel: "Demo & Frames",
      video: {
        src: "/Darnish_Sivaraj/media/wildlife-sentinel/tracking-demo.mp4",
        poster: "/Darnish_Sivaraj/media/wildlife-sentinel/tracking-poster.jpg",
        title: "YOLOv8n-Seg + ByteTrack Multi-Subject Demo",
        caption:
          "16-second segmentation and persistent tracking demo: distinct color-coded polygon masks and unique IDs (#1, #2, #3) tracked continuously across occlusions.",
        duration: "0:16",
        tag: "DEMO.REC",
        cardLabel: "TRACKING DEMO",
        specLine: "YOLOV8N-SEG · BYTETRACK · CYTHON IOU · LOCAL CUDA",
      },
      photos: [
        {
          src: "/Darnish_Sivaraj/media/wildlife-sentinel/tracking-poster.jpg",
          title: "Instance Segmentation Masks & Unique IDs",
          caption:
            "YOLOv8n-seg traces exact polygon outlines per individual with distinct tracking colors (#2 green, #3 amber, #1 blue) instead of coarse bounding boxes.",
          tag: "POLYGON MASKS",
        },
        {
          src: "/Darnish_Sivaraj/media/wildlife-sentinel/occlusion-tracking.jpg",
          title: "Occlusion Persistence via ByteTrack",
          caption:
            "ByteTrack association preserves active track IDs through partial overlap and body occlusion without resetting unique individual counts.",
          tag: "BYTETRACK ID",
        },
        {
          src: "/Darnish_Sivaraj/media/wildlife-sentinel/reentry-persistence.jpg",
          title: "Multi-Target Separation After Overlap",
          caption:
            "All three subjects remain cleanly separated with persistent identities (#1, #2, #3) fed into the seen_track_ids unique counter.",
          tag: "UNIQUE COUNTING",
        },
      ],
    },
    year: "2024 — 2026",
    accent: "#2f6b62",
  },
  {
    slug: "autonomous-hexacopter",
    index: "02",
    title: "Autonomous Hexacopter",
    subtitle: "Forest boundary surveillance · YOLOv8 + MegaDetector · Mission Planner GPS · ESP32-CAM",
    domain: "uav-hardware",
    domainLabel: "UAV · Forest Surveillance",
    status: "ongoing",
    statusLabel: "Ongoing — flight-tested airframe & vision integration",
    description:
      "Guided forest-boundary wildlife and human-intrusion surveillance hexacopter (ESM550 + ArduCopter + GPS 7M + servo-tilted ESP32-CAM) combining real-time YOLOv8 & MegaDetector inference, Mission Planner GPS geo-tagged detection logging, Flask streaming with date/time/GPS overlays, automatic stream reconnection, and Telegram alerts.",
    problem:
      "Forest-boundary monitoring requires low-cost aerial vision that survives link dropouts, logs geo-tagged intrusion coordinates, and alerts rangers in real time without carrying heavy onboard compute.",
    objectives: [
      "Build and flight-test a stable 6-rotor airframe carrying an articulated ESP32-CAM payload",
      "Run real-time animal and human detection using YOLOv8 and MegaDetector",
      "Log geo-tagged detections via Mission Planner GPS data + date/time/GPS video overlays",
      "Ensure low-latency streaming, automatic stream reconnection, and Telegram alert access",
    ],
    implementation: [
      "Evolved from custom square-aluminum 6-arm test frame into an ESM550 hexacopter airframe",
      "ArduCopter flight controller with GPS 7M compass, Mission Planner telemetry & YCRC radio link",
      "Underside ESP32-CAM payload on SG90 servo tilt bracket with auto-reconnect MJPEG streaming",
      "YOLOv8 + MegaDetector inference pipeline optimized for low-power ground/edge deployment",
      "Flask streaming dashboard with live date, time, GPS overlays and Telegram bot event alerts",
    ],
    systemBlocks: ["ESM550 + APM", "Mission Planner GPS", "ESP32-CAM", "YOLOv8+MegaDet", "Flask + Telegram"],
    systemNotes:
      "Split air/ground surveillance architecture: the ESM550 airframe runs ArduCopter stabilisation, Mission Planner GPS geo-logging, and an auto-reconnecting ESP32-CAM link, while YOLOv8 + MegaDetector run on the ground Flask station to overlay timestamps, coordinates, and dispatch Telegram alerts.",
    hardware: [
      "ESM550 hexacopter airframe (2× red front, 2× white side, 2× black rear arms + landing skids)",
      "ArduCopter / APM flight controller on blue vibration-isolation mounts",
      "GPS Module 7M with compass + YCRC FPV radio telemetry air module",
      "FlySky FS-i6 transmitter & FS-iA6B 6-channel receiver + 7-segment LiPo voltage alarm",
      "6× brushless outrunner motors (orange bells) + XT60 power distribution + arm navigation LEDs",
      "Underside ESP32-CAM module mounted on a blue SG90 micro-servo tilt rig",
    ],
    software: [
      "ArduCopter & Mission Planner GPS telemetry integration for geo-tagged detection logging",
      "ESP32-CAM MJPEG streaming firmware with automatic field stream reconnection",
      "YOLOv8 + MegaDetector object detection optimized for low-power hardware",
      "Flask streaming server (date/time/GPS overlays) + Telegram alert bot",
    ],
    methodology: [
      "Fabricated an initial custom square-aluminum 6-arm prototype before migrating to ESM550",
      "Bench-verified power rails, ESC signal order, GPS lock, arm nav LEDs, and ESP32-CAM mount",
      "Executed outdoor ground spin-up, stabilized hover, and high-altitude climb flight test",
      "Added automatic stream reconnection and Mission Planner geo-logging for field robustness",
    ],
    tech: [
      "ESM550",
      "ArduCopter",
      "Mission Planner",
      "ESP32-CAM",
      "YOLOv8",
      "MegaDetector",
      "Flask",
      "Telegram API",
    ],
    contributions: [
      "Assembled and wired full airframe from custom aluminum prototype to flight-ready ESM550",
      "Integrated ArduCopter, GPS 7M, YCRC telemetry, FS-iA6B RX, and servo-mounted ESP32-CAM",
      "Conducted outdoor flight testing and built the Flask + YOLOv8n ground monitoring UI",
    ],
    challenges: [
      {
        challenge: "Vibration and airframe mass constrained early prototype stability and camera clarity.",
        solution: "Migrated from the square-aluminum frame to the ESM550 with anti-vibration FC mounts and servo-isolated ESP32-CAM.",
      },
      {
        challenge: "Aerial viewpoints broke thresholds tuned on ground-level footage.",
        solution: "Recollected tuning captures from altitude and re-tuned per-class thresholds.",
      },
      {
        challenge: "Field troubleshooting required instant visual battery and arm-state diagnostics.",
        solution: "Added a 7-segment LiPo voltage monitor, GPS lock indicator, and color-coded green/blue arm nav LEDs.",
      },
    ],
    testing: [
      "Bench avionics power-up: GPS 7M lock, arm nav LEDs, voltage readout, and YCRC telemetry check",
      "Outdoor ground spin-up, low hover stability, and vertical climb test captured on video (0:24)",
      "Underside ESP32-CAM servo tilt and ground-station MJPEG stream verification",
      "Telegram alert delivery verification from ground-station detections",
    ],
    results:
      "Demonstrated stable outdoor takeoff, hover, and high-altitude climb on the ESM550 ArduCopter build (verified in 24s flight test video), alongside bench-powered ESP32-CAM gimbal streaming and ground YOLOv8n alert integration. Full autonomous waypoint/avoidance missions remain ongoing R&D.",
    limitations: [
      "Detection runs on the ground station, not on board — link-dependent",
      "Flight time and wind tolerance bound mission profiles",
      "Regulatory and safety constraints limit autonomous outdoor test zones",
    ],
    future: [
      "Onboard inference migration with a compact companion module",
      "Autonomous ArduPilot waypoint missions & RTL validation",
      "2-axis brushless gimbal stabilisation for sharper aerial captures",
    ],
    diagram: "hexacopter",
    diagramCaption: "ESM550 + ArduCopter airframe + ESP32-CAM servo mount → ground YOLOv8n station.",
    repo: "",
    media: {
      galleryLabel: "HARDWARE BUILD & AVIONICS GALLERY",
      buttonLabel: "Flight & Photos",
      video: {
        src: "/Darnish_Sivaraj/media/hexacopter/flight-test.mp4",
        poster: "/Darnish_Sivaraj/media/hexacopter/flight-poster.jpg",
        title: "Outdoor Flight Test — ESM550 Liftoff & Climb",
        caption:
          "24-second unedited field flight test: ground spool-up, low hover trim, and vertical climb under FlySky FS-i6 control.",
        duration: "0:24",
        tag: "FLIGHT.REC",
        cardLabel: "FLIGHT TEST",
        specLine: "ESM550 · ARDUCOPTER · FLYSKY FS-i6",
      },
      photos: [
        {
          src: "/Darnish_Sivaraj/media/hexacopter/hero-ground-rig.jpg",
          title: "Flight-Ready ESM550 & FlySky FS-i6 TX",
          caption:
            "Complete 6-rotor platform paired with the FlySky FS-i6 6-channel radio controller — red front orientation arms, white lateral arms, orange BLDC motors, and top GPS 7M puck.",
          tag: "FLIGHT RIG",
        },
        {
          src: "/Darnish_Sivaraj/media/hexacopter/avionics-stack.jpg",
          title: "Avionics Core & Telemetry Wiring",
          caption:
            "Close-up of the ArduCopter flight controller on blue anti-vibration bobbins, YCRC FPV radio telemetry air module, FlySky FS-iA6B receiver, GPS 7M compass, and XT60 power bus.",
          tag: "AVIONICS",
        },
        {
          src: "/Darnish_Sivaraj/media/hexacopter/esp32-cam-gimbal.jpg",
          title: "Underside ESP32-CAM Servo Tilt Rig",
          caption:
            "Low-angle underbelly view showing the ESP32-CAM vision module mounted on a blue SG90 micro-servo pitch bracket beneath the landing skids, flanked by green and blue nav LEDs.",
          tag: "VISION PAYLOAD",
        },
        {
          src: "/Darnish_Sivaraj/media/hexacopter/powered-telemetry.jpg",
          title: "Powered Bench Check & Voltage HUD",
          caption:
            "Live avionics bench test with active green GPS lock LED, illuminated ArduCopter status indicators, green/blue arm navigation lights, and 7-segment LiPo voltage monitor.",
          tag: "BENCH POWER",
        },
        {
          src: "/Darnish_Sivaraj/media/hexacopter/topdown-tx-rig.jpg",
          title: "Overhead Geometry & Ground Control",
          caption:
            "Top-down rotor clearance and symmetric 60° arm layout beside the FlySky FS-i6 ground transmitter prior to field deployment.",
          tag: "AIRFRAME",
        },
        {
          src: "/Darnish_Sivaraj/media/hexacopter/airframe-iso.jpg",
          title: "Isometric Full-Frame Assembly",
          caption:
            "Full 3/4 isometric perspective of the ESM550 composite frame, landing gear, propellers, and dual-XT60 power harness.",
          tag: "ASSEMBLY",
        },
        {
          src: "/Darnish_Sivaraj/media/hexacopter/early-aluminum-frame.jpg",
          title: "Prototype V1 — Custom Aluminum Frame",
          caption:
            "Early workshop prototype built on custom square-aluminum arms and hexagonal center plates prior to migrating the propulsion and avionics onto the ESM550 airframe.",
          tag: "PROTOTYPE V1",
        },
      ],
    },
    year: "2024 — Present",
    accent: "#44586b",
  },
  {
    slug: "monocopter",
    index: "03",
    title: "Monocopter Drone & 20A 6S FC-ESC PCB",
    subtitle: "All-in-one ESP32 flight controller + 20A up-to-6S brushless ESC board for single-rotor flight",
    domain: "uav-hardware",
    domainLabel: "UAV · Custom PCB · 20A 6S ESC",
    status: "ongoing",
    statusLabel: "Ongoing — V1.0 EasyEDA PCB designed · prototype iteration",
    description:
      "Compact single-rotor monocopter platform powered by a custom 2-sided EasyEDA V1.0 PCB integrating a 2.4GHz wireless MCU, ICM-42688-P IMU, BMP390 barometer, 65V LMR36506 buck converter, and a 20A up-to-6S 3-phase brushless ESC on a single ultra-compact board.",
    problem:
      "Monocopters leave almost zero mass or wiring margin for separate flight-controller and ESC stacks. Combining sensing, wireless MCU, HV regulation, and a 20A 6S 3-phase power stage onto one board eliminates harness weight and failure points.",
    objectives: [
      "Integrate flight controller, sensors, and a 20A up-to-6S BLDC ESC onto one ultra-compact PCB",
      "Support up to 6S LiPo battery input via LMR36506ADDAR synchronous 3.3V buck regulation",
      "Pack 6× CSD18540Q5B VSON-8 MOSFETs (3 top / 3 bottom) with heavy copper pours and thermal vias",
      "Progress safely from bench bring-up and test-stand thrust runs to tethered and free flight",
    ],
    implementation: [
      "2-sided dark-cobalt PCB (EasyEDA V1.0, Nov 2026) co-locating control logic and 20A 6S 3-phase inverter",
      "Top layer: 2.4GHz MCU module (U4) with PCB meander antenna, USB Type-C 16-pin, LMR36506 buck (U2/L2), VBAT/GND pads & Q2/Q5/Q6 VSON-8 MOSFETs",
      "Bottom layer: SPI 3-phase smart gate driver (U6), ICM-42688-P SPI 6-axis IMU (U1), BMP390 I2C barometer (U3) & Q1/Q3/Q4 VSON-8 MOSFETs",
      "Dual Schottky diode OR-ing between VBAT and +5V USB + BEMF phase dividers (A/B/C) + VBAT sense divider",
      "Iterative test-stand propulsion logging → tethered hops → free-flight stabilisation",
    ],
    systemBlocks: ["Up to 6S VBAT", "LMR36506 3V3", "2.4GHz MCU", "ICM42688+BMP390", "20A 3-Ph ESC", "Single Rotor"],
    systemNotes:
      "Single-board integration eliminates inter-board ESC harnesses: top-side and bottom-side VSON-8 NexFET pairs (Q1–Q6) flank the PHASE_A/B/C pads with via-stitched copper pours, while the SPI smart gate driver handles dead-time, charge pump, fault feedback (ESC_FAULT), and BEMF phase sensing back to the 2.4GHz MCU.",
    hardware: [
      "Custom EasyEDA V1.0 2-sided PCB: integrated Monocopter FC + 20A / up to 6S 3-phase BLDC ESC",
      "6× CSD18540Q5B VSON-8 MOSFETs (3 top Q2/Q5/Q6 + 3 bottom Q1/Q3/Q4) driven by SPI 3-phase gate driver (U6)",
      "2.4GHz wireless MCU module (U4) + USB Type-C 16-pin (USB1) + boot/reset micro-switches (SW1/SW2)",
      "ICM-42688-P 6-axis SPI IMU (U1) + BMP390 I2C barometric pressure sensor (U3)",
      "LMR36506ADDAR HV buck converter (up to 6S VBAT → 3.3V) + shielded inductor L2 + Schottky OR-ing diodes",
      "Test stand with thrust, RPM, and current instrumentation for brushless single-rotor propulsion",
    ],
    software: [
      "Single-rotor rate stabilisation loop over SPI ICM-42688-P + BMP390 altitude telemetry",
      "3-phase ESC PWM/SPI gate-driver bring-up, BEMF commutation & ESC_FAULT protection",
      "USB-C flashing & wireless telemetry logging (command vs thrust vs current)",
    ],
    methodology: [
      "Co-designed power and logic schematics in EasyEDA (V1.0) with strict thermal-via and phase-pour sizing",
      "Partitioned noisy 6S switching MOSFETs from SPI IMU and I2C barometer traces across board zones",
      "Gated testing sequence: power-rail & USB-C bring-up → gate-driver dry run → stand thrust → tethered flight",
    ],
    tech: ["EasyEDA", "20A 6S ESC", "CSD18540Q5B", "LMR36506", "ICM-42688-P", "BMP390", "ESP32 / 2.4GHz", "USB-C"],
    contributions: [
      "Architected full schematic & 2-sided PCB layout unifying FC, IMU/Baro, and 20A up-to-6S BLDC ESC",
      "Selected HV 6S-tolerant buck stage (LMR36506) and VSON-8 NexFET bridge with BEMF feedback",
      "Built single-rotor test-stand methodology for propulsion characterization",
    ],
    challenges: [
      {
        challenge: "Separate flight controller, BEC, and 20A 6S ESC modules add prohibitive mass and wiring drag on a monocopter.",
        solution: "Designed an all-in-one 2-sided EasyEDA PCB integrating MCU, IMU, barometer, HV 3.3V buck, and 6-FET 20A ESC.",
      },
      {
        challenge: "Up to 6S LiPo (~25.2V) switching transients can corrupt sensitive 3.3V IMU/baro sensors.",
        solution: "Isolated LMR36506 HV buck power stage, dual Schottky USB/VBAT OR-ing, and zone-separated SPI/I2C routing.",
      },
      {
        challenge: "High 20A phase currents in a compact VSON-8 footprint cause localized heating.",
        solution: "Split Q1–Q6 across top and bottom copper pours with dense thermal stitching vias on all phase and VBAT pads.",
      },
    ],
    testing: [
      "EasyEDA schematic ERC & 3D mechanical/footprint clearance review (V1.0 updated 2026-11-12)",
      "Bench bring-up plan: 3.3V buck regulation under 6S input, USB-C enumeration, IMU/BMP390 SPI/I2C readback",
      "Gate-driver charge pump & unloaded PWM commutation check prior to 20A thrust-stand sweeps",
    ],
    results:
      "Complete custom Monocopter FC + 20A up-to-6S ESC schematic and 2-sided 3D PCB layout completed (EasyEDA V1.0, Nov 2026), ready for fabrication, staged bench bring-up, and thrust-stand validation. Free-flight qualification is not yet claimed.",
    limitations: [
      "Hardware currently at V1.0 PCB layout / pre-flight bench bring-up stage",
      "Compact 2-sided board thermal dissipation bounds sustained 20A bursts without propwash cooling",
      "Single-rotor airframe control authority leaves zero actuator redundancy",
    ],
    future: [
      "Fabricate V1.0 board and run staged 3.3V / SPI / 6S ESC power-up tests",
      "Closed-loop rate stabilisation tuned from thrust-stand telemetry",
      "V1.1 revision incorporating bench thermal and current-ripple measurements",
    ],
    diagram: "monocopter",
    diagramCaption: "Custom EasyEDA V1.0 PCB: 2.4GHz MCU + ICM-42688-P + BMP390 + 20A up-to-6S 3-phase ESC.",
    repo: "",
    media: {
      galleryLabel: "3D PCB RENDERS & SCHEMATIC",
      buttonLabel: "PCB & Schematic",
      photos: [
        {
          src: "/Darnish_Sivaraj/media/monocopter/pcb-top.png",
          title: "3D PCB Top Layer — 2.4GHz MCU, USB-C, 6S Buck & Phase FETs",
          caption:
            "Top-side 3D layout showing the 2.4GHz RF/MCU module (U4) with PCB meander antenna, 16-pin USB Type-C port, boot/reset switches, LMR36506ADDAR 65V buck stage (U2/L2), VBAT/GND pads, and Q2/Q5/Q6 VSON-8 NexFETs.",
          tag: "PCB TOP · 20A 6S",
          surface: "studio",
        },
        {
          src: "/Darnish_Sivaraj/media/monocopter/pcb-bottom.png",
          title: "3D PCB Bottom Layer — Gate Driver, ICM-42688-P, BMP390 & Q1/Q3/Q4",
          caption:
            "Bottom-side 3D layout packing the SPI 3-phase smart gate driver (U6), ICM-42688-P SPI 6-axis IMU (LGA-14), BMP390 I2C barometer (U3), input protection diode (U5), and mirrored Q1/Q3/Q4 VSON-8 MOSFET half-bridges.",
          tag: "PCB BOTTOM · SENSORS",
          surface: "studio",
        },
        {
          src: "/Darnish_Sivaraj/media/monocopter/schematic-sheet.png",
          title: "EasyEDA V1.0 Full Schematic — Monocopter FC + 20A 6S ESC",
          caption:
            "Complete electrical schematic (V1.0, 2026-11-12): LMR36506 6S→3.3V buck, Schottky VBAT/USB OR-ing, USB-C CC resistors, U4 MCU pinout, SPI 3-phase gate driver with BEMF dividers, 6× CSD18540Q5B MOSFETs, ICM-42688-P IMU, and BMP390 barometer.",
          tag: "SCHEMATIC V1.0",
          surface: "studio",
        },
      ],
    },
    year: "2025 — 2026",
    accent: "#3f6b4a",
  },
  {
    slug: "aakruti-2026-masr",
    index: "04",
    title: "Aakruti 2026 — Minimally Actuated Series Robot",
    subtitle: "National Semi-Finalist · Two-actuator coupled multi-joint serial robot (MASR)",
    domain: "robotics-ros2",
    domainLabel: "Robotics · Mechanism Design",
    status: "completed",
    statusLabel: "Completed — Aakruti 2026 National Semi-Finalist",
    description:
      "Engineered a two-actuator Minimally Actuated Series Robot (MASR) where a reduced number of motors drives coordinated motion across multiple joints via a mechanically coupled linkage and transmission architecture.",
    problem:
      "Conventional serial robotic arms require one heavy actuator per joint, inflating distal inertia, wiring complexity, and bill-of-materials cost.",
    objectives: [
      "Achieve coordinated multi-joint serial motion using only two primary actuators",
      "Design a mechanical linkage and transmission system distributing drive torque across joints",
      "Validate workspace kinematics, mechanical CAD, fabrication, and closed motion testing",
    ],
    implementation: [
      "Mechanical linkage & coupled transmission architecture modeled in 3D CAD",
      "Forward/inverse kinematic coupling analysis across linked joint stages",
      "Physical fabrication, two-motor integration, and multi-joint motion testing",
    ],
    systemBlocks: ["2× Base Actuators", "Coupled Linkage", "Transmission", "Multi-Joint Arm", "Motion Test"],
    systemNotes:
      "Mechanical intelligence replaces redundant motors: two base actuators drive a coupled transmission linkage that synchronizes distal joint trajectories while keeping arm inertia compact.",
    hardware: [
      "Two-actuator serial robot drive stage",
      "Mechanically coupled multi-joint linkage & transmission assembly",
      "Fabricated structural arm links and motor mounts",
    ],
    software: [
      "Forward/inverse kinematic coupling equations for two-input multi-joint trajectory planning",
      "Motor control and coordinated motion test sequences",
    ],
    methodology: [
      "Formulated coupled kinematic equations prior to CAD linkage sizing",
      "Iterated mechanical transmission geometry in 3D CAD (Creo / Fusion 360 / SolidWorks)",
      "Fabricated mechanism, integrated actuators, and verified coordinated multi-joint motion",
    ],
    tech: ["Kinematics", "Mechanical Design", "SolidWorks / Creo", "Motor Control", "Fabrication"],
    contributions: [
      "Designed mechanical linkage and coupled transmission mechanism",
      "Performed kinematic analysis, physical fabrication, motor integration & motion testing",
    ],
    challenges: [
      {
        challenge: "Coupled multi-joint links create nonlinear torque ratios and backlash risks.",
        solution: "Matched transmission lever geometry to kinematic workspace requirements and validated physically.",
      },
      {
        challenge: "Maintaining smooth coordinated motion with only two actuators.",
        solution: "Synchronized dual-motor drive profiles matched to the mechanical coupling ratio.",
      },
    ],
    testing: [
      "Kinematic workspace and interference verification in CAD",
      "Bench motion testing demonstrating coordinated multi-joint actuation",
      "National competition evaluation advancing to Aakruti 2026 Semi-Finals",
    ],
    results:
      "Demonstrated coordinated multi-joint movement using only two actuators compared with conventional independently actuated robots, earning Aakruti 2026 National Semi-Finalist recognition.",
    limitations: [
      "Coupled actuation trades arbitrary independent joint posture for actuator count and mass savings",
      "Workspace trajectories follow the designed mechanical coupling envelope",
    ],
    future: [
      "Closed-loop encoder feedback on coupled output links",
      "Lightweight composite link revision for higher payload-to-weight ratio",
    ],
    diagram: "masr",
    diagramCaption: "2 actuators driving multiple serial joints through a coupled transmission linkage.",
    repo: "",
    media: {
      galleryLabel: "CAD, RENDERS & BUILT ARM",
      buttonLabel: "MASR Build Gallery",
      photos: [
        {
          src: "/Darnish_Sivaraj/media/masr/cad-iso-bent-arm.webp",
          title: "Complete Linkage — Isometric View",
          caption:
            "Isometric of the assembled arm: the base and distal square plates, three coupled link stages, cross-pin knuckles, and the mid-link controller / display box.",
          tag: "CAD · ISO VIEW",
          surface: "photo",
        },
        {
          src: "/Darnish_Sivaraj/media/masr/cad-near-vertical.webp",
          title: "Near-Vertical Posture — Joint Stack",
          caption:
            "Linkage standing close to vertical, showing the knuckle plates and pin joints that let the two base actuators carry motion up the distal stages.",
          tag: "CAD · JOINT STACK",
          surface: "photo",
        },
        {
          src: "/Darnish_Sivaraj/media/masr/render-studio-bent.webp",
          title: "Bent-Arm Studio Render",
          caption:
            "Studio render of the arm bent through its coupled joints, with the base plate shadowed on the floor and the controller box mounted on the mid-link.",
          tag: "RENDER · STUDIO",
          surface: "studio",
        },
        {
          src: "/Darnish_Sivaraj/media/masr/render-studio-lean.webp",
          title: "Extended Lean — Studio Render",
          caption:
            "Longer extension of the same two-actuator arm, end plate tilted and the controller / display box carried mid-link across the joint stack.",
          tag: "RENDER · EXTENDED",
          surface: "studio",
        },
        {
          src: "/Darnish_Sivaraj/media/masr/render-white-bent.webp",
          title: "Clean-Background Joint Study",
          caption:
            "Isolated render showing the knuckle joints, cross-pin bosses, and the stacked link sections that make up the coupled arm.",
          tag: "RENDER · JOINT DETAIL",
          surface: "photo",
        },
        {
          src: "/Darnish_Sivaraj/media/masr/cad-vertical-column.webp",
          title: "Folded Column — Front View",
          caption:
            "Arm folded into a straight vertical column in CAD, showing all four link stages and the controller box clamped around the middle link.",
          tag: "CAD · COLUMN",
          surface: "photo",
        },
        {
          src: "/Darnish_Sivaraj/media/masr/photo-studio-extended.webp",
          title: "Built Arm on the Bench",
          caption:
            "Photograph of the fabricated arm laid out on the studio surface: yellow link frames, dark pin plates and knuckles, end plates, and the controller box with its twin connectors.",
          tag: "PHOTO · BUILT ARM",
          surface: "photo",
        },
        {
          src: "/Darnish_Sivaraj/media/masr/cad-flat-links.webp",
          title: "Flat Link Layout — Joint Detail",
          caption:
            "Low-angle CAD view along the arm with the links nearly flat, exposing the yellow frame, dark pin plates, and the round knuckle bosses.",
          tag: "CAD · LINK LAYOUT",
          surface: "photo",
        },
      ],
    },
    year: "2026",
    accent: "#5a5f6b",
  },
  {
    slug: "jasc-janatics-bearing-assembly",
    index: "05",
    title: "JASC – JANATICS Bearing Assembly System",
    subtitle: "Automated PLC-controlled pneumatic sequential bearing press & workpiece station",
    domain: "robotics-ros2",
    domainLabel: "Industrial Automation · PLC",
    status: "completed",
    statusLabel: "Completed — tested automated sequence",
    description:
      "Automated industrial bearing assembly cell integrating pneumatic actuators, proximity/limit sensors, and sequential PLC control to convert a manual bearing insertion task into a repeatable automated cycle.",
    problem:
      "Manual bearing insertion suffers from alignment variability, operator fatigue, and inconsistent cycle times.",
    objectives: [
      "Automate workpiece positioning and bearing insertion through a deterministic sequence",
      "Integrate pneumatic cylinders, industrial sensors, and PLC interlocking",
      "Achieve repeatable, consistent bearing assembly cycles",
    ],
    implementation: [
      "Pneumatic actuation circuit for clamping, positioning, and bearing press insertion",
      "Sensor feedback verifying workpiece presence and end-of-stroke cylinder states",
      "PLC sequential ladder/state control executing safe step-by-step assembly cycles",
    ],
    systemBlocks: ["Workpiece Sensor", "PLC Controller", "Clamp Pneumatic", "Press Cylinder", "Cycle Done"],
    systemNotes:
      "Sensor-interlocked PLC sequence ensures each pneumatic actuator triggers only after the preceding step confirms position — preventing misalignment or dry-press faults.",
    hardware: [
      "Pneumatic actuators (positioning clamp + linear bearing press cylinder)",
      "Industrial position / proximity sensors",
      "Programmable Logic Controller (PLC) + solenoid valve manifold + assembly fixture",
    ],
    software: [
      "Sequential PLC control program governing clamping, bearing insertion, and retract interlocks",
    ],
    methodology: [
      "Mapped manual bearing assembly steps into an interlocked state transition sequence",
      "Integrated pneumatic valves and sensors onto the assembly rig",
      "Tested repeated automated assembly cycles for alignment and repeatability",
    ],
    tech: [
      "PLC Programming",
      "Pneumatics",
      "Industrial Sensors",
      "Sequential Control",
      "Automation",
      "Fusion 360",
    ],
    contributions: [
      "Integrated pneumatic mechanisms, sensors, and PLC hardware",
      "Programmed sequential PLC logic and validated repeatable assembly operation",
    ],
    challenges: [
      {
        challenge: "Unsynchronized pneumatic strokes risk pressing bearings before workpieces seat cleanly.",
        solution: "Added sensor-gated PLC transitions verifying workpiece lock prior to press stroke.",
      },
      {
        challenge: "Converting manual assembly feel into repeatable automated timing.",
        solution: "Tuned pneumatic flow control and PLC dwell/interlock sequencing across repeated cycles.",
      },
    ],
    testing: [
      "Step-by-step I/O sensor and solenoid interlock verification",
      "Continuous automated assembly cycle testing verifying consistent bearing seating",
    ],
    results:
      "Successfully converted the manual bearing insertion workflow into an integrated PLC-pneumatic automated cycle with consistent, repeatable bearing assembly operation.",
    limitations: [
      "Fixture geometry is sized for the target bearing/housing series",
      "Press force monitoring relies on pneumatic regulator setting rather than load-cell closed loop",
    ],
    future: [
      "Inline force/displacement sensing for automated quality pass/fail logging",
      "Vision inspection check for bearing orientation prior to press stroke",
    ],
    diagram: "janatics",
    diagramCaption: "Sensor-gated PLC sequential control across pneumatic clamp and bearing press actuators.",
    repo: "",
    media: {
      galleryLabel: "CAD ASSEMBLY & FUSION 360",
      buttonLabel: "CAD & Build Journal",
      photos: [
        {
          src: "/Darnish_Sivaraj/media/janatics/cad-iso-press-bay.webp",
          title: "Cell Isometric — Press, Feeder & Indexing Stations",
          caption:
            "Fusion 360 assembly of the bearing cell: twin vertical press columns, the vane feeder magazine, the helical-gear indexing table, and the belt-driven transfer axis on the baseplate.",
          tag: "CAD · ISO VIEW",
          surface: "photo",
        },
        {
          src: "/Darnish_Sivaraj/media/janatics/cad-iso-electronics.webp",
          title: "Reverse Isometric — Valve Manifold & Control Bay",
          caption:
            "Opposite-side view exposing the PLC and relay enclosure, the solenoid valve manifold with pneumatic tubing, proximity sensor brackets, and the linear rail carriage blocks.",
          tag: "CAD · CONTROL BAY",
          surface: "photo",
        },
        {
          src: "/Darnish_Sivaraj/media/janatics/cad-top-view-layout.webp",
          title: "Top View — Station Layout & Fixture Envelope",
          caption:
            "Plan view used to check fixture envelopes, sensor line-of-sight, cylinder stroke clearance, and the transfer path between feeder, press, and indexing stations.",
          tag: "CAD · PLAN",
          surface: "photo",
        },
        {
          src: "/Darnish_Sivaraj/media/janatics/fusion-360-assembly.webp",
          title: "Fusion 360 Assembly Tree — Component Breakdown",
          caption:
            "Working assembly with the Fusion 360 browser tree open: rail holders, NEMA 17 drives, helical gear, bearings, and precision set-screw hardware that make up the cell.",
          tag: "CAD · WORKSPACE",
          surface: "photo",
        },
      ],
    },
    journal: [
      {
        stage: "Stage 01 — Task study",
        evidence: "manual cycle breakdown",
        title: "Turning a hand assembly step into a machine sequence",
        body:
          "Started from the manual bearing insertion workflow: operator picks the housing, seats it in the fixture by feel, aligns the bearing, and presses. Recorded where alignment variability and operator fatigue entered the cycle, then split the task into discrete states — load, clamp, verify seat, press, retract, transfer — so each could be sensed and interlocked.",
      },
      {
        stage: "Stage 02 — CAD assembly",
        evidence: "Fusion 360",
        title: "Modelling the cell around fixture envelopes, not around parts",
        body:
          "Built the full cell in Fusion 360: baseplate, linear rails on NEMA 17 belt-driven carriages, the vane-feeder magazine, the helical-gear indexing table, twin vertical press columns, and the control bay. Layout was driven by the envelopes the fixtures need — cylinder stroke clearance, sensor line-of-sight, and the travel path between feeder, press, and index stations — rather than by the individual components.",
      },
      {
        stage: "Stage 03 — Pneumatics & sensing",
        evidence: "clamp + press circuit",
        title: "Two actuators, each with a confirmation before the next move",
        body:
          "Assigned a positioning clamp and a linear bearing press cylinder to the circuit, with the solenoid valve manifold and flow controls mounted in the control bay. Proximity and limit sensors were placed to confirm workpiece presence and both end-of-stroke states, so a press stroke can never fire on an unseated housing.",
      },
      {
        stage: "Stage 04 — PLC sequence",
        evidence: "sensor-gated ladder",
        title: "Interlocks before timers",
        body:
          "Wrote the sequence as sensor-gated transitions rather than fixed delays: each pneumatic step only advances after the previous one reports position. Dwell and flow settings were then layered on top for repeatable seating once the interlock chain behaved correctly on the bench.",
      },
      {
        stage: "Stage 05 — Cycle validation",
        evidence: "repeated automated runs",
        title: "Repeatability checked cycle after cycle",
        body:
          "Verified each I/O point and solenoid independently, then ran continuous automated cycles watching bearing seating consistency and cycle time. Flow-control tuning removed the dry-press and misalignment faults that showed up in the first runs; press force still follows the regulator setting rather than a load-cell loop, which is the first item on the roadmap.",
      },
    ],
    year: "2024 — 2025",
    accent: "#6e5a3a",
  },
];

export const statusStyle: Record<ProjectStatus, string> = {
  completed: "border-[#3f6b4a]/40 bg-[#3f6b4a]/10 text-[#31563f]",
  ongoing: "border-[#315c9b]/40 bg-[#315c9b]/10 text-[#315c9b]",
  concept: "border-[#9a7b33]/40 bg-[#9a7b33]/12 text-[#7a6229]",
};
