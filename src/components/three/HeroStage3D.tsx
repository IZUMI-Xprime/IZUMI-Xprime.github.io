"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { ArrowUpRight, Pause, Play, RotateCcw, ZoomIn, ZoomOut, Compass } from "lucide-react";
import { projects } from "@/data/projects";
import {
  useWebGLSupport,
  prefersReducedMotion,
  createDarkRenderer,
  disposeObject3D,
  createGlowSpriteTexture,
  damp,
} from "./threeUtils";

type CameraPresetKey = "overview" | "core" | "orbit" | "radar";

const CAMERA_PRESETS: Record<
  CameraPresetKey,
  { label: string; pos: [number, number, number]; target: [number, number, number] }
> = {
  overview: { label: "Overview", pos: [0, 2.7, 7.6], target: [0, 0, 0] },
  core: { label: "Avionics Core", pos: [2.1, 1.35, 3.2], target: [0, 0.1, 0] },
  orbit: { label: "System Orbit", pos: [-5.8, 3.1, 5.2], target: [0, 0, 0] },
  radar: { label: "Top Radar", pos: [0.01, 8.2, 1.2], target: [0, 0, 0] },
};

interface ProjectedLabel {
  slug: string;
  title: string;
  index: string;
  accent: string;
  x: number;
  y: number;
  visible: boolean;
}

