"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Globe,
  Layers,
  Sparkles,
} from "lucide-react";
import { careerNodes3D, type CareerCategory, type CareerNode3D } from "@/data/career3d";
import { SectionHeading } from "@/components/ui/Reveal";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { LINKEDIN_URL } from "@/data/profile";
import {
  useWebGLSupport,
  prefersReducedMotion,
  createDarkRenderer,
  disposeObject3D,
  createGlowSpriteTexture,
  damp,
} from "./threeUtils";

const FILTERS: { id: "all" | CareerCategory; label: string }[] = [
  { id: "all", label: "All Milestones" },
  { id: "education", label: "Education" },
  { id: "internship", label: "Internships" },
  { id: "vision-ai", label: "Vision & AI" },
  { id: "uav-hardware", label: "UAV & PCB" },
  { id: "robotics-infra", label: "Robotics & Automation" },
];

interface ScreenLabel {
  id: string;
  step: string;
  title: string;
  color: string;
  x: number;
  y: number;
  visible: boolean;
  dimmed: boolean;
}

export function CareerConstellation3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglOk = useWebGLSupport();
  const [filter, setFilter] = useState<"all" | CareerCategory>("all");
  const [activeId, setActiveId] = useState<string>(careerNodes3D[careerNodes3D.length - 1].id);
  const [labels, setLabels] = useState<ScreenLabel[]>([]);

  const filterRef = useRef(filter);
  const activeIdRef = useRef(activeId);
  const flyRef = useRef<{
    camPos: THREE.Vector3;
    target: THREE.Vector3;
    active: boolean;
  }>({
    camPos: new THREE.Vector3(0, 4.5, 12.2),
    target: new THREE.Vector3(0, 0.5, 0),
    active: false,
  });

  useEffect(() => {
    filterRef.current = filter;
  }, [filter]);

  useEffect(() => {
    activeIdRef.current = activeId;
  }, [activeId]);

  const filteredNodes = useMemo(
    () => (filter === "all" ? careerNodes3D : careerNodes3D.filter((n) => n.category === filter)),
    [filter]
  );

  const activeNode: CareerNode3D = useMemo(
    () => careerNodes3D.find((n) => n.id === activeId) ?? careerNodes3D[0],
    [activeId]
  );

  const focusNode = (node: CareerNode3D) => {
    setActiveId(node.id);
    const p = new THREE.Vector3(...node.position);
    const outward = p.clone().setY(0).normalize();
    if (outward.lengthSq() < 0.01) outward.set(0, 0, 1);
    const camPos = p.clone().addScaledVector(outward, 5.4).add(new THREE.Vector3(0, 2.2, 0));
    flyRef.current = {
      camPos,
      target: p.clone(),
      active: true,
    };
  };

  const resetOverview = () => {
    flyRef.current = {
      camPos: new THREE.Vector3(0, 4.6, 12.6),
      target: new THREE.Vector3(0, 0.4, 0),
      active: true,
    };
  };

  const stepNode = (dir: -1 | 1) => {
    const list = filteredNodes.length > 0 ? filteredNodes : careerNodes3D;
    const idx = list.findIndex((n) => n.id === activeId);
    const nextIdx = idx === -1 ? 0 : (idx + dir + list.length) % list.length;
    focusNode(list[nextIdx]);
  };

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !webglOk) return;

    const reduced = prefersReducedMotion();
    const renderer = createDarkRenderer(container);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf0efe9, 0.032);

    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(44, w / h, 0.1, 100);
    camera.position.set(0, 4.6, 12.6);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enablePan = false;
    controls.enableZoom = false; // Keep page scroll smooth
    controls.minDistance = 4.2;
    controls.maxDistance = 18;
    controls.maxPolarAngle = Math.PI * 0.72;
    controls.target.set(0, 0.4, 0);

    const stopFly = () => {
      flyRef.current.active = false;
    };
    controls.addEventListener("start", stopFly);

    // Lighting
    scene.add(new THREE.AmbientLight(0x8bb8e8, 0.6));
    const key = new THREE.PointLight(0x315c9b, 26, 32, 1.4);
    key.position.set(5, 7, 6);
    scene.add(key);
    const fill = new THREE.PointLight(0x315c9b, 20, 30, 1.4);
    fill.position.set(-6, -2, -5);
    scene.add(fill);

    // Dark spatial floor plane
    const floorY = -3.4;
    const grid = new THREE.GridHelper(24, 24, 0xd8dad4, 0xe5e2da);
    grid.position.y = floorY;
    const gMats = Array.isArray(grid.material) ? grid.material : [grid.material];
    gMats.forEach((m) => {
      m.transparent = true;
      m.opacity = 0.4;
    });
    scene.add(grid);

    // Concentric base radar rings
    [2.5, 4.8, 7.2].forEach((r) => {
      const rg = new THREE.RingGeometry(r - 0.018, r, 96);
      rg.rotateX(-Math.PI / 2);
      const rm = new THREE.MeshBasicMaterial({
        color: 0x315c9b,
        transparent: true,
        opacity: 0.16,
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(rg, rm);
      mesh.position.y = floorY + 0.01;
      scene.add(mesh);
    });

    // Career trajectory CatmullRom spline tube
    const curvePoints = careerNodes3D.map((n) => new THREE.Vector3(...n.position));
    const curve = new THREE.CatmullRomCurve3(curvePoints, false, "catmullrom", 0.45);
    const tubeGeo = new THREE.TubeGeometry(curve, 140, 0.045, 10, false);
    const tubeMat = new THREE.MeshBasicMaterial({
      color: 0x315c9b,
      transparent: true,
      opacity: 0.42,
    });
    scene.add(new THREE.Mesh(tubeGeo, tubeMat));

    // Energy pulses flowing up the career trajectory
    const pulseCount = 4;
    const pulseMeshes: THREE.Mesh[] = [];
    for (let i = 0; i < pulseCount; i++) {
      const pm = new THREE.Mesh(
        new THREE.SphereGeometry(0.095, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0x315c9b })
      );
      scene.add(pm);
      pulseMeshes.push(pm);
    }

    // Starfield ambience
    const starCount = 260;
    const starPos = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount; i++) {
      starPos[i * 3] = (Math.random() - 0.5) * 26;
      starPos[i * 3 + 1] = (Math.random() - 0.35) * 14;
      starPos[i * 3 + 2] = (Math.random() - 0.5) * 26;
    }
    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    const starTex = createGlowSpriteTexture("#315c9b");
    const starMat = new THREE.PointsMaterial({
      size: 0.13,
      map: starTex ?? undefined,
      color: 0x315c9b,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    scene.add(new THREE.Points(starGeo, starMat));

    // Milestone 3D Nodes
    interface NodeRig {
      node: CareerNode3D;
      group: THREE.Group;
      coreMat: THREE.MeshStandardMaterial;
      halo: THREE.Mesh;
      haloMat: THREE.MeshBasicMaterial;
      dropLineMat: THREE.LineBasicMaterial;
    }

    const nodeRigs: NodeRig[] = [];
    const hitTargets: THREE.Object3D[] = [];

    careerNodes3D.forEach((n) => {
      const group = new THREE.Group();
      group.position.set(...n.position);
      scene.add(group);

      const col = new THREE.Color(n.color);
      const geom =
        n.category === "education"
          ? new THREE.OctahedronGeometry(0.36, 0)
          : n.category === "internship"
          ? new THREE.CylinderGeometry(0.28, 0.28, 0.42, 6)
          : n.category === "vision-ai"
          ? new THREE.IcosahedronGeometry(0.36, 0)
          : n.category === "uav-hardware"
          ? new THREE.DodecahedronGeometry(0.35, 0)
          : new THREE.BoxGeometry(0.46, 0.46, 0.46);

      const coreMat = new THREE.MeshStandardMaterial({
        color: col,
        emissive: col,
        emissiveIntensity: 0.9,
        metalness: 0.35,
        roughness: 0.25,
        transparent: true,
        opacity: 1,
      });
      const coreMesh = new THREE.Mesh(geom, coreMat);
      group.add(coreMesh);

      const haloMat = new THREE.MeshBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.65,
      });
      const halo = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.02, 10, 40), haloMat);
      halo.rotation.x = Math.PI / 2;
      group.add(halo);

      // Vertical pin down to spatial grid
      const dropGeo = new THREE.BufferGeometry().setFromPoints([
        new THREE.Vector3(n.position[0], n.position[1], n.position[2]),
        new THREE.Vector3(n.position[0], floorY, n.position[2]),
      ]);
      const dropLineMat = new THREE.LineBasicMaterial({
        color: col,
        transparent: true,
        opacity: 0.25,
      });
      scene.add(new THREE.Line(dropGeo, dropLineMat));

      // Floor anchor dot
      const footDot = new THREE.Mesh(
        new THREE.RingGeometry(0.14, 0.22, 24),
        new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.45, side: THREE.DoubleSide })
      );
      footDot.rotation.x = -Math.PI / 2;
      footDot.position.set(n.position[0], floorY + 0.02, n.position[2]);
      scene.add(footDot);

      const hit = new THREE.Mesh(
        new THREE.SphereGeometry(0.66, 12, 12),
        new THREE.MeshBasicMaterial({ visible: false })
      );
      hit.userData = { nodeId: n.id };
      group.add(hit);
      hitTargets.push(hit);

      nodeRigs.push({ node: n, group, coreMat, halo, haloMat, dropLineMat });
    });

    // Pointer interaction
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downPt = { x: 0, y: 0 };

    const updatePtr = (ev: PointerEvent) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((ev.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((ev.clientY - rect.top) / rect.height) * 2 + 1;
    };

    const onDown = (ev: PointerEvent) => {
      downPt = { x: ev.clientX, y: ev.clientY };
    };
    const onMove = (ev: PointerEvent) => {
      updatePtr(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      renderer.domElement.style.cursor = hits.length > 0 ? "pointer" : "grab";
    };
    const onUp = (ev: PointerEvent) => {
      if (Math.hypot(ev.clientX - downPt.x, ev.clientY - downPt.y) > 6) return;
      updatePtr(ev);
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(hitTargets, false);
      const hitId = hits[0]?.object?.userData?.nodeId as string | undefined;
      if (hitId) {
        const found = careerNodes3D.find((n) => n.id === hitId);
        if (found) focusNode(found);
      }
    };

    renderer.domElement.style.cursor = "grab";
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointermove", onMove);
    renderer.domElement.addEventListener("pointerup", onUp);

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
    let frameCount = 0;
    const proj = new THREE.Vector3();

    const animate = (now: number) => {
      raf = requestAnimationFrame(animate);
      const dt = Math.max(0, Math.min((now - last) / 1000, 0.05));
      last = now;
      t += dt * (reduced ? 0.15 : 1);

      if (flyRef.current.active) {
        camera.position.x = damp(camera.position.x, flyRef.current.camPos.x, 5.2, dt);
        camera.position.y = damp(camera.position.y, flyRef.current.camPos.y, 5.2, dt);
        camera.position.z = damp(camera.position.z, flyRef.current.camPos.z, 5.2, dt);
        controls.target.x = damp(controls.target.x, flyRef.current.target.x, 5.2, dt);
        controls.target.y = damp(controls.target.y, flyRef.current.target.y, 5.2, dt);
        controls.target.z = damp(controls.target.z, flyRef.current.target.z, 5.2, dt);
        if (camera.position.distanceTo(flyRef.current.camPos) < 0.05) {
          flyRef.current.active = false;
        }
      }

      // Pulse particles travelling along trajectory
      pulseMeshes.forEach((pm, idx) => {
        const u = ((t * 0.08 + idx / pulseCount) % 1 + 1) % 1;
        pm.position.copy(curve.getPointAt(u));
      });

      const cw = Math.max(container.clientWidth, 1);
      const ch = Math.max(container.clientHeight, 1);
      const nextLabels: ScreenLabel[] = [];

      nodeRigs.forEach((rig, idx) => {
        const matches = filterRef.current === "all" || rig.node.category === filterRef.current;
        const isActive = rig.node.id === activeIdRef.current;

        rig.group.position.y = rig.node.position[1] + Math.sin(t * 1.4 + idx) * 0.07;
        rig.group.rotation.y += dt * (isActive ? 1.0 : 0.35);
        rig.halo.rotation.z += dt * 0.7;

        const targetScale = isActive ? 1.42 : matches ? 1.0 : 0.65;
        rig.group.scale.setScalar(damp(rig.group.scale.x, targetScale, 8, dt));
        rig.coreMat.opacity = damp(rig.coreMat.opacity, matches ? 1 : 0.22, 8, dt);
        rig.coreMat.emissiveIntensity = damp(rig.coreMat.emissiveIntensity, isActive ? 1.85 : matches ? 0.9 : 0.2, 8, dt);
        rig.haloMat.opacity = damp(rig.haloMat.opacity, isActive ? 0.95 : matches ? 0.48 : 0.1, 8, dt);
        rig.dropLineMat.opacity = damp(rig.dropLineMat.opacity, isActive ? 0.75 : matches ? 0.25 : 0.06, 8, dt);

        proj.set(rig.group.position.x, rig.group.position.y + 0.62, rig.group.position.z).project(camera);
        const sx = (proj.x * 0.5 + 0.5) * cw;
        const sy = (-proj.y * 0.5 + 0.5) * ch;
        nextLabels.push({
          id: rig.node.id,
          step: rig.node.step,
          title: rig.node.title,
          color: rig.node.color,
          x: sx,
          y: sy,
          dimmed: !matches,
          visible: proj.z < 1 && sx > 32 && sx < cw - 32 && sy > 24 && sy < ch - 28,
        });
      });

      frameCount += 1;
      if (frameCount % 3 === 0) {
        setLabels(nextLabels);
      }

      controls.update();
      renderer.render(scene, camera);
    };

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      controls.removeEventListener("start", stopFly);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointermove", onMove);
      renderer.domElement.removeEventListener("pointerup", onUp);
      controls.dispose();
      starTex?.dispose();
      disposeObject3D(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglOk]);

  return (
    <section
      id="universe"
      aria-label="Interactive 3D Career Trajectory"
      className="relative scroll-mt-20 border-t border-[#d8dad4] bg-[#04060b]"
    >
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <SectionHeading
          index="00"
          eyebrow="3D Career Trajectory"
          title="Navigate my engineering journey in 3D."
          body="From PSG Polytechnic Mechatronics (95%) and industrial internships at Perfect Dies & ZF Wind Power to PSG Tech Robotics (8.08 CGPA), Aakruti 2026 MASR Semi-Finals, UAVs, and Wildlife Sentinel — click any node in the 3D helix."
        />

        {/* Domain Filters */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter career milestones by domain">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={filter === f.id}
                onClick={() => {
                  setFilter(f.id);
                  if (f.id !== "all") {
                    const first = careerNodes3D.find((n) => n.category === f.id);
                    if (first) focusNode(first);
                  } else {
                    resetOverview();
                  }
                }}
                className={`rounded-[2px] border px-3 py-1.5 font-mono text-[11px] tracking-wider transition ${
                  filter === f.id
                    ? "border-[#315c9b]/50 bg-[#315c9b]/15 text-[#315c9b]"
                    : "border-[#d8dad4] bg-[#f0efe9] text-[#58605c] hover:text-[#202522]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={resetOverview}
            className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#d8dad4] bg-[#f0efe9] px-3 py-1.5 font-mono text-[11px] text-[#58605c] transition hover:border-[#315c9b]/40 hover:text-[#315c9b]"
          >
            <Globe size={13} /> Reset 3D Helix
          </button>
        </div>

        {/* 3D Canvas + Dossier Sidecar */}
        <div className="grid gap-5 lg:grid-cols-[1.28fr_0.72fr]">
          {/* Left: 3D Constellation Viewport */}
          <div className="relative overflow-hidden rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] shadow-[0_24px_80px_-28px_rgba(49,92,155,0.22)]">
            {webglOk ? (
              <div className="relative h-[430px] sm:h-[490px]">
                <div
                  ref={containerRef}
                  className="h-full w-full"
                  aria-label="3D career helix constellation"
                />
                {/* Screen-projected milestone pills */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                  {labels.map((lbl) =>
                    lbl.visible ? (
                      <button
                        key={lbl.id}
                        type="button"
                        onClick={() => {
                          const found = careerNodes3D.find((n) => n.id === lbl.id);
                          if (found) focusNode(found);
                        }}
                        style={{
                          transform: `translate(${lbl.x}px, ${lbl.y}px) translate(-50%, -100%)`,
                          borderColor:
                            lbl.id === activeId ? lbl.color : "rgba(148,163,184,0.18)",
                          opacity: lbl.dimmed ? 0.3 : 1,
                        }}
                        className={`pointer-events-auto absolute left-0 top-0 flex items-center gap-1.5 rounded-[2px] border bg-[#f0efe9]/88 px-2 py-0.5 font-mono text-[10px] backdrop-blur transition ${
                          lbl.id === activeId
                            ? "text-[#202522] shadow-[0_0_16px_rgba(49,92,155,0.25)]"
                            : "text-[#58605c] hover:text-[#202522]"
                        }`}
                      >
                        <span className="font-semibold" style={{ color: lbl.color }}>
                          {lbl.step}
                        </span>
                        <span className="max-w-[130px] truncate">{lbl.title}</span>
                      </button>
                    ) : null
                  )}
                </div>

                {/* Bottom Overlay Hint + Prev/Next */}
                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                  <span className="rounded-[2px] border border-[#d8dad4] bg-[#f0efe9]/85 px-2.5 py-1.5 font-mono text-[10px] tracking-wider text-[#58605c] backdrop-blur">
                    DRAG TO ROTATE · CLICK NODE TO FLY
                  </span>
                  <div className="pointer-events-auto flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => stepNode(-1)}
                      aria-label="Previous milestone"
                      className="grid h-8 w-8 place-items-center rounded-[2px] border border-[#d8dad4] bg-[#f0efe9]/90 text-[#58605c] backdrop-blur transition hover:border-[#315c9b]/45 hover:text-[#315c9b]"
                    >
                      <ArrowLeft size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => stepNode(1)}
                      aria-label="Next milestone"
                      className="grid h-8 w-8 place-items-center rounded-[2px] border border-[#d8dad4] bg-[#f0efe9]/90 text-[#58605c] backdrop-blur transition hover:border-[#315c9b]/45 hover:text-[#315c9b]"
                    >
                      <ArrowRight size={14} />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex h-[420px] flex-col items-center justify-center p-6 text-center">
                <Layers size={28} className="text-[#315c9b]" />
                <p className="mt-3 text-sm text-[#58605c]">
                  WebGL 3D rendering unavailable — use the milestone selector to inspect the career timeline.
                </p>
              </div>
            )}
          </div>

          {/* Right: Synchronized Milestone Dossier */}
          <div className="flex flex-col justify-between rounded-[2px] border border-[#d8dad4] bg-[#090d16]/90 p-5 md:p-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[10px] tracking-wider"
                  style={{
                    borderColor: `${activeNode.color}55`,
                    color: activeNode.color,
                    background: `${activeNode.color}14`,
                  }}
                >
                  <Sparkles size={11} /> {activeNode.step} · {activeNode.era}
                </span>
                <span className="font-mono text-[10px] tracking-wider text-[#58605c]">
                  {activeNode.sourceBadge.toUpperCase()}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#202522]">
                {activeNode.title}
              </h3>
              <p className="mt-1 font-mono text-xs" style={{ color: activeNode.color }}>
                {activeNode.subtitle}
              </p>

              <p className="mt-4 text-[13.5px] leading-relaxed text-[#444b46]">{activeNode.summary}</p>

              <ul className="mt-4 space-y-2 border-t border-[#d8dad4] pt-4">
                {activeNode.highlights.map((item) => (
                  <li key={item} className="flex gap-2 text-[13px] leading-relaxed text-[#58605c]">
                    <span
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ background: activeNode.color }}
                    />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {activeNode.tags.map((t) => (
                  <span
                    key={t}
                    className="rounded-[2px] border border-[#d8dad4] bg-[#f5f3ee] px-2 py-0.5 font-mono text-[11px] text-[#58605c]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-[#d8dad4] pt-4">
              <div className="flex flex-wrap gap-2">
                {activeNode.caseStudySlug && (
                  <Link
                    href={`/projects/${activeNode.caseStudySlug}`}
                    className="inline-flex items-center gap-1.5 rounded-[2px] bg-[#315c9b] px-3.5 py-2 text-xs font-semibold text-[#fafaf7] transition hover:bg-[#315c9b]"
                  >
                    Full Case Study <ArrowUpRight size={14} />
                  </Link>
                )}
                {activeNode.repoUrl && (
                  <a
                    href={activeNode.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#d8dad4] bg-[#f0efe9] px-3.5 py-2 text-xs text-[#202522] transition hover:border-[#315c9b]/45"
                  >
                    <GithubIcon size={13} /> GitHub
                  </a>
                )}
                {activeNode.liveUrl && (
                  <a
                    href={activeNode.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-emerald-400/35 bg-emerald-400/10 px-3.5 py-2 text-xs text-emerald-300 transition hover:bg-emerald-400/20"
                  >
                    Live Simulator <ArrowUpRight size={13} />
                  </a>
                )}
                {activeNode.category === "education" && (
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[2px] border border-[#d8dad4] bg-[#f0efe9] px-3.5 py-2 text-xs text-[#202522] transition hover:border-[#315c9b]/45"
                  >
                    <LinkedinIcon size={13} /> LinkedIn Profile
                  </a>
                )}
              </div>

              {/* Compact Waypoint Switcher */}
              <div className="grid grid-cols-4 gap-1.5 pt-1">
                {careerNodes3D.map((n) => (
                  <button
                    key={n.id}
                    type="button"
                    onClick={() => focusNode(n)}
                    title={n.title}
                    className={`rounded-[2px] border px-2 py-1 text-left font-mono text-[10px] transition ${
                      n.id === activeId
                        ? "border-[#315c9b]/60 bg-[#315c9b]/12 text-[#202522]"
                        : "border-[#d8dad4] bg-[#f5f3ee] text-[#58605c] hover:text-[#444b46]"
                    }`}
                  >
                    {n.step}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
