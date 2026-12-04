"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import {
  useWebGLSupport,
  prefersReducedMotion,
  createDarkRenderer,
  disposeObject3D,
  damp,
} from "./threeUtils";

export type StudioSubject = "hexacopter" | "pcb" | "masr";

const SUBJECTS: { id: StudioSubject; code: string; label: string }[] = [
  { id: "hexacopter", code: "01", label: "ESM550 Hexacopter" },
  { id: "pcb", code: "02", label: "20A 6S FC-ESC PCB" },
  { id: "masr", code: "03", label: "Aakruti MASR Arm" },
];

export function StudioStage3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const webglOk = useWebGLSupport();
  const [subject, setSubject] = useState<StudioSubject>("hexacopter");
  const [orbitEnabled, setOrbitEnabled] = useState(false);

  const subjectRef = useRef(subject);
  const orbitRef = useRef(orbitEnabled);

  useEffect(() => {
    subjectRef.current = subject;
  }, [subject]);

  useEffect(() => {
    orbitRef.current = orbitEnabled;
  }, [orbitEnabled]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !webglOk) return;

    const reduced = prefersReducedMotion();
    const renderer = createDarkRenderer(container);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0xf0efe9, 0.052);

    const w = Math.max(container.clientWidth, 1);
    const h = Math.max(container.clientHeight, 1);
    const camera = new THREE.PerspectiveCamera(36, w / h, 0.1, 80);
    camera.position.set(1.8, 1.9, 6.2);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.enablePan = false;
    controls.enableZoom = false;
    controls.enabled = orbitRef.current;
    controls.target.set(1.0, -0.05, 0);

    // Studio photography lighting: crisp cool overhead key + warm signal-orange rim
    scene.add(new THREE.AmbientLight(0xc9ccc4, 0.72));

    const keyLight = new THREE.DirectionalLight(0xfafaf9, 2.8);
    keyLight.position.set(4, 7, 5);
    scene.add(keyLight);

    const coolFill = new THREE.PointLight(0xc9ccc4, 26, 26, 1.4);
    coolFill.position.set(-4, 2.5, 4);
    scene.add(coolFill);

    const rimWarm = new THREE.PointLight(0x315c9b, 22, 22, 1.5);
    rimWarm.position.set(4.5, -1.5, -3.8);
    scene.add(rimWarm);

    // Subtle measurement rings on dark studio floor
    const floorGrp = new THREE.Group();
    floorGrp.position.set(1.0, -1.65, 0);
    scene.add(floorGrp);
    [1.6, 2.8, 4.1].forEach((r, idx) => {
      const ring = new THREE.Mesh(
        new THREE.RingGeometry(r - 0.008, r, 96),
        new THREE.MeshBasicMaterial({
          color: idx === 1 ? 0x315c9b : 0xffffff,
          transparent: true,
          opacity: idx === 1 ? 0.16 : 0.07,
          side: THREE.DoubleSide,
        })
      );
      ring.rotation.x = -Math.PI / 2;
      floorGrp.add(ring);
    });

    // Subtle atmospheric dust motes (very sparse & calm)
    const moteCount = 120;
    const motePos = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i++) {
      motePos[i * 3] = (Math.random() - 0.35) * 10;
      motePos[i * 3 + 1] = (Math.random() - 0.5) * 5;
      motePos[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute("position", new THREE.BufferAttribute(motePos, 3));
    const motePts = new THREE.Points(
      moteGeo,
      new THREE.PointsMaterial({ color: 0x58605c, size: 0.025, transparent: true, opacity: 0.38 })
    );
    scene.add(motePts);

    // Shared sculptural materials
    const carbonMat = new THREE.MeshStandardMaterial({ color: 0x26262c, metalness: 0.52, roughness: 0.38 });
    const alloyMat = new THREE.MeshStandardMaterial({ color: 0x71717a, metalness: 0.85, roughness: 0.22 });
    const brushedSilver = new THREE.MeshStandardMaterial({ color: 0x444b46, metalness: 0.82, roughness: 0.25 });
    const copperMat = new THREE.MeshStandardMaterial({ color: 0xd97706, metalness: 0.86, roughness: 0.24 });
    const signalMat = new THREE.MeshStandardMaterial({
      color: 0x315c9b,
      emissive: 0x315c9b,
      emissiveIntensity: 0.85,
      roughness: 0.3,
    });

    // Master Pivot positioned cleanly on the right side of the Hero cover on desktop
    const pivot = new THREE.Group();
    pivot.position.set(1.15, 0.0, 0);
    scene.add(pivot);

    // ── SUBJECT 1: ESM550 HEXACOPTER ──
    const hexGrp = new THREE.Group();
    pivot.add(hexGrp);
    const redArm = new THREE.MeshStandardMaterial({ color: 0xdc2626, metalness: 0.32, roughness: 0.42 });
    const whiteArm = new THREE.MeshStandardMaterial({ color: 0xf4f4f5, metalness: 0.22, roughness: 0.42 });
    const blackArm = new THREE.MeshStandardMaterial({ color: 0x2c2c34, metalness: 0.5, roughness: 0.4 });

    hexGrp.add(new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.68, 0.14, 6), carbonMat));
    const apm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.09, 0.56), blackArm);
    apm.position.y = 0.11;
    hexGrp.add(apm);

    const gpsStem = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.14, 8), alloyMat);
    gpsStem.position.set(0, 0.16, 0.38);
    hexGrp.add(gpsStem);
    const gpsPuck = new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.21, 0.08, 24), blackArm);
    gpsPuck.position.set(0, 0.24, 0.38);
    hexGrp.add(gpsPuck);
    const gpsDot = new THREE.Mesh(new THREE.SphereGeometry(0.025, 8, 8), signalMat);
    gpsDot.position.set(0, 0.285, 0.38);
    hexGrp.add(gpsDot);

    [-0.42, 0.42].forEach((sx) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.58, 0.05), blackArm);
      leg.position.set(sx, -0.34, 0.22);
      leg.rotation.z = sx > 0 ? -0.22 : 0.22;
      hexGrp.add(leg);
      const legR = leg.clone();
      legR.position.z = -0.22;
      hexGrp.add(legR);
      const skid = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.78, 12), blackArm);
      skid.rotation.x = Math.PI / 2;
      skid.position.set(sx * 1.15, -0.6, 0);
      hexGrp.add(skid);
    });

    const camRig = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.12), blackArm);
    camRig.position.set(0, -0.26, 0.18);
    hexGrp.add(camRig);
    const camEye = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.06, 0.07, 16), signalMat);
    camEye.rotation.x = Math.PI / 2;
    camEye.position.set(0, -0.26, 0.25);
    hexGrp.add(camEye);

    const rotors: THREE.Group[] = [];
    const armDefs = [
      { a: Math.PI / 3, m: redArm },
      { a: (2 * Math.PI) / 3, m: redArm },
      { a: 0, m: whiteArm },
      { a: Math.PI, m: whiteArm },
      { a: -Math.PI / 3, m: blackArm },
      { a: (-2 * Math.PI) / 3, m: blackArm },
    ];
    armDefs.forEach(({ a, m }) => {
      const ag = new THREE.Group();
      ag.rotation.y = a;
      const arm = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.055, 0.09), m);
      arm.position.set(0.84, 0.01, 0);
      ag.add(arm);
      const motor = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.145, 0.16, 18), copperMat);
      motor.position.set(1.52, 0.08, 0);
      ag.add(motor);

      const prop = new THREE.Group();
      prop.position.set(1.52, 0.18, 0);
      const blade = new THREE.Mesh(
        new THREE.BoxGeometry(0.82, 0.012, 0.065),
        new THREE.MeshStandardMaterial({ color: 0x3f3f46, metalness: 0.42, roughness: 0.4 })
      );
      prop.add(blade);
      const disc = new THREE.Mesh(
        new THREE.RingGeometry(0.18, 0.41, 32),
        new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.08, side: THREE.DoubleSide })
      );
      disc.rotation.x = -Math.PI / 2;
      prop.add(disc);
      ag.add(prop);
      rotors.push(prop);
      hexGrp.add(ag);
    });

    // ── SUBJECT 2: MONOCOPTER 20A 6S FC-ESC PCB ──
    const pcbGrp = new THREE.Group();
    pcbGrp.visible = false;
    pivot.add(pcbGrp);
    const cobaltMat = new THREE.MeshStandardMaterial({ color: 0x1f3f66, metalness: 0.35, roughness: 0.4 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd4a024, metalness: 0.85, roughness: 0.22 });
    const fetMat = new THREE.MeshStandardMaterial({ color: 0x1e2024, metalness: 0.25, roughness: 0.55 });

    const pcbBoard = new THREE.Mesh(new THREE.BoxGeometry(2.3, 0.09, 2.2), cobaltMat);
    pcbGrp.add(pcbBoard);
    const rfShield = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.12, 1.0), brushedSilver);
    rfShield.position.set(0.35, 0.1, -0.45);
    pcbGrp.add(rfShield);
    const antStrip = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.03, 0.98), carbonMat);
    antStrip.position.set(0.95, 0.06, -0.45);
    pcbGrp.add(antStrip);
    const usbc = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.16, 0.42), alloyMat);
    usbc.position.set(-0.78, 0.12, -0.75);
    pcbGrp.add(usbc);
    const l2 = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.15, 0.32), carbonMat);
    l2.position.set(0.35, 0.12, 0.72);
    pcbGrp.add(l2);
    [-0.72, -0.28, 0.16].forEach((fx) => {
      const ft = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.07, 0.4), fetMat);
      ft.position.set(fx, 0.08, 0.74);
      pcbGrp.add(ft);
      const pad = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.02, 0.16), goldMat);
      pad.position.set(fx, 0.055, 1.0);
      pcbGrp.add(pad);
      const fb = ft.clone();
      fb.position.set(fx + 0.35, -0.08, 0.74);
      pcbGrp.add(fb);
    });
    const gateDriver = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.07, 0.48), fetMat);
    gateDriver.position.set(0.56, -0.08, 0.05);
    pcbGrp.add(gateDriver);
    const imuIc = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.06, 0.2), fetMat);
    imuIc.position.set(-0.26, -0.075, -0.2);
    pcbGrp.add(imuIc);
    pcbGrp.rotation.x = 0.45;

    // ── SUBJECT 3: AAKRUTI 2026 MASR ARM ──
    const masrGrp = new THREE.Group();
    masrGrp.visible = false;
    pivot.add(masrGrp);
    const mBase = new THREE.Mesh(new THREE.CylinderGeometry(0.85, 0.96, 0.16, 28), carbonMat);
    mBase.position.y = -1.05;
    masrGrp.add(mBase);
    [-0.38, 0.38].forEach((mx) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.21, 0.34, 18), copperMat);
      m.rotation.z = Math.PI / 2;
      m.position.set(mx, -0.82, 0);
      masrGrp.add(m);
    });
    const mYaw = new THREE.Group();
    mYaw.position.y = -0.82;
    masrGrp.add(mYaw);
    const mj1 = new THREE.Group();
    mYaw.add(mj1);
    const ml1 = new THREE.Mesh(new THREE.BoxGeometry(0.16, 1.05, 0.22), alloyMat);
    ml1.position.y = 0.52;
    mj1.add(ml1);
    const mRod = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1.06, 10), signalMat);
    mRod.position.set(0.16, 0.52, 0);
    mj1.add(mRod);
    const mj2 = new THREE.Group();
    mj2.position.y = 1.05;
    mj1.add(mj2);
    mj2.add(new THREE.Mesh(new THREE.SphereGeometry(0.14, 16, 16), brushedSilver));
    const ml2 = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.9, 0.16), carbonMat);
    ml2.position.y = 0.45;
    mj2.add(ml2);
    const mj3 = new THREE.Group();
    mj3.position.y = 0.9;
    mj2.add(mj3);
    mj3.add(new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 16), signalMat));
    const ml3 = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.6, 0.12), alloyMat);
    ml3.position.y = 0.3;
    mj3.add(ml3);

    // Subtle pointer & scroll listeners
    const ptr = { x: 0, y: 0 };
    let scrollY = 0;

    const onPointerMove = (ev: PointerEvent) => {
      ptr.x = (ev.clientX / Math.max(window.innerWidth, 1) - 0.5) * 2;
      ptr.y = (ev.clientY / Math.max(window.innerHeight, 1) - 0.5) * 2;
    };
    const onScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });

    const ro = new ResizeObserver(() => {
      const nw = Math.max(container.clientWidth, 1);
      const nh = Math.max(container.clientHeight, 1);
      camera.aspect = nw / nh;
      camera.updateProjectionMatrix();
      renderer.setSize(nw, nh, false);
      // Responsive positioning: center on narrow mobile, right-offset on wide desktop
      pivot.position.x = nw < 900 ? 0 : 1.25;
      floorGrp.position.x = pivot.position.x;
      controls.target.set(pivot.position.x, -0.05, 0);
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

      controls.enabled = orbitRef.current;

      const curSubj = subjectRef.current;
      hexGrp.visible = curSubj === "hexacopter";
      pcbGrp.visible = curSubj === "pcb";
      masrGrp.visible = curSubj === "masr";

      // Animate subject internals
      if (curSubj === "hexacopter") {
        hexGrp.position.y = Math.sin(t * 1.4) * 0.07;
        hexGrp.rotation.y = t * 0.16;
        hexGrp.rotation.x = damp(hexGrp.rotation.x, 0.18 + ptr.y * 0.08, 4, dt);
        hexGrp.rotation.z = damp(hexGrp.rotation.z, -ptr.x * 0.08, 4, dt);
        rotors.forEach((r, idx) => {
          r.rotation.y += dt * (reduced ? 2 : 16) * (idx % 2 === 0 ? 1 : -1);
        });
      } else if (curSubj === "pcb") {
        pcbGrp.position.y = Math.sin(t * 1.2) * 0.06;
        pcbGrp.rotation.y = t * 0.28 + ptr.x * 0.25;
        pcbGrp.rotation.x = damp(pcbGrp.rotation.x, 0.42 + ptr.y * 0.15, 4, dt);
      } else {
        const q1 = Math.sin(t * 1.0) * 0.45;
        const q2 = Math.cos(t * 1.0) * 0.55;
        mYaw.rotation.y = q1 * 1.2;
        mj1.rotation.z = q2 * 0.45 + 0.15;
        mj2.rotation.z = -q2 * 0.85 - 0.35;
        mj3.rotation.z = q2 * 0.65 - 0.2;
        masrGrp.rotation.y = t * 0.12 + ptr.x * 0.18;
      }

      // Smooth scroll-driven camera depth glide when not freely orbiting
      if (!orbitRef.current) {
        const sNorm = Math.min(scrollY / 900, 1);
        const targetCamX = (container.clientWidth < 900 ? 0 : 1.75) + ptr.x * 0.28;
        const targetCamY = 1.85 - sNorm * 0.7 - ptr.y * 0.2;
        const targetCamZ = 6.1 + sNorm * 1.8;
        camera.position.x = damp(camera.position.x, targetCamX, 4, dt);
        camera.position.y = damp(camera.position.y, targetCamY, 4, dt);
        camera.position.z = damp(camera.position.z, targetCamZ, 4, dt);
        camera.lookAt(pivot.position.x, -0.05, 0);
      } else {
        controls.update();
      }

      renderer.render(scene, camera);
    };

    raf = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      controls.dispose();
      disposeObject3D(scene);
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglOk]);

  return (
    <div className="relative h-full w-full">
      {webglOk && (
        <div
          ref={containerRef}
          className={`h-full w-full ${orbitEnabled ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"}`}
          aria-label="Full-bleed 3D hardware studio stage"
        />
      )}

      {/* Instrument switcher — code-only so it fits the mounted plate */}
      {webglOk && (
        <div className="pointer-events-auto absolute inset-x-2 bottom-2 z-20 flex flex-wrap items-center gap-1 border border-[#d8dad4] bg-[#fafaf7]/92 p-1 backdrop-blur-md">
          {SUBJECTS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSubject(s.id)}
              title={s.label}
              aria-pressed={subject === s.id}
              aria-label={s.label}
              className={`rounded-[2px] px-2 py-1 font-mono text-[9.5px] tracking-[0.1em] transition ${
                subject === s.id
                  ? "bg-[#202522] text-[#f0efe9]"
                  : "text-[#646b67] hover:text-[#202522]"
              }`}
            >
              {s.code}
            </button>
          ))}
          <span className="mx-0.5 h-3 w-px bg-[#d8dad4]" aria-hidden="true" />
          <button
            type="button"
            onClick={() => setOrbitEnabled((v) => !v)}
            aria-pressed={orbitEnabled}
            className={`rounded-[2px] px-2 py-1 font-mono text-[9.5px] tracking-[0.1em] transition ${
              orbitEnabled
                ? "bg-[#315c9b] font-medium text-[#fafaf7]"
                : "text-[#646b67] hover:text-[#202522]"
            }`}
          >
            {orbitEnabled ? "Orbit: On" : "Orbit"}
          </button>
        </div>
      )}
    </div>
  );
}