export function HeroStage3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglOk = useWebGLSupport();
  const [autoRotate, setAutoRotate] = useState(true);
  const [selectedSlug, setSelectedSlug] = useState<string>(projects[0].slug);
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const [preset, setPreset] = useState<CameraPresetKey>("overview");
  const [labels, setLabels] = useState<ProjectedLabel[]>([]);

  const autoRotateRef = useRef(autoRotate);
  const selectedSlugRef = useRef(selectedSlug);
  const hoveredSlugRef = useRef(hoveredSlug);
  const flyTargetRef = useRef<{
    pos: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
  }>({
    pos: new THREE.Vector3(...CAMERA_PRESETS.overview.pos),
    target: new THREE.Vector3(...CAMERA_PRESETS.overview.target),
    active: false,
  });
  const zoomDeltaRef = useRef(0);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    selectedSlugRef.current = selectedSlug;
  }, [selectedSlug]);

  useEffect(() => {
    hoveredSlugRef.current = hoveredSlug;
  }, [hoveredSlug]);

  const applyPreset = (key: CameraPresetKey) => {
    setPreset(key);
    const p = CAMERA_PRESETS[key];
    flyTargetRef.current = {
      pos: new THREE.Vector3(...p.pos),
      target: new THREE.Vector3(...p.target),
      active: true,
    };
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !webglOk) return;

    const reduced = prefersReducedMotion();

    const renderer = createDarkRenderer(container);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf0efe9, 0.045);

    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(42, w / h, 0.1, 80);
    camera.position.set(...CAMERA_PRESETS.overview.pos);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false; // Never trap page scroll
    controls.minDistance = 2.6;
    controls.maxDistance = 12;
    controls.maxPolarAngle = Math.PI * 0.78;
    controls.minPolarAngle = 0.18;

    const cancelFly = () => {
      flyTargetRef.current.active = false;
    };
    controls.addEventListener("start", cancelFly);

    // Lighting — dark obsidian studio with cyan & electric-blue rim lights
    const ambient = new THREE.AmbientLight(0x9aa8b8, 0.55);
    scene.add(ambient);

    const keyLight = new THREE.PointLight(0x315c9b, 22, 24, 1.5);
    keyLight.position.set(3.5, 4.2, 4.5);
    scene.add(keyLight);

    const rimLight = new THREE.PointLight(0x315c9b, 18, 22, 1.5);
    rimLight.position.set(-4.8, -2.2, -3.5);
    scene.add(rimLight);

    const topSpot = new THREE.DirectionalLight(0xfdfcf7, 1.4);
    topSpot.position.set(0, 8, 2);
    scene.add(topSpot);

    // ── Floor Coordinate Grid & Radar Rings ──
    const floorGroup = new THREE.Group();
    floorGroup.position.y = -2.15;
    scene.add(floorGroup);

    const grid = new THREE.GridHelper(18, 24, 0xd8dad4, 0xe5e2da);
    const gridMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gridMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.38;
    });
    floorGroup.add(grid);

    [1.8, 3.3, 4.9].forEach((r, idx) => {
      const ringGeo = new THREE.RingGeometry(r - 0.014, r, 96);
      ringGeo.rotateX(-Math.PI / 2);
      const ringMat = new THREE.MeshBasicMaterial({
        color: idx === 1 ? 0x315c9b : 0xd8dad4,
        transparent: true,
        opacity: idx === 1 ? 0.32 : 0.25,
        side: THREE.DoubleSide,
      });
      floorGroup.add(new THREE.Mesh(ringGeo, ringMat));
    });

    // ── Central Kinetic Assembly (Hexacopter / Avionics Gyro Core) ──
    const coreGroup = new THREE.Group();
    scene.add(coreGroup);

    const carbonMat = new THREE.MeshStandardMaterial({
      color: 0xf5f3ee,
      metalness: 0.72,
      roughness: 0.28,
    });
    const alloyMat = new THREE.MeshStandardMaterial({
      color: 0xd8dad4,
      metalness: 0.85,
      roughness: 0.22,
    });
    const cyanGlowMat = new THREE.MeshStandardMaterial({
      color: 0x315c9b,
      emissive: 0x315c9b,
      emissiveIntensity: 1.6,
      metalness: 0.2,
      roughness: 0.2,
    });
    const blueGlowMat = new THREE.MeshStandardMaterial({
      color: 0x315c9b,
      emissive: 0x315c9b,
      emissiveIntensity: 1.25,
      metalness: 0.25,
      roughness: 0.25,
    });

    // Central PCB / Avionics Chassis
    const chassis = new THREE.Mesh(new THREE.CylinderGeometry(0.66, 0.74, 0.22, 6), carbonMat);
    coreGroup.add(chassis);

    const upperDeck = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.56, 0.12, 6), alloyMat);
    upperDeck.position.y = 0.17;
    coreGroup.add(upperDeck);

    // Optical Sensor Dome / Neural Core
    const opticLens = new THREE.Mesh(new THREE.IcosahedronGeometry(0.28, 1), cyanGlowMat);
    opticLens.position.y = 0.36;
    coreGroup.add(opticLens);

    const lensCage = new THREE.Mesh(
      new THREE.IcosahedronGeometry(0.41, 1),
      new THREE.MeshBasicMaterial({ color: 0x315c9b, wireframe: true, transparent: true, opacity: 0.45 })
    );
    lensCage.position.y = 0.36;
    coreGroup.add(lensCage);

    // Downward Optical Camera Payload (ESP32-CAM / Schlieren Sensor)
    const camPod = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.14, 0.2, 12), alloyMat);
    camPod.position.y = -0.2;
    coreGroup.add(camPod);
    const camEye = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), blueGlowMat);
    camEye.position.y = -0.3;
    coreGroup.add(camEye);

    // 6 ESM550 Color-Coded Hexacopter Arms (2 Front Red, 2 Mid White, 2 Rear Carbon) + Copper BLDC Motors
    const redArmMat = new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.35, roughness: 0.45 });
    const whiteArmMat = new THREE.MeshStandardMaterial({ color: 0xe2e8f0, metalness: 0.25, roughness: 0.45 });
    const copperMotorMat = new THREE.MeshStandardMaterial({ color: 0xea580c, metalness: 0.85, roughness: 0.22 });
    const armSpecs = [
      { angle: Math.PI / 3, mat: redArmMat },
      { angle: (2 * Math.PI) / 3, mat: redArmMat },
      { angle: 0, mat: whiteArmMat },
      { angle: Math.PI, mat: whiteArmMat },
      { angle: -Math.PI / 3, mat: carbonMat },
      { angle: (-2 * Math.PI) / 3, mat: carbonMat },
    ];
    const rotors: THREE.Group[] = [];
    armSpecs.forEach(({ angle, mat }, i) => {
      const armGroup = new THREE.Group();
      armGroup.rotation.y = angle;

      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.06, 0.08), mat);
      arm.position.set(0.86, 0.02, 0);
      armGroup.add(arm);

      const trace = new THREE.Mesh(new THREE.BoxGeometry(1.1, 0.015, 0.02), cyanGlowMat);
      trace.position.set(0.84, 0.056, 0);
      armGroup.add(trace);

      const motorPod = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.16, 0.15, 16), copperMotorMat);
      motorPod.position.set(1.56, 0.07, 0);
      armGroup.add(motorPod);

      const guardRing = new THREE.Mesh(
        new THREE.TorusGeometry(0.36, 0.016, 10, 36),
        i % 2 === 0 ? cyanGlowMat : blueGlowMat
      );
      guardRing.rotation.x = Math.PI / 2;
      guardRing.position.set(1.56, 0.12, 0);
      armGroup.add(guardRing);

      const rotorGroup = new THREE.Group();
      rotorGroup.position.set(1.56, 0.16, 0);
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.64, 0.012, 0.05),
        new THREE.MeshBasicMaterial({ color: 0x315c9b, transparent: true, opacity: 0.68 })
      );
      rotorGroup.add(blade);
      const blade2 = blade.clone();
      blade2.rotation.y = Math.PI / 2;
      rotorGroup.add(blade2);
      armGroup.add(rotorGroup);
      rotors.push(rotorGroup);

      coreGroup.add(armGroup);
    });

    // 3 Counter-Rotating Gimbal Rings (Perception · Control · Hardware)
    const gimbalRings: THREE.Mesh[] = [];
    const gimbalConfigs = [
      { radius: 2.15, tube: 0.016, color: 0x315c9b, tiltX: 0.45, tiltZ: 0.25 },
      { radius: 2.48, tube: 0.012, color: 0x315c9b, tiltX: -0.55, tiltZ: 0.65 },
      { radius: 2.8, tube: 0.01, color: 0x6b4e72, tiltX: 0.85, tiltZ: -0.4 },
    ];
    gimbalConfigs.forEach((cfg) => {
      const ring = new THREE.Mesh(
        new THREE.TorusGeometry(cfg.radius, cfg.tube, 12, 96),
        new THREE.MeshBasicMaterial({ color: cfg.color, transparent: true, opacity: 0.42 })
      );
      ring.rotation.set(cfg.tiltX, 0, cfg.tiltZ);
      scene.add(ring);
      gimbalRings.push(ring);
    });

    // ── Volumetric Schlieren / LiDAR Particle Vortex ──
    const particleCount = 520;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    const baseData: { r: number; angle: number; y: number; speed: number }[] = [];
    const cCyan = new THREE.Color(0x315c9b);
    const cBlue = new THREE.Color(0x315c9b);
    const cViolet = new THREE.Color(0x6b4e72);

    for (let i = 0; i < particleCount; i++) {
      const r = 1.6 + Math.random() * 3.4;
      const angle = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 2.6;
      const speed = (0.12 + Math.random() * 0.22) * (i % 2 === 0 ? 1 : -1);
      baseData.push({ r, angle, y, speed });

      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = Math.sin(angle) * r;

      const mix = i % 3 === 0 ? cCyan : i % 3 === 1 ? cBlue : cViolet;
      colors[i * 3] = mix.r;
      colors[i * 3 + 1] = mix.g;
      colors[i * 3 + 2] = mix.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    const glowTex = createGlowSpriteTexture("#315c9b");
    const particleMat = new THREE.PointsMaterial({
      size: 0.14,
      map: glowTex ?? undefined,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particleField = new THREE.Points(particleGeo, particleMat);
    scene.add(particleField);

    // ── 7 Interactive Orbiting Project Satellites ──
    interface SatItem {
      slug: string;
      title: string;
      index: string;
      accent: string;
      radius: number;
      baseAngle: number;
      inclination: number;
      speed: number;
      group: THREE.Group;
      hitMesh: THREE.Mesh;
      halo: THREE.Mesh;
      tether: THREE.Line;
    }

    const satellites: SatItem[] = [];
    const hitMeshes: THREE.Object3D[] = [];

    projects.forEach((p, idx) => {
      const radius = 3.15 + (idx % 3) * 0.42;
      const baseAngle = (idx / projects.length) * Math.PI * 2;
      const inclination = ((idx % 2 === 0 ? 1 : -1) * (0.18 + (idx % 3) * 0.14));
      const color = new THREE.Color(p.accent);

      // Subtle orbital track ellipse
      const trackPts: THREE.Vector3[] = [];
      for (let s = 0; s <= 72; s++) {
        const th = (s / 72) * Math.PI * 2;
        trackPts.push(
          new THREE.Vector3(
            Math.cos(th) * radius,
            Math.sin(th) * Math.sin(inclination) * radius * 0.55,
            Math.sin(th) * radius
          )
        );
      }
      const trackGeo = new THREE.BufferGeometry().setFromPoints(trackPts);
      const trackLine = new THREE.LineLoop(
        trackGeo,
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.14 })
      );
      scene.add(trackLine);

      const satGroup = new THREE.Group();
      scene.add(satGroup);

      const satCore = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.16, 0),
        new THREE.MeshStandardMaterial({
          color,
          emissive: color,
          emissiveIntensity: 1.4,
          metalness: 0.3,
          roughness: 0.2,
        })
      );
      satGroup.add(satCore);

      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(0.28, 0.015, 8, 32),
        new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.65 })
      );
      halo.rotation.x = Math.PI / 2;
      satGroup.add(halo);

      // Invisible generous raycast sphere for effortless clicking
      const hitMesh = new THREE.Mesh(
        new THREE.SphereGeometry(0.42, 12, 12),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hitMesh.userData = { slug: p.slug };
      satGroup.add(hitMesh);
      hitMeshes.push(hitMesh);

      const tetherGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0, 0, 0),
      ]);
      const tether = new THREE.Line(
        tetherGeo,
        new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.25 })
      );
      scene.add(tether);

      satellites.push({
        slug: p.slug,
        title: p.title,
        index: p.index,
        accent: p.accent,
        radius,
        baseAngle,
        inclination,
        speed: 0.11 + (idx % 3) * 0.025,
        group: satGroup,
        hitMesh,
        halo,
        tether,
      });
    });

    // Pointer raycasting for click & hover
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPt = { x: 0, y: 0 };

    const updatePointer = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onPointerDown = (ev: PointerEvent) => {
      downPt = { x: ev.clientX, y: ev.clientY };
    };

    const onPointerMove = (ev: PointerEvent) => {
      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      const hitSlug = hits[0]?.object?.userData?.slug ?? null;
      if (hitSlug !== hoveredSlugRef.current) {
        setHoveredSlug(hitSlug);
        renderer.domElement.style.cursor = hitSlug ? "pointer" : "grab";
      }
    };

    const onPointerUp = (ev: PointerEvent) => {
      const dist = Math.hypot(ev.clientX - downPt.x, ev.clientY - downPt.y);
      if (dist > 6) return;
      updatePointer(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitMeshes, false);
      const hitSlug = hits[0]?.object?.userData?.slug;
      if (hitSlug) {
        setSelectedSlug(hitSlug);
      }
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointermove", onPointerMove);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    const ro = new ResizeObserver(() => {
      const nw = Math.max(container.clientWidth, 1);
      const nh = Math.max(container.clientHeight, 1);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
    });
    ro.observe(container);

    let raf = 0;
    let lastTime = performance.now();
    let simTime = 0;
    let labelFrame = 0;
    const projVec = new THREE.Vector3();

    const animate = (now: number) => {
      raf = requestAnimationFrame(animate);
      const dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;

      const motionScale = reduced ? 0.15 : autoRotateRef.current ? 1 : 0.25;
      simTime += dt * motionScale;

      // Apply +/- zoom button deltas smoothly
      if (Math.abs(zoomDeltaRef.current) > 0.001) {
        const dir = camera.position.clone().sub(controls.target).normalize();
        const curDist = camera.position.distanceTo(controls.target);
        const nextDist = THREE.MathUtils.clamp(curDist + zoomDeltaRef.current, 2.8, 11.5);
        camera.position.copy(controls.target).addScaledVector(dir, nextDist);
        zoomDeltaRef.current = 0;
      }

      // Smooth camera preset fly-to
      if (flyTargetRef.current.active) {
        camera.position.x = damp(camera.position.x, flyTargetRef.current.pos.x, 5.5, dt);
        camera.position.y = damp(camera.position.y, flyTargetRef.current.pos.y, 5.5, dt);
        camera.position.z = damp(camera.position.z, flyTargetRef.current.pos.z, 5.5, dt);
        controls.target.x = damp(controls.target.x, flyTargetRef.current.target.x, 5.5, dt);
        controls.target.y = damp(controls.target.y, flyTargetRef.current.target.y, 5.5, dt);
        controls.target.z = damp(controls.target.z, flyTargetRef.current.target.z, 5.5, dt);
        if (camera.position.distanceTo(flyTargetRef.current.pos) < 0.03) {
          flyTargetRef.current.active = false;
        }
      }

      // Central drone core hover & rotor spin
      coreGroup.position.y = Math.sin(simTime * 1.4) * 0.08;
      coreGroup.rotation.y = simTime * 0.18;
      opticLens.rotation.y = -simTime * 0.6;
      lensCage.rotation.x = simTime * 0.35;
      lensCage.rotation.y = simTime * 0.45;
      rotors.forEach((r, idx) => {
        r.rotation.y += dt * (reduced ? 2 : 16) * (idx % 2 === 0 ? 1 : -1);
      });

      // Gimbal rotations
      gimbalRings[0].rotation.y = simTime * 0.22;
      gimbalRings[1].rotation.x = -0.55 + Math.sin(simTime * 0.3) * 0.15;
      gimbalRings[1].rotation.y = -simTime * 0.18;
      gimbalRings[2].rotation.z = -0.4 + Math.cos(simTime * 0.25) * 0.12;
      gimbalRings[2].rotation.y = simTime * 0.12;

      // Update Schlieren / LiDAR particle positions
      const posAttr = particleGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        const bd = baseData[i];
        const a = bd.angle + simTime * bd.speed;
        posAttr.setXYZ(
          i,
          Math.cos(a) * bd.r,
          bd.y + Math.sin(simTime * 1.2 + bd.r) * 0.12,
          Math.sin(a) * bd.r
        );
      }
      posAttr.needsUpdate = true;

      // Update orbiting satellites + tethers
      const cw = Math.max(container.clientWidth, 1);
      const ch = Math.max(container.clientHeight, 1);
      const nextLabels: ProjectedLabel[] = [];

      satellites.forEach((sat) => {
        const theta = sat.baseAngle + simTime * sat.speed;
        const x = Math.cos(theta) * sat.radius;
        const y = Math.sin(theta) * Math.sin(sat.inclination) * sat.radius * 0.55;
        const z = Math.sin(theta) * sat.radius;

        sat.group.position.set(x, y, z);
        sat.group.rotation.y += dt * 0.9;
        sat.halo.rotation.z += dt * 1.1;

        const isActive = sat.slug === selectedSlugRef.current || sat.slug === hoveredSlugRef.current;
        const targetScale = isActive ? 1.45 : 1.0;
        sat.group.scale.setScalar(damp(sat.group.scale.x, targetScale, 8, dt));

        const tetherMat = sat.tether.material as THREE.LineBasicMaterial;
        tetherMat.opacity = damp(tetherMat.opacity, isActive ? 0.85 : 0.16, 8, dt);

        const tPos = sat.tether.geometry.getAttribute("position") as THREE.BufferAttribute;
        tPos.setXYZ(0, 0, coreGroup.position.y, 0);
        tPos.setXYZ(1, x, y, z);
        tPos.needsUpdate = true;

        projVec.set(x, y + 0.36, z).project(camera);
        const sx = (projVec.x * 0.5 + 0.5) * cw;
        const sy = (-projVec.y * 0.5 + 0.5) * ch;
        nextLabels.push({
          slug: sat.slug,
          title: sat.title,
          index: sat.index,
          accent: sat.accent,
          x: sx,
          y: sy,
          visible: projVec.z < 1 && sx > 28 && sx < cw - 28 && sy > 24 && sy < ch - 76,
        });
      });

      // Throttle React label state updates to ~20Hz for smooth zero-jank rendering
      labelFrame += 1;
      if (labelFrame % 3 === 0) {
        setLabels(nextLabels);
      }

      controls.update();
      renderer.render(scene, camera);
    };

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.removeEventListener("start", cancelFly);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointermove", onPointerMove);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      controls.dispose();
      glowTex?.dispose();
      disposeObject3D(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglOk]);

  const selectedProject = projects.find((p) => p.slug === selectedSlug) ?? projects[0];

  if (!webglOk) {
    return (
      <div className="flex h-[460px] flex-col items-center justify-center rounded-[2px] border border-[#d8dad4] bg-[#070b12] p-8 text-center">
        <Compass size={28} className="text-[#315c9b]" />
        <p className="mt-3 font-mono text-xs tracking-widest text-[#315c9b]">3D TELEMETRY STAGE</p>
        <p className="mt-2 max-w-sm text-sm text-[#58605c]">
          WebGL is unavailable in this browser context. Explore all {projects.length} engineering systems and case
          studies below.
        </p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] shadow-[0_30px_90px_-30px_rgba(49,92,155,0.22)]">
      {/* Top Telemetry Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#172030] bg-[#f0efe9]/90 px-4 py-2.5 backdrop-blur">
        <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-[#58605c]">
          <span className="anim-pulse-dot h-2 w-2 rounded-full bg-[#315c9b]" aria-hidden="true" />
          <span>3D AUTONOMY STAGE · DRAG TO ORBIT</span>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => applyPreset(key)}
              className={`rounded-[2px] px-2.5 py-1 font-mono text-[10px] tracking-wider transition ${
                preset === key
                  ? "border border-[#315c9b]/50 bg-[#315c9b]/15 text-[#315c9b]"
                  : "border border-[#d8dad4] bg-[#0b101b] text-[#58605c] hover:text-[#202522]"
              }`}
            >
              {CAMERA_PRESETS[key].label}
            </button>
          ))}
        </div>
      </div>

      {/* 3D Canvas Viewport */}
      <div className="relative h-[420px] w-full sm:h-[470px] lg:h-[520px]">
        <div ref={containerRef} className="h-full w-full" aria-label="Interactive 3D robotics and systems orbit" />

        {/* Projected 3D Node Pins */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {labels.map((lbl) =>
            lbl.visible ? (
              <button
                key={lbl.slug}
                type="button"
                onClick={() => setSelectedSlug(lbl.slug)}
                style={{
                  transform: `translate(${lbl.x}px, ${lbl.y}px) translate(-50%, -100%)`,
                  borderColor:
                    lbl.slug === selectedSlug ? lbl.accent : "rgba(148, 163, 184, 0.2)",
                }}
                className={`pointer-events-auto absolute left-0 top-0 flex items-center gap-1.5 rounded-full border bg-[#f0efe9]/85 px-2.5 py-1 font-mono text-[10px] backdrop-blur-md transition-colors ${
                  lbl.slug === selectedSlug
                    ? "text-[#202522] shadow-[0_0_20px_rgba(49,92,155,0.28)]"
                    : "text-[#58605c] hover:text-[#202522]"
                }`}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ background: lbl.accent }} />
                <span>{lbl.title}</span>
              </button>
            ) : null
          )}
        </div>

        {/* Right Floating Camera Controls */}
        <div className="absolute right-3 top-3 flex flex-col gap-1.5">
          <button
            type="button"
            onClick={() => setAutoRotate((v) => !v)}
            aria-label={autoRotate ? "Pause 3D orbit" : "Resume 3D orbit"}
            title={autoRotate ? "Pause orbit" : "Auto-orbit"}
            className="grid h-8 w-8 place-items-center rounded-[2px] border border-[#d8dad4] bg-[#f0efe9]/85 text-[#58605c] backdrop-blur transition hover:border-[#315c9b]/45 hover:text-[#315c9b]"
          >
            {autoRotate ? <Pause size={14} /> : <Play size={14} />}
          </button>
          <button
            type="button"
            onClick={() => {
              zoomDeltaRef.current = -0.9;
            }}
            aria-label="Zoom in 3D view"
            title="Zoom in"
            className="grid h-8 w-8 place-items-center rounded-[2px] border border-[#d8dad4] bg-[#f0efe9]/85 text-[#58605c] backdrop-blur transition hover:border-[#315c9b]/45 hover:text-[#315c9b]"
          >
            <ZoomIn size={14} />
          </button>
          <button
            type="button"
            onClick={() => {
              zoomDeltaRef.current = 0.9;
            }}
            aria-label="Zoom out 3D view"
            title="Zoom out"
            className="grid h-8 w-8 place-items-center rounded-[2px] border border-[#d8dad4] bg-[#f0efe9]/85 text-[#58605c] backdrop-blur transition hover:border-[#315c9b]/45 hover:text-[#315c9b]"
          >
            <ZoomOut size={14} />
          </button>
          <button
            type="button"
            onClick={() => applyPreset("overview")}
            aria-label="Reset camera view"
            title="Reset camera"
            className="grid h-8 w-8 place-items-center rounded-[2px] border border-[#d8dad4] bg-[#f0efe9]/85 text-[#58605c] backdrop-blur transition hover:border-[#315c9b]/45 hover:text-[#315c9b]"
          >
            <RotateCcw size={14} />
          </button>
        </div>

        {/* Bottom Interactive Telemetry Inspector Card */}
        <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-end justify-between gap-3">
          <div className="pointer-events-auto w-full rounded-[2px] border border-[#d8dad4] bg-[#f0efe9]/88 p-3.5 backdrop-blur-xl">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-2 font-mono text-[10px] tracking-widest">
                  <span style={{ color: selectedProject.accent }}>NODE.{selectedProject.index}</span>
                  <span className="text-[#475569]">·</span>
                  <span className="text-[#58605c]">{selectedProject.domainLabel.toUpperCase()}</span>
                </div>
                <p className="mt-1 truncate text-sm font-semibold text-[#202522]">
                  {selectedProject.title}
                </p>
                <p className="mt-0.5 line-clamp-1 text-xs text-[#58605c]">{selectedProject.subtitle}</p>
              </div>
              <Link
                href={`/projects/${selectedProject.slug}`}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-[2px] border border-[#315c9b]/40 bg-[#315c9b]/12 px-3 py-1.5 font-mono text-[11px] font-medium text-[#315c9b] transition hover:bg-[#315c9b]/20"
              >
                Inspect <ArrowUpRight size={13} />
              </Link>
            </div>
            {/* Quick Node Selector Strip */}
            <div className="mt-2.5 flex flex-wrap gap-1 border-t border-[#d8dad4] pt-2">
              {projects.map((p) => (
                <button
                  key={p.slug}
                  type="button"
                  onClick={() => setSelectedSlug(p.slug)}
                  className={`rounded px-2 py-0.5 font-mono text-[10px] transition ${
                    p.slug === selectedSlug
                      ? "bg-[#315c9b]/15 text-[#315c9b]"
                      : "text-[#58605c] hover:text-[#444b46]"
                  }`}
                >
                  {p.index} {p.title.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
