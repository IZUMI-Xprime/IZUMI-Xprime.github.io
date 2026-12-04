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
  year: string;
  accent: string;
}

export const projects: Project[] = [
  {
    slug: "aerobos",
    index: "01",
    title: "AeroBOS",
    subtitle: "Software-defined Background-Oriented Schlieren (BOS) optical gas imaging & agentic isolation",
    domain: "vision-ai",
    domainLabel: "Computer Vision · Cloud AI",
    status: "completed",
    statusLabel: "Completed — OpenCV AI Competition 2026 entry",
    description:
      "Converts standard visible/NIR CCTV cameras into quantitative optical gas imagers using OpenCV 5 + COOL (Arm NEON / SVE) on AWS Graviton3/4, 2D FFT Poisson Schlieren reconstruction, SageMaker spatiotemporal verification, Amazon Bedrock multimodal root-cause diagnosis, and AWS IoT Core SCADA valve isolation.",
    problem:
      "Cooled MWIR/LWIR optical gas imaging cameras cost $85k–$120k per unit, blocking continuous 24/7 methane and VOC leak detection across industrial facilities.",
    objectives: [
      "Extract sub-pixel refractive gas deflections from standard camera textures via BOS",
      "Accelerate dense optical flow and 2D FFT Poisson inversion on AWS Graviton (Arm64 + COOL)",
      "Separate methane plumes from steam vents and solar thermal mirages before SCADA actuation",
      "Orchestrate CAD-aware root-cause diagnosis, drift forecasting, and MQTT valve isolation",
      "Provide an offline CLI, Streamlit inspection suite, and browser-based Schlieren simulator",
    ],
    implementation: [
      "DIS sub-pixel optical flow + Sobel spatial divergence + 2D FFT Poisson OPD inversion",
      "Direct Form II IIR Butterworth vortex bandpass (0.5–8.0 Hz) isolating turbulent plumes",
      "AWS SageMaker endpoint (TimeSformer / VideoMAE) classifying Methane vs. Steam vs. Mirage",
      "Amazon Bedrock (Claude 3.5 Sonnet) visual root-cause agent assigning OSHA PSM severity",
      "ConvLSTM 15-minute drift forecaster exporting RFC 7946 GeoJSON evacuation perimeters",
      "AWS IoT Core MQTT ESD valve actuation + Timestream + Grafana + Streamlit / CLI apps",
    ],
    systemBlocks: [
      "RTSP Camera",
      "DIS Flow + FFT",
      "IIR Bandpass",
      "SageMaker",
      "Bedrock Agent",
      "AWS IoT SCADA",
    ],
    systemNotes:
      "Physics-first pipeline: optical flow displacement d(x,y) feeds spatial divergence and FFT Poisson inversion to reconstruct Optical Path Difference Φ(x,y). Only 3-sigma vortex-band anomalies reach SageMaker and Bedrock, preventing false SCADA shutdowns on steam or mirage scenes.",
    hardware: null,
    software: [
      "aerobos/bos_core.py & refractometer.py: DIS optical flow + 2D Poisson FFT inversion",
      "aerobos/plume_metrics.py & dispersion_model.py: adaptive sigma mask, TURBO HUD, Gladstone-Dale flux",
      "ai_orchestrator.py: SageMaker classifier, Bedrock multimodal diagnostician, ConvLSTM GeoJSON",
      "apps/app.py (Streamlit side-by-side playback) & apps/process_video.py (headless CLI)",
      "index.html: self-contained live browser Schlieren simulator & 20-scenario gallery on GitHub Pages",
    ],
    methodology: [
      "Derived Gladstone-Dale refraction coupling and discrete 5-point Laplacian FFT inversion",
      "Built aerobos/synthetic_sample.py (cv2.remap Gaussian refractive plume) for ground-truth checks",
      "Evaluated across 20 documented industrial & distractor scenarios (methane, steam, mirage)",
      "Separated offline local pipeline from AWS cloud orchestration for reproducible verification",
    ],
    tech: [
      "OpenCV 5 / COOL",
      "AWS Graviton3/4",
      "Amazon Bedrock",
      "AWS SageMaker",
      "AWS IoT Core",
      "ConvLSTM",
      "Streamlit",
      "Python",
    ],
    contributions: [
      "Architected full Schlieren physics kernel (DIS + FFT Poisson + IIR bandpass)",
      "Integrated SageMaker spatiotemporal classification, Bedrock diagnosis, and IoT MQTT actuation",
      "Built interactive web simulator, Streamlit inspection UI, and 20-scenario verification suite",
    ],
    challenges: [
      {
        challenge: "Thermal heat mirages and cooling-tower steam trigger false positives in pure optical-flow detectors.",
        solution: "Combined 0.5–8.0 Hz Strouhal vortex bandpass with a 30-frame SageMaker TimeSformer/VideoMAE spatiotemporal classifier.",
      },
      {
        challenge: "High-resolution dense optical flow and Poisson inversion can bottleneck edge/cloud CPUs.",
        solution: "Vectorised DIS and cv2.dft FFT kernels using Cloud-Optimized OpenCV (COOL) Arm64 NEON/SVE primitives on Graviton.",
      },
      {
        challenge: "Physical methane releases are hazardous and impractical to stage for open testing.",
        solution: "Built a synthetic cv2.remap refractive-displacement generator and a 20-scenario benchmark suite in dataset_tests/.",
      },
    ],
    testing: [
      "Synthetic refractive plume verification (sample_test_video.mp4 -> sample_annotated.mp4)",
      "20-scenario benchmark suite (methane leaks vs. steam vents vs. asphalt/furnace mirages)",
      "Offline CLI batch runs and Streamlit side-by-side TURBO Schlieren HUD checks",
    ],
    results:
      "Demonstrated end-to-end in public repository and live interactive GitHub Pages deployment: reconstructs invisible refractive gas plumes in synthetic and 20-scenario benchmark suites while suppressing steam/mirage distractors. Physical live-plant refinery deployment is outside the current academic/competition verification scope.",
    limitations: [
      "Requires textured background surfaces for sub-pixel Background-Oriented Schlieren contrast",
      "Evaluated on synthetic refractive benchmarks and curated test scenarios rather than live refinery lines",
      "Severe camera shake or low-light sensor noise reduces displacement SNR",
    ],
    future: [
      "Multi-camera triangulation for 3D volumetric plume mass-flux estimation",
      "Controlled physical gas-cell validation with calibrated optical targets",
      "Embedded edge quantization for camera-mounted Arm SoCs",
    ],
    diagram: "aerobos",
    diagramCaption: "Background-Oriented Schlieren optical flow → FFT Poisson → SageMaker/Bedrock → SCADA isolation.",
    repo: "https://github.com/IZUMI-Xprime/AeroBOS",
    repos: [
      { label: "GitHub Repo (AeroBOS)", url: "https://github.com/IZUMI-Xprime/AeroBOS" },
    ],
    liveUrl: "https://izumi-xprime.github.io/AeroBOS/",
    year: "2026",
    accent: "#38e1ff",
  },
  {
    slug: "wildlife-sentinel",
    index: "02",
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
        src: "/media/wildlife-sentinel/tracking-demo.mp4",
        poster: "/media/wildlife-sentinel/tracking-poster.jpg",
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
          src: "/media/wildlife-sentinel/tracking-poster.jpg",
          title: "Instance Segmentation Masks & Unique IDs",
          caption:
            "YOLOv8n-seg traces exact polygon outlines per individual with distinct tracking colors (#2 green, #3 amber, #1 blue) instead of coarse bounding boxes.",
          tag: "POLYGON MASKS",
        },
        {
          src: "/media/wildlife-sentinel/occlusion-tracking.jpg",
          title: "Occlusion Persistence via ByteTrack",
          caption:
            "ByteTrack association preserves active track IDs through partial overlap and body occlusion without resetting unique individual counts.",
          tag: "BYTETRACK ID",
        },
        {
          src: "/media/wildlife-sentinel/reentry-persistence.jpg",
          title: "Multi-Target Separation After Overlap",
          caption:
            "All three subjects remain cleanly separated with persistent identities (#1, #2, #3) fed into the seen_track_ids unique counter.",
          tag: "UNIQUE COUNTING",
        },
      ],
    },
    year: "2024 — 2026",
    accent: "#22d3ee",
  },
  {
    slug: "autonomous-hexacopter",
    index: "03",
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
        src: "/media/hexacopter/flight-test.mp4",
        poster: "/media/hexacopter/flight-poster.jpg",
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
          src: "/media/hexacopter/hero-ground-rig.jpg",
          title: "Flight-Ready ESM550 & FlySky FS-i6 TX",
          caption:
            "Complete 6-rotor platform paired with the FlySky FS-i6 6-channel radio controller — red front orientation arms, white lateral arms, orange BLDC motors, and top GPS 7M puck.",
          tag: "FLIGHT RIG",
        },
        {
          src: "/media/hexacopter/avionics-stack.jpg",
          title: "Avionics Core & Telemetry Wiring",
          caption:
            "Close-up of the ArduCopter flight controller on blue anti-vibration bobbins, YCRC FPV radio telemetry air module, FlySky FS-iA6B receiver, GPS 7M compass, and XT60 power bus.",
          tag: "AVIONICS",
        },
        {
          src: "/media/hexacopter/esp32-cam-gimbal.jpg",
          title: "Underside ESP32-CAM Servo Tilt Rig",
          caption:
            "Low-angle underbelly view showing the ESP32-CAM vision module mounted on a blue SG90 micro-servo pitch bracket beneath the landing skids, flanked by green and blue nav LEDs.",
          tag: "VISION PAYLOAD",
        },
        {
          src: "/media/hexacopter/powered-telemetry.jpg",
          title: "Powered Bench Check & Voltage HUD",
          caption:
            "Live avionics bench test with active green GPS lock LED, illuminated ArduCopter status indicators, green/blue arm navigation lights, and 7-segment LiPo voltage monitor.",
          tag: "BENCH POWER",
        },
        {
          src: "/media/hexacopter/topdown-tx-rig.jpg",
          title: "Overhead Geometry & Ground Control",
          caption:
            "Top-down rotor clearance and symmetric 60° arm layout beside the FlySky FS-i6 ground transmitter prior to field deployment.",
          tag: "AIRFRAME",
        },
        {
          src: "/media/hexacopter/airframe-iso.jpg",
          title: "Isometric Full-Frame Assembly",
          caption:
            "Full 3/4 isometric perspective of the ESM550 composite frame, landing gear, propellers, and dual-XT60 power harness.",
          tag: "ASSEMBLY",
        },
        {
          src: "/media/hexacopter/early-aluminum-frame.jpg",
          title: "Prototype V1 — Custom Aluminum Frame",
          caption:
            "Early workshop prototype built on custom square-aluminum arms and hexagonal center plates prior to migrating the propulsion and avionics onto the ESM550 airframe.",
          tag: "PROTOTYPE V1",
        },
      ],
    },
    year: "2024 — Present",
    accent: "#4f7cff",
  },
  {
    slug: "flight-controller-esc",
    index: "04",
    title: "Custom Flight Controller + Universal ESC",
    subtitle: "Bespoke KiCad PCB avionics and brushless power stage",
    domain: "uav-hardware",
    domainLabel: "Embedded · PCB Design",
    status: "ongoing",
    statusLabel: "Ongoing — hardware bring-up",
    description:
      "Custom flight-controller PCB architecture with embedded control firmware, full sensor integration, managed multi-cell power (up to 6S LiPo), and a universal 20A+ 3-phase ESC architecture for brushless motor drive.",
    problem:
      "Off-the-shelf stacks constrain sensor choice, power routing, and form factor. A custom architecture allows co-designed control, sensing, and 6S power stages for both multi-rotor and single-rotor airframes.",
    objectives: [
      "Own the full avionics stack: sensing, control, 6S HV buck regulation, and 3-phase BLDC drive",
      "Support up to 6S LiPo multi-cell batteries safely with LMR36506 regulation and low-noise sensor rails",
      "Design a 20A 3-phase power stage using VSON-8 NexFETs and SPI smart gate drivers",
      "Validate each stage on the bench before flight",
    ],
    implementation: [
      "Custom PCB architecture (partitioned controller + 20A / up-to-6S 3-phase power stage)",
      "Embedded controller firmware with SPI IMU (ICM-42688-P), I2C barometer (BMP390), and GPS drivers",
      "3-phase half-bridge ESC design using 6× CSD18540Q5B VSON-8 MOSFETs and BEMF sensing",
      "6S-capable LMR36506ADDAR synchronous buck stage with thermal via stitching and protection",
      "Bench validation: thrust, current, thermal, and signal integrity",
    ],
    systemBlocks: ["6S LiPo Bus", "LMR36506 3V3", "MCU + IMU", "SPI Gate Drv", "6× VSON8 FETs", "BLDC Motors"],
    systemNotes:
      "Partitioned avionics & 20A/6S power architecture: high-current VSON-8 switching loops and thermal via arrays sit on dedicated copper pours separated from the SPI IMU and I2C barometer, with BEMF resistive dividers feeding commutation feedback back to the MCU.",
    hardware: [
      "Flight-controller stage: MCU, ICM-42688-P SPI IMU, BMP390 baro, GPS interface, filtered 3.3V rails",
      "Universal 20A / up to 6S ESC stage: 3-phase smart gate driver, 6× CSD18540Q5B VSON-8 MOSFETs, BEMF dividers",
      "Up-to-6S LiPo power path: LMR36506ADDAR HV buck, dual Schottky VBAT/USB OR-ing, VBAT voltage sense",
      "Debug/test points for scope probing and staged bring-up",
    ],
    software: [
      "Bare-metal / RTOS firmware: sensor drivers, control loop, ESC protocol",
      "Calibration routines: IMU, ESC endpoints, current-sense scaling",
      "Bench telemetry logging for thrust / current / thermal review",
    ],
    methodology: [
      "Schematic → layout → DFM review before any fabrication",
      "Staged bring-up: power rails, then MCU, then sensors, then ESC, then motors",
      "Each stage validated with scope + meter before the next is energised",
    ],
    tech: ["KiCad", "STM32 / ESP32", "C++", "BLDC Control", "IMU / GPS", "Power Electronics"],
    contributions: [
      "Architected controller + ESC board partitioning",
      "Developed firmware bring-up and sensor integration",
      "Validated power stage under load",
    ],
    challenges: [
      {
        challenge: "Switching noise threatened IMU and sensor-rail integrity.",
        solution: "Partitioned power domains, LC filtering on sensor rails, and disciplined grounding.",
      },
      {
        challenge: "One ESC must serve motors with different current demands.",
        solution: "Universal footprint with rated margins plus per-build current-sense calibration.",
      },
      {
        challenge: "Bring-up faults on a combined board are hard to isolate.",
        solution: "Test points and staged power-up sequence isolating each subsystem.",
      },
    ],
    testing: [
      "Continuity and rail-voltage checks before first power",
      "No-load → loaded ESC sweeps with current and thermal logging",
      "Thrust-stand runs correlating command, current, and output",
      "Signal-integrity spot checks on sensor buses under switching load",
    ],
    results:
      "Boards designed, partitioned, and in staged bring-up with bench validation in progress. Flight readiness is not claimed — status is honestly hardware bring-up, with test-stand data guiding each iteration.",
    limitations: [
      "Not yet flight-qualified; tuning and safety interlocks still in progress",
      "Motor/prop combinations require per-build calibration",
      "Thermal envelope bounds sustained current ratings",
    ],
    future: [
      "Closed-loop flight tuning on a reference airframe",
      "Blackbox logging and failsafe behaviour suite",
      "Revision pass from bring-up findings (connector, thermal, layout)",
    ],
    diagram: "avionics",
    diagramCaption: "Controller + power/ESC partitioning with filtered sensor rails.",
    repo: "",
    year: "2024 — Present",
    accent: "#a78bfa",
  },
  {
    slug: "monocopter",
    index: "05",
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
          src: "/media/monocopter/pcb-top.png",
          title: "3D PCB Top Layer — 2.4GHz MCU, USB-C, 6S Buck & Phase FETs",
          caption:
            "Top-side 3D layout showing the 2.4GHz RF/MCU module (U4) with PCB meander antenna, 16-pin USB Type-C port, boot/reset switches, LMR36506ADDAR 65V buck stage (U2/L2), VBAT/GND pads, and Q2/Q5/Q6 VSON-8 NexFETs.",
          tag: "PCB TOP · 20A 6S",
          surface: "studio",
        },
        {
          src: "/media/monocopter/pcb-bottom.png",
          title: "3D PCB Bottom Layer — Gate Driver, ICM-42688-P, BMP390 & Q1/Q3/Q4",
          caption:
            "Bottom-side 3D layout packing the SPI 3-phase smart gate driver (U6), ICM-42688-P SPI 6-axis IMU (LGA-14), BMP390 I2C barometer (U3), input protection diode (U5), and mirrored Q1/Q3/Q4 VSON-8 MOSFET half-bridges.",
          tag: "PCB BOTTOM · SENSORS",
          surface: "studio",
        },
        {
          src: "/media/monocopter/schematic-dark.png",
          title: "EasyEDA V1.0 Full Schematic — Monocopter FC + 20A 6S ESC",
          caption:
            "Complete electrical schematic (V1.0, 2026-11-12): LMR36506 6S→3.3V buck, Schottky VBAT/USB OR-ing, USB-C CC resistors, U4 MCU pinout, SPI 3-phase gate driver with BEMF dividers, 6× CSD18540Q5B MOSFETs, ICM-42688-P IMU, and BMP390 barometer.",
          tag: "SCHEMATIC V1.0",
          surface: "studio",
        },
      ],
    },
    year: "2025 — 2026",
    accent: "#34d399",
  },
  {
    slug: "ros2-robotics",
    index: "06",
    title: "Robotics & ROS 2 Laboratory",
    subtitle: "Simulation, kinematics, and manipulator control in Jazzy",
    domain: "robotics-ros2",
    domainLabel: "ROS 2 · Manipulation",
    status: "ongoing",
    statusLabel: "Ongoing — continuous experimentation",
    description:
      "Structured ROS 2 Jazzy programme: robot simulation, kinematics modelling, manipulator control, and autonomy experiments forming the software foundation for physical platforms.",
    problem:
      "Physical robots are expensive to crash. A disciplined sim-first ROS 2 workflow de-risks kinematics, control, and autonomy before hardware deployment.",
    objectives: [
      "Build a reusable ROS 2 Jazzy workspace and launch architecture",
      "Model manipulators correctly (URDF/Xacro) and visualise in RViz/Gazebo",
      "Work through forward/inverse kinematics to trajectory control",
      "Keep a bridge path open to real ESP32/STM32 hardware",
    ],
    implementation: [
      "ROS 2 Jazzy workspace with standard package structure",
      "URDF/Xacro modelling with Gazebo + RViz visualisation",
      "Forward / inverse kinematics studies for manipulators",
      "Joint-trajectory and Cartesian control experiments",
      "Bridge path toward real ESP32 / STM32 hardware interface",
    ],
    systemBlocks: ["URDF Model", "Gazebo Sim", "RViz", "Kinematics", "Controllers", "HW Bridge"],
    systemNotes:
      "Simulation is the primary rig: described robots (URDF/Xacro) spawn in Gazebo, state visualises in RViz, and the same topic/service interfaces the controllers use are the ones the future hardware bridge will implement — so sim work transfers instead of being thrown away.",
    hardware: null,
    software: [
      "ROS 2 Jazzy packages: description, simulation, control, demos",
      "Gazebo worlds and RViz configurations",
      "Kinematics experiments and trajectory-control nodes",
      "Documented launch files for one-command experiment startup",
    ],
    methodology: [
      "One concept per experiment series, each runnable from a single launch",
      "Model → visualise → move → control progression",
      "Everything version-controlled with reproducible workspace setup",
    ],
    tech: ["ROS 2 Jazzy", "Gazebo", "RViz", "Python", "Linux", "Git"],
    contributions: [
      "Built reusable sim workspace and launch architecture",
      "Documented kinematics → control experiment series",
    ],
    challenges: [
      {
        challenge: "TF frames and joint conventions caused silent modelling errors.",
        solution: "RViz-first verification habit: visualise frames before writing any control code.",
      },
      {
        challenge: "Sim-tuned gains rarely transfer directly to hardware.",
        solution: "Kept controller interfaces hardware-agnostic and logged assumptions for the bridge stage.",
      },
    ],
    testing: [
      "Launch-file smoke tests for every experiment package",
      "Known-pose checks for FK/IK consistency",
      "Trajectory execution review in sim before any hardware attempt",
    ],
    results:
      "A working sim-first laboratory: described robots simulate and visualise, kinematics studies run, and controller experiments execute in Gazebo. Hardware deployment is the active frontier, not a claimed result.",
    limitations: [
      "Simulation only — contact dynamics and real sensor noise differ",
      "No physical manipulator deployment claimed yet",
      "Hardware bridge interface still being defined",
    ],
    future: [
      "ros2_control hardware interface to ESP32/STM32",
      "MoveIt-based planning experiments",
      "Sim-to-real validation on a small arm",
    ],
    diagram: "ros2",
    diagramCaption: "Sim-first loop with hardware-agnostic controller interfaces.",
    repo: "",
    year: "2024 — Present",
    accent: "#fbbf24",
  },
  {
    slug: "uno-q-server",
    index: "07",
    title: "UNO-Q Multiplayer Server",
    subtitle: "FastAPI + WebSocket game infrastructure with LAN discovery",
    domain: "infrastructure",
    domainLabel: "Real-Time Systems · Backend",
    status: "completed",
    statusLabel: "Completed — playable release",
    description:
      "Full multiplayer game server: FastAPI + WebSockets real-time engine, SQLite persistence, and mDNS/DNS-SD LAN discovery so clients find and join rooms with zero configuration.",
    problem:
      "Local multiplayer needs low-latency state sync, clean room lifecycle, and effortless discovery — without depending on external matchmaking infrastructure.",
    objectives: [
      "Authoritative real-time game state over WebSockets",
      "Clean room lifecycle: create, join, play, reconnect, teardown",
      "Zero-config LAN discovery for players on the same network",
      "Persist players, rooms, and history without operational overhead",
    ],
    implementation: [
      "FastAPI + WebSocket real-time game-state engine",
      "Room lifecycle, turn validation, and reconnect handling",
      "SQLite persistence for players, rooms, and history",
      "mDNS / DNS-SD advertisement for zero-config LAN discovery",
      "Typed protocol between server and clients",
    ],
    systemBlocks: ["mDNS Discovery", "Lobby / Rooms", "WS Game Engine", "Turn Validator", "SQLite"],
    systemNotes:
      "Server-authoritative design: clients render and request, the server validates and broadcasts. Discovery (mDNS/DNS-SD) is fully separate from gameplay traffic, so lobby browsing never interferes with the real-time loop.",
    hardware: null,
    software: [
      "FastAPI WebSocket game-state engine with typed messages",
      "Room manager: lifecycle, turn order, validation, reconnects",
      "SQLite layer for players, rooms, and match history",
      "mDNS/DNS-SD advertiser + browser for LAN discovery",
    ],
    methodology: [
      "Protocol first: message shapes fixed before gameplay logic",
      "Single-client loopback, then multi-client, then LAN discovery",
      "Reconnect and invalid-turn cases tested as first-class paths",
    ],
    tech: ["FastAPI", "WebSockets", "SQLite", "mDNS / DNS-SD", "Python"],
    contributions: [
      "Designed server authority and message protocol",
      "Implemented discovery + lobby + gameplay loop",
    ],
    challenges: [
      {
        challenge: "Stale or dropped sockets left ghost players in rooms.",
        solution: "Heartbeat + explicit reconnect handshake reclaiming the same seat.",
      },
      {
        challenge: "Out-of-turn or malformed moves could corrupt shared state.",
        solution: "Server-side turn validation rejecting anything outside the legal transition.",
      },
      {
        challenge: "Manual IP entry made LAN play painful.",
        solution: "mDNS/DNS-SD advertisement so clients discover the server automatically.",
      },
    ],
    testing: [
      "Multi-client playthroughs including disconnect/reconnect mid-game",
      "Invalid-move fuzzing against the turn validator",
      "Discovery tests across subnets and device combinations",
      "SQLite recovery checks after unclean shutdown",
    ],
    results:
      "Playable release demonstrated: clients discover the server on LAN, rooms fill, turns validate, reconnects reclaim seats, and history persists. Load or latency benchmarks are not claimed — it is built for local play, not internet scale.",
    limitations: [
      "LAN-scoped by design — no internet matchmaking or relay",
      "SQLite bounds concurrent-write scale (appropriate for its scope)",
      "No anti-cheat beyond server authority",
    ],
    future: [
      "Spectator mode and replay from stored history",
      "Container image for one-command hosting",
      "Optional relay for cross-network play",
    ],
    diagram: "server",
    diagramCaption: "Discovery separate from play; server validates every transition.",
    repo: "",
    year: "2024",
    accent: "#f472b6",
  },
  {
    slug: "aakruti-2026-masr",
    index: "08",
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
    year: "2026",
    accent: "#38e1ff",
  },
  {
    slug: "jasc-janatics-bearing-assembly",
    index: "09",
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
    tech: ["PLC Programming", "Pneumatics", "Industrial Sensors", "Sequential Control", "Automation"],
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
    year: "2024 — 2025",
    accent: "#fb923c",
  },
];

export const statusStyle: Record<ProjectStatus, string> = {
  completed: "border-emerald-400/30 bg-emerald-400/10 text-emerald-300",
  ongoing: "border-sky-400/30 bg-sky-400/10 text-sky-300",
  concept: "border-amber-400/30 bg-amber-400/10 text-amber-300",
};
