"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { Box, Pause, Play, RotateCcw } from "lucide-react";
import type { DiagramKind } from "@/data/projects";
import {
  useWebGLSupport,
  prefersReducedMotion,
  createDarkRenderer,
  disposeObject3D,
  createGlowSpriteTexture,
} from "./threeUtils";

interface SystemDiorama3DProps {
  kind: DiagramKind;
  accent: string;
  title: string;
  compact?: boolean;
}

export function SystemDiorama3D({
  kind,
  accent,
  title,
  compact = false,
}: SystemDiorama3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglOk = useWebGLSupport();
  const [wireframe, setWireframe] = useState(false);
  const [autoRotate, setAutoRotate] = useState(true);

  const wireframeRef = useRef(wireframe);
  const autoRotateRef = useRef(autoRotate);
  const rootGroupRef = useRef<THREE.Group | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const controlsRef = useRef<OrbitControls | null>(null);

  useEffect(() => {
    wireframeRef.current = wireframe;
    if (!rootGroupRef.current) return;
    rootGroupRef.current.traverse((obj) => {
      const m = (obj as THREE.Mesh).material;
      if (!m) return;
      const list = Array.isArray(m) ? m : [m];
      list.forEach((mat) => {
        if ("wireframe" in mat && mat.userData?.allowWireframe !== false) {
          (mat as THREE.MeshStandardMaterial).wireframe = wireframe;
        }
      });
    });
  }, [wireframe]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  const resetCamera = () => {
    if (!cameraRef.current || !controlsRef.current) return;
    cameraRef.current.position.set(3.8, 2.5, 4.4);
    controlsRef.current.target.set(0, 0.1, 0);
    controlsRef.current.update();
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !webglOk) return;

    const reduced = prefersReducedMotion();

    const renderer = createDarkRenderer(container);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf0efe9, 0.05);

    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(40, w / h, 0.1, 60);
    camera.position.set(3.8, 2.5, 4.4);
    cameraRef.current = camera;

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.minDistance = 2.2;
    controls.maxDistance = 9;
    controls.target.set(0, 0.1, 0);
    controlsRef.current = controls;

    // Lighting
    scene.add(new THREE.AmbientLight(0x444b46, 0.55));
    const accentColor = new THREE.Color(accent);
    const keyLight = new THREE.PointLight(accentColor, 16, 20, 1.5);
    keyLight.position.set(3.2, 4.2, 3.6);
    scene.add(keyLight);
    const rimLight = new THREE.PointLight(0x315c9b, 10, 18, 1.5);
    rimLight.position.set(-3.5, -1.5, -3.2);
    scene.add(rimLight);
    const dirLight = new THREE.DirectionalLight(0xfafafa, 1.35);
    dirLight.position.set(2, 6, 3);
    scene.add(dirLight);

    // Base grid
    const grid = new THREE.GridHelper(10, 16, 0xd8dad4, 0xedeae4);
    grid.position.y = -1.35;
    const gMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.5;
    });
    scene.add(grid);

    const root = new THREE.Group();
    scene.add(root);
    rootGroupRef.current = root;

    const darkMetal = new THREE.MeshStandardMaterial({
      color: 0x111827,
      metalness: 0.78,
      roughness: 0.28,
    });
    const alloy = new THREE.MeshStandardMaterial({
      color: 0x24344d,
      metalness: 0.85,
      roughness: 0.22,
    });
    const glowMat = new THREE.MeshStandardMaterial({
      color: accentColor,
      emissive: accentColor,
      emissiveIntensity: 1.3,
      metalness: 0.2,
      roughness: 0.25,
    });
    const pcbMat = new THREE.MeshStandardMaterial({
      color: 0xd8dad4,
      metalness: 0.4,
      roughness: 0.45,
    });

    const updaters: ((t: number, dt: number) => void)[] = [];
    const glowTex = createGlowSpriteTexture(accent);

    if (kind === "aerobos") {
      // Industrial pipeline + ESD valve + Schlieren optical plume + camera frustum
      const pipe = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 3.6, 20), alloy);
      pipe.rotation.z = Math.PI / 2;
      pipe.position.y = -0.3;
      root.add(pipe);

      const flange = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.14, 20), darkMetal);
      flange.rotation.z = Math.PI / 2;
      flange.position.set(0, -0.3, 0);
      root.add(flange);

      const valveBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.56, 0.42), darkMetal);
      valveBody.position.set(-0.9, -0.25, 0);
      root.add(valveBody);

      const valveWheel = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.04, 10, 28), glowMat);
      valveWheel.rotation.x = Math.PI / 2;
      valveWheel.position.set(-0.9, 0.18, 0);
      root.add(valveWheel);

      // Camera on left scanning the flange
      const cam = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.26, 0.26), alloy);
      cam.position.set(-1.6, 0.45, 1.4);
      cam.lookAt(0, 0.2, 0);
      root.add(cam);

      const frustum = new THREE.Mesh(
        new THREE.ConeGeometry(0.95, 2.2, 4, 1, true),
        new THREE.MeshBasicMaterial({
          color: accentColor,
          wireframe: true,
          transparent: true,
          opacity: 0.22,
        })
      );
      frustum.material.userData = { allowWireframe: false };
      frustum.position.set(-0.75, 0.3, 0.65);
      frustum.lookAt(0.2, 0.15, -0.2);
      frustum.rotateX(Math.PI / 2);
      root.add(frustum);

      // Schlieren refractive gas plume particles rising from flange
      const pCount = 240;
      const pPos = new Float32Array(pCount * 3);
      const pSeed = Array.from({ length: pCount }, () => ({
        phase: Math.random() * Math.PI * 2,
        r: 0.08 + Math.random() * 0.45,
        h: Math.random() * 1.9,
      }));
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
      const pMat = new THREE.PointsMaterial({
        size: 0.16,
        map: glowTex ?? undefined,
        color: accentColor,
        transparent: true,
        opacity: 0.8,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      });
      const plume = new THREE.Points(pGeo, pMat);
      root.add(plume);

      updaters.push((t) => {
        valveWheel.rotation.z = Math.sin(t * 1.2) * 0.6;
        const attr = pGeo.getAttribute("position") as THREE.BufferAttribute;
        for (let i = 0; i < pCount; i++) {
          const s = pSeed[i];
          const lift = ((s.h + t * 0.55) % 1.9);
          const spread = 0.12 + lift * 0.42;
          attr.setXYZ(
            i,
            Math.cos(s.phase + t * 2.2 + lift * 2.4) * s.r * spread * 2.2 + lift * 0.18,
            -0.05 + lift,
            Math.sin(s.phase + t * 2.0 + lift * 2.2) * s.r * spread * 2.2
          );
        }
        attr.needsUpdate = true;
      });
    } else if (kind === "vision") {
      // Camera frustum + moving tracked target + Kalman covariance ellipse + trajectory trail
      const camGroup = new THREE.Group();
      camGroup.position.set(-1.65, 0.75, 1.35);
      camGroup.lookAt(0.2, -0.1, -0.2);
      const camBody = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.28, 0.34), alloy);
      camGroup.add(camBody);
      const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.18, 16), glowMat);
      lens.rotation.x = Math.PI / 2;
      lens.position.z = 0.22;
      camGroup.add(lens);
      root.add(camGroup);

      const fovCone = new THREE.Mesh(
        new THREE.ConeGeometry(1.3, 2.8, 4, 1, true),
        new THREE.MeshBasicMaterial({ color: accentColor, wireframe: true, transparent: true, opacity: 0.18 })
      );
      fovCone.material.userData = { allowWireframe: false };
      fovCone.position.set(-0.55, 0.32, 0.45);
      fovCone.lookAt(0.45, -0.1, -0.35);
      fovCone.rotateX(Math.PI / 2);
      root.add(fovCone);

      const targetGroup = new THREE.Group();
      const bbox = new THREE.Mesh(
        new THREE.BoxGeometry(0.68, 0.85, 0.68),
        new THREE.MeshBasicMaterial({ color: accentColor, wireframe: true })
      );
      targetGroup.add(bbox);
      const subject = new THREE.Mesh(new THREE.IcosahedronGeometry(0.26, 1), glowMat);
      targetGroup.add(subject);
      const covRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.55, 0.018, 10, 36),
        new THREE.MeshBasicMaterial({ color: 0x3f6b4a, transparent: true, opacity: 0.8 })
      );
      covRing.rotation.x = Math.PI / 2;
      covRing.position.y = -0.35;
      targetGroup.add(covRing);
      root.add(targetGroup);

      // Trajectory ribbon
      const trailPts = Array.from({ length: 48 }, (_, i) => {
        const a = (i / 48) * Math.PI * 2;
        return new THREE.Vector3(0.35 + Math.cos(a) * 0.95, -0.15, -0.25 + Math.sin(a * 2) * 0.55);
      });
      const trailCurve = new THREE.CatmullRomCurve3(trailPts, true);
      root.add(
        new THREE.Mesh(
          new THREE.TubeGeometry(trailCurve, 96, 0.018, 8, true),
          new THREE.MeshBasicMaterial({ color: 0x315c9b, transparent: true, opacity: 0.45 })
        )
      );

      updaters.push((t) => {
        const u = (((t * 0.12) % 1) + 1) % 1;
        const pos = trailCurve.getPointAt(u);
        targetGroup.position.copy(pos);
        subject.rotation.y = t * 1.1;
        covRing.scale.setScalar(1 + Math.sin(t * 3) * 0.08);
      });
    } else if (kind === "hexacopter") {
      // Authentic ESM550 Livery: 2 red front arms, 2 white lateral arms, 2 black rear arms,
      // copper/orange BLDC motors, GPS 7M dome, landing skids, and underside servo-mounted ESP32-CAM
      const hex = new THREE.Group();
      root.add(hex);

      const redArmMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.35, roughness: 0.45 });
      const whiteArmMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.25, roughness: 0.45 });
      const blackArmMat = new THREE.MeshStandardMaterial({ color: 0x111827, metalness: 0.55, roughness: 0.38 });
      const copperMotorMat = new THREE.MeshStandardMaterial({ color: 0xea580c, metalness: 0.85, roughness: 0.22 });
      const ledGreen = new THREE.MeshBasicMaterial({ color: 0x3f6b4a });
      const ledBlue = new THREE.MeshBasicMaterial({ color: 0x315c9b });

      // Central top & bottom hex plates + ArduCopter board + GPS 7M dome
      hex.add(new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.62, 0.14, 6), darkMetal));
      const apmBoard = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.08, 0.52), blackArmMat);
      apmBoard.position.y = 0.11;
      hex.add(apmBoard);

      const gpsStem = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 8), alloy);
      gpsStem.position.set(0, 0.15, 0.34);
      hex.add(gpsStem);
      const gpsDome = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.19, 0.08, 20), blackArmMat);
      gpsDome.position.set(0, 0.22, 0.34);
      hex.add(gpsDome);
      const gpsLed = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 8), ledGreen);
      gpsLed.position.set(0, 0.265, 0.34);
      hex.add(gpsLed);

      // Landing skids
      [-0.38, 0.38].forEach((sideX) => {
        const legFront = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.58, 0.05), blackArmMat);
        legFront.position.set(sideX, -0.34, 0.22);
        legFront.rotation.z = sideX > 0 ? -0.22 : 0.22;
        hex.add(legFront);
        const legRear = legFront.clone();
        legRear.position.z = -0.22;
        hex.add(legRear);
        const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.72, 10), blackArmMat);
        skid.rotation.x = Math.PI / 2;
        skid.position.set(sideX * 1.16, -0.6, 0);
        hex.add(skid);
      });

      // Underside SG90 Servo + ESP32-CAM module
      const servo = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.12, 0.22), new THREE.MeshStandardMaterial({ color: 0x2563eb, roughness: 0.4 }));
      servo.position.set(-0.08, -0.22, 0.14);
      hex.add(servo);
      const espCam = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.26, 0.1), blackArmMat);
      espCam.position.set(0.04, -0.26, 0.18);
      hex.add(espCam);
      const camLens = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.06, 16), glowMat);
      camLens.rotation.x = Math.PI / 2;
      camLens.position.set(0.04, -0.26, 0.24);
      hex.add(camLens);

      // 6 ESM550 Color-Coded Arms (2 Front Red, 2 Mid White, 2 Rear Black)
      const armAngles = [
        { angle: Math.PI / 3, mat: redArmMat, led: ledGreen },
        { angle: (2 * Math.PI) / 3, mat: redArmMat, led: ledGreen },
        { angle: 0, mat: whiteArmMat, led: ledBlue },
        { angle: Math.PI, mat: whiteArmMat, led: ledBlue },
        { angle: -Math.PI / 3, mat: blackArmMat, led: ledBlue },
        { angle: (-2 * Math.PI) / 3, mat: blackArmMat, led: ledGreen },
      ];

      const rotors: THREE.Group[] = [];
      armAngles.forEach(({ angle, mat, led }, i) => {
        const armGrp = new THREE.Group();
        armGrp.rotation.y = angle;
        const arm = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.055, 0.08), mat);
        arm.position.set(0.76, 0.01, 0);
        armGrp.add(arm);
        const ledDot = new THREE.Mesh(new THREE.SphereGeometry(0.035, 8, 8), led);
        ledDot.position.set(1.18, -0.03, 0);
        armGrp.add(ledDot);
        const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.13, 0.15, 16), copperMotorMat);
        motor.position.set(1.38, 0.07, 0);
        armGrp.add(motor);
        const guard = new THREE.Mesh(
          new THREE.TorusGeometry(0.32, 0.012, 8, 28),
          new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.45 })
        );
        guard.rotation.x = Math.PI / 2;
        guard.position.set(1.38, 0.12, 0);
        armGrp.add(guard);
        const r = new THREE.Group();
        r.position.set(1.38, 0.17, 0);
        const b = new THREE.Mesh(
          new THREE.BoxGeometry(0.64, 0.01, 0.05),
          new THREE.MeshBasicMaterial({ color: 0x444b46, transparent: true, opacity: 0.8 })
        );
        r.add(b);
        armGrp.add(r);
        rotors.push(r);
        hex.add(armGrp);
        void i;
      });

      updaters.push((t, dt) => {
        hex.position.y = Math.sin(t * 1.7) * 0.1;
        hex.rotation.z = Math.sin(t * 0.9) * 0.04;
        rotors.forEach((r, i) => {
          r.rotation.y += dt * 18 * (i % 2 === 0 ? 1 : -1);
        });
      });
    } else if (kind === "avionics") {
      // Two-board PCB stack: Flight Controller (top) + Universal ESC (bottom)
      const stack = new THREE.Group();
      root.add(stack);

      const escBoard = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.08, 1.9), pcbMat);
      escBoard.position.y = -0.38;
      stack.add(escBoard);

      const fcBoard = new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.07, 1.75), pcbMat);
      fcBoard.position.y = 0.34;
      stack.add(fcBoard);

      // 4 brass/alloy standoffs
      [
        [-0.72, -0.72],
        [0.72, -0.72],
        [-0.72, 0.72],
        [0.72, 0.72],
      ].forEach(([sx, sz]) => {
        const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.72, 12), alloy);
        post.position.set(sx, -0.02, sz);
        stack.add(post);
      });

      // Top MCU + IMU + glowing trace ring
      const mcu = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.07, 0.52), darkMetal);
      mcu.position.y = 0.41;
      stack.add(mcu);
      const imu = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.24), glowMat);
      imu.position.set(-0.46, 0.4, 0.38);
      stack.add(imu);

      const traceRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.56, 0.015, 8, 36),
        new THREE.MeshBasicMaterial({ color: accentColor })
      );
      traceRing.rotation.x = Math.PI / 2;
      traceRing.position.y = 0.385;
      stack.add(traceRing);

      // ESC MOSFET banks + capacitors
      for (let i = -1; i <= 1; i++) {
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.28, 16), alloy);
        cap.position.set(i * 0.45, -0.2, -0.68);
        stack.add(cap);
      }
      for (let i = 0; i < 6; i++) {
        const fet = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.24), glowMat);
        fet.position.set(-0.78 + (i % 3) * 0.78, -0.3, i < 3 ? 0.56 : -0.15);
        stack.add(fet);
      }

      updaters.push((t) => {
        stack.rotation.y = Math.sin(t * 0.4) * 0.25;
      });
    } else if (kind === "monocopter") {
      // Authentic Monocopter All-in-One 2-Sided Cobalt-Blue FC + 20A 6S ESC PCB + Brushless Single Rotor
      const cobaltPcbMat = new THREE.MeshStandardMaterial({
        color: 0x1f3f66,
        metalness: 0.35,
        roughness: 0.42,
      });
      const shieldMat = new THREE.MeshStandardMaterial({
        color: 0xe2e8f0,
        metalness: 0.72,
        roughness: 0.25,
      });
      const goldPadMat = new THREE.MeshStandardMaterial({
        color: 0xd4a024,
        metalness: 0.85,
        roughness: 0.22,
      });
      const mosfetMat = new THREE.MeshStandardMaterial({
        color: 0x26292e,
        metalness: 0.3,
        roughness: 0.5,
      });

      const craft = new THREE.Group();
      root.add(craft);

      // Stand pedestal
      const stand = new THREE.Mesh(new THREE.CylinderGeometry(0.75, 0.9, 0.12, 24), darkMetal);
      stand.position.y = -1.2;
      root.add(stand);

      // Main 2-sided rounded-square PCB slab (top & bottom components)
      const pcbGroup = new THREE.Group();
      pcbGroup.position.y = -0.35;
      craft.add(pcbGroup);

      const board = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.08, 1.72), cobaltPcbMat);
      pcbGroup.add(board);

      // TOP SIDE: 2.4GHz RF shield (U4), meander antenna strip, USB-C connector, 3× VSON8 (Q2/Q5/Q6), L2 inductor
      const rfModule = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.09, 0.76), shieldMat);
      rfModule.position.set(0.28, 0.08, -0.35);
      pcbGroup.add(rfModule);
      const antBoard = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.03, 0.74), darkMetal);
      antBoard.position.set(0.74, 0.055, -0.35);
      pcbGroup.add(antBoard);
      const usbc = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.32), alloy);
      usbc.position.set(-0.62, 0.1, -0.58);
      pcbGroup.add(usbc);
      const inductor = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.12, 0.24), darkMetal);
      inductor.position.set(0.26, 0.09, 0.56);
      pcbGroup.add(inductor);

      // 3 Top VSON8 MOSFETs + Gold Phase Pads + 3 Mirrored Bottom VSON8 MOSFETs
      [-0.56, -0.22, 0.12].forEach((mx) => {
        const fetTop = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.3), mosfetMat);
        fetTop.position.set(mx, 0.07, 0.56);
        pcbGroup.add(fetTop);
        const padTop = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.02, 0.12), goldPadMat);
        padTop.position.set(mx, 0.05, 0.76);
        pcbGroup.add(padTop);

        const fetBot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.06, 0.3), mosfetMat);
        fetBot.position.set(mx + 0.3, -0.07, 0.56);
        pcbGroup.add(fetBot);
      });

      // BOTTOM SIDE: QFN 3-phase smart gate driver (U6) + ICM-42688-P IMU
      const gateDrv = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.06, 0.38), mosfetMat);
      gateDrv.position.set(0.45, -0.07, 0.05);
      pcbGroup.add(gateDrv);
      const imuIc = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.05, 0.16), mosfetMat);
      imuIc.position.set(-0.22, -0.065, -0.15);
      pcbGroup.add(imuIc);

      // Glowing 6S phase ring & brushless motor column mounted above the PCB
      const escHalo = new THREE.Mesh(
        new THREE.TorusGeometry(0.95, 0.014, 8, 48),
        new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.45 })
      );
      escHalo.rotation.x = Math.PI / 2;
      pcbGroup.add(escHalo);

      const motorMast = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.72, 16), alloy);
      motorMast.position.y = 0.08;
      craft.add(motorMast);
      const bldcBell = new THREE.Mesh(
        new THREE.CylinderGeometry(0.18, 0.18, 0.24, 18),
        new THREE.MeshStandardMaterial({ color: 0xea580c, metalness: 0.85, roughness: 0.22 })
      );
      bldcBell.position.y = 0.52;
      craft.add(bldcBell);

      const singleRotor = new THREE.Group();
      singleRotor.position.y = 0.68;
      const blade = new THREE.Mesh(new THREE.BoxGeometry(2.35, 0.024, 0.22), alloy);
      blade.position.x = 0.56;
      blade.rotation.x = 0.18;
      singleRotor.add(blade);
      const counterweight = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 12), glowMat);
      counterweight.position.x = -0.58;
      singleRotor.add(counterweight);
      craft.add(singleRotor);

      updaters.push((t, dt) => {
        singleRotor.rotation.y += dt * (reduced ? 3 : 16);
        craft.position.y = Math.sin(t * 1.9) * 0.08;
      });
    } else if (kind === "ros2") {
      // 4-DOF Articulated Manipulator Arm + TF Axes
      const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.68, 0.82, 0.28, 24), darkMetal);
      ped.position.y = -1.15;
      root.add(ped);

      const baseYaw = new THREE.Group();
      baseYaw.position.y = -0.95;
      root.add(baseYaw);
      baseYaw.add(new THREE.Mesh(new THREE.CylinderGeometry(0.36, 0.42, 0.34, 20), alloy));

      const shoulder = new THREE.Group();
      shoulder.position.y = 0.22;
      baseYaw.add(shoulder);
      shoulder.add(new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 16), glowMat));
      const link1 = new THREE.Mesh(new THREE.BoxGeometry(0.2, 1.15, 0.2), darkMetal);
      link1.position.y = 0.6;
      shoulder.add(link1);

      const elbow = new THREE.Group();
      elbow.position.y = 1.2;
      shoulder.add(elbow);
      elbow.add(new THREE.Mesh(new THREE.SphereGeometry(0.18, 16, 16), glowMat));
      const link2 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.0, 0.16), alloy);
      link2.position.y = 0.52;
      elbow.add(link2);

      const wrist = new THREE.Group();
      wrist.position.y = 1.05;
      elbow.add(wrist);
      wrist.add(new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.1, 0.16), glowMat));
      const clawL = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.26, 0.08), alloy);
      clawL.position.set(-0.1, 0.16, 0);
      wrist.add(clawL);
      const clawR = clawL.clone();
      clawR.position.x = 0.1;
      wrist.add(clawR);

      // TF Coordinate Triad on Wrist
      wrist.add(new THREE.AxesHelper(0.55));

      updaters.push((t) => {
        baseYaw.rotation.y = Math.sin(t * 0.7) * 0.9;
        shoulder.rotation.z = Math.sin(t * 0.9) * 0.35 + 0.25;
        elbow.rotation.z = Math.cos(t * 1.1) * 0.45 - 0.75;
        wrist.rotation.y = t * 0.8;
      });
    } else if (kind === "masr") {
      // Aakruti 2026 Minimally Actuated Series Robot: 2 base actuators + coupled mechanical linkage driving 3+ joints
      const basePlate = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.95, 0.16, 24), darkMetal);
      basePlate.position.y = -1.2;
      root.add(basePlate);

      const m1 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.34, 16), glowMat);
      m1.rotation.z = Math.PI / 2;
      m1.position.set(-0.36, -0.95, 0);
      root.add(m1);
      const m2 = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.2, 0.34, 16), glowMat);
      m2.rotation.z = Math.PI / 2;
      m2.position.set(0.36, -0.95, 0);
      root.add(m2);

      const yaw = new THREE.Group();
      yaw.position.y = -0.95;
      root.add(yaw);

      const j1 = new THREE.Group();
      yaw.add(j1);
      const link1 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.95, 0.22), alloy);
      link1.position.y = 0.48;
      j1.add(link1);

      const pushRod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 0.96, 10), glowMat);
      pushRod.position.set(0.15, 0.48, 0);
      j1.add(pushRod);

      const j2 = new THREE.Group();
      j2.position.y = 0.95;
      j1.add(j2);
      j2.add(new THREE.Mesh(new THREE.SphereGeometry(0.14, 14, 14), glowMat));
      const link2 = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.82, 0.16), darkMetal);
      link2.position.y = 0.42;
      j2.add(link2);

      const j3 = new THREE.Group();
      j3.position.y = 0.82;
      j2.add(j3);
      j3.add(new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), glowMat));
      const link3 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.56, 0.12), alloy);
      link3.position.y = 0.28;
      j3.add(link3);

      updaters.push((t) => {
        // Coordinated coupled multi-joint motion driven from two inputs
        const q1 = Math.sin(t * 1.1) * 0.45;
        const q2 = Math.cos(t * 1.1) * 0.55;
        yaw.rotation.y = q1 * 1.2;
        j1.rotation.z = q2 * 0.45 + 0.15;
        j2.rotation.z = -q2 * 0.85 - 0.35;
        j3.rotation.z = q2 * 0.65 - 0.2;
      });
    } else if (kind === "janatics") {
      // JASC JANATICS Automated Bearing Assembly Cell: aluminum gantry + pneumatic press + bearing ring + PLC indicators
      const table = new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.14, 1.9), darkMetal);
      table.position.y = -1.1;
      root.add(table);

      // Gantry pillars & crossbar
      [-1.0, 1.0].forEach((px) => {
        const post = new THREE.Mesh(new THREE.BoxGeometry(0.12, 1.95, 0.12), alloy);
        post.position.set(px, -0.1, -0.2);
        root.add(post);
      });
      const beam = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.14, 0.18), alloy);
      beam.position.set(0, 0.9, -0.2);
      root.add(beam);

      // Pneumatic Cylinder Barrel
      const cylBarrel = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 0.72, 18), darkMetal);
      cylBarrel.position.set(0, 0.7, 0);
      root.add(cylBarrel);

      // Animated Piston + Bearing Ring
      const pressHead = new THREE.Group();
      root.add(pressHead);
      const pistonRod = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.75, 14), alloy);
      pistonRod.position.y = 0.22;
      pressHead.add(pistonRod);
      const pusher = new THREE.Mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.09, 20), glowMat);
      pusher.position.y = -0.18;
      pressHead.add(pusher);

      // Workpiece Housing Fixture on Table
      const housing = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.5, 0.28, 24), alloy);
      housing.position.set(0, -0.9, 0);
      root.add(housing);
      const bearing = new THREE.Mesh(new THREE.TorusGeometry(0.24, 0.07, 12, 28), glowMat);
      bearing.rotation.x = Math.PI / 2;
      bearing.position.set(0, -0.72, 0);
      root.add(bearing);

      // Side PLC Control Box with status LEDs
      const plcBox = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.65, 0.8), darkMetal);
      plcBox.position.set(1.02, -0.7, 0.42);
      root.add(plcBox);
      const plcLed = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.25, 0.35), glowMat);
      plcLed.position.set(0.8, -0.62, 0.42);
      root.add(plcLed);

      updaters.push((t) => {
        const cycle = (Math.sin(t * 1.8) + 1) * 0.5;
        pressHead.position.y = 0.22 - cycle * 0.45;
      });
    } else {
      // UNO-Q Server: central authoritative core + orbiting LAN clients + mDNS discovery ring
      const srvGroup = new THREE.Group();
      root.add(srvGroup);
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 1.35, 8), darkMetal);
      srvGroup.add(core);
      for (let i = 0; i < 4; i++) {
        const bar = new THREE.Mesh(new THREE.TorusGeometry(0.6, 0.025, 8, 32), glowMat);
        bar.rotation.x = Math.PI / 2;
        bar.position.y = -0.45 + i * 0.3;
        srvGroup.add(bar);
      }

      const mdnsRing = new THREE.Mesh(
        new THREE.RingGeometry(0.95, 1.02, 48),
        new THREE.MeshBasicMaterial({ color: accentColor, transparent: true, opacity: 0.6, side: THREE.DoubleSide })
      );
      mdnsRing.rotation.x = -Math.PI / 2;
      mdnsRing.position.y = -0.7;
      root.add(mdnsRing);

      const clients: { mesh: THREE.Mesh; line: THREE.Line; angle: number }[] = [];
      for (let i = 0; i < 5; i++) {
        const a = (i / 5) * Math.PI * 2;
        const c = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.22, 0.22), alloy);
        root.add(c);
        const lGeo = new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0, 0, 0),
        ]);
        const line = new THREE.Line(
          lGeo,
          new THREE.LineBasicMaterial({ color: accentColor, transparent: true, opacity: 0.5 })
        );
        root.add(line);
        clients.push({ mesh: c, line, angle: a });
      }

      updaters.push((t) => {
        const pulse = (t * 0.6) % 1;
        mdnsRing.scale.setScalar(1 + pulse * 1.9);
        (mdnsRing.material as THREE.MeshBasicMaterial).opacity = (1 - pulse) * 0.65;
        clients.forEach((c, idx) => {
          const a = c.angle + t * 0.35;
          const x = Math.cos(a) * 1.95;
          const z = Math.sin(a) * 1.95;
          const y = Math.sin(t * 1.6 + idx) * 0.24;
          c.mesh.position.set(x, y, z);
          c.mesh.lookAt(0, 0, 0);
          const attr = c.line.geometry.getAttribute("position") as THREE.BufferAttribute;
          attr.setXYZ(0, 0, 0, 0);
          attr.setXYZ(1, x, y, z);
          attr.needsUpdate = true;
        });
      });
    }

    const ro = new ResizeObserver(() => {
      const nw = Math.max(container.clientWidth, 1);
      const nh = Math.max(container.clientHeight, 1);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    });
    ro.observe(container);

    let raf = 0;
    let last = performance.now();
    let t = 0;

    const animate = (now: number) => {
      raf = requestAnimationFrame(animate);
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      t += dt * (reduced ? 0.15 : 1);

      if (autoRotateRef.current && !reduced) {
        root.rotation.y += dt * 0.25;
      }

      updaters.forEach((fn) => fn(t, dt));
      controls.update();
      renderer.render(scene, camera);
    };
    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.dispose();
      glowTex?.dispose();
      disposeObject3D(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [kind, accent, webglOk]);

  if (!webglOk) {
    return (
      <div className="flex h-64 items-center justify-center border border-[#d8dad4] bg-[#fafaf7] p-6 text-center text-sm text-[#58605c]">
        3D Blueprint requires WebGL — switch to the 2D schematic view.
      </div>
    );
  }

  return (
    <div className="overflow-hidden border border-[#d8dad4] bg-[#f0efe9]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#d8dad4] bg-[#fafaf7] px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#58605c]">
          <span className="h-1.5 w-1.5 rounded-full" style={{ background: accent }} />
          <span>3D STUDIO CAD · {title.toUpperCase()}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setWireframe((v) => !v)}
            className={`inline-flex items-center gap-1 border px-2 py-1 font-mono text-[10px] transition ${
              wireframe
                ? "border-[#315c9b]/60 bg-[#315c9b]/15 text-[#315c9b]"
                : "border-[#d8dad4] bg-[#f0efe9] text-[#58605c] hover:text-[#202522]"
            }`}
          >
            <Box size={11} /> Mesh
          </button>
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            aria-label={autoRotate ? "Pause 3D rotation" : "Resume 3D rotation"}
            className="grid h-7 w-7 place-items-center border border-[#d8dad4] bg-[#f0efe9] text-[#58605c] transition hover:border-[#315c9b]/50 hover:text-[#202522]"
          >
            {autoRotate ? <Pause size={12} /> : <Play size={12} />}
          </button>
          <button
            type="button"
            onClick={resetCamera}
            aria-label="Reset 3D camera"
            className="grid h-7 w-7 place-items-center border border-[#d8dad4] bg-[#f0efe9] text-[#58605c] transition hover:border-[#315c9b]/50 hover:text-[#202522]"
          >
            <RotateCcw size={12} />
          </button>
        </div>
      </div>

      <div
        ref={containerRef}
        className={compact ? "h-[300px] w-full sm:h-[340px]" : "h-[340px] w-full sm:h-[400px]"}
        aria-label={`Interactive 3D blueprint for ${title}`}
      />

      <div className="flex items-center justify-between border-t border-[#d8dad4] bg-[#f5f3ee] px-4 py-2 font-mono text-[10px] uppercase tracking-wider text-[#646b67]">
        <span>Drag to orbit 360° · Illustrative system model</span>
        <span style={{ color: accent }}>WebGL Live</span>
      </div>
    </div>
  );
}
