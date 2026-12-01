"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

interface StellarChrome3DProps {
  variant?: "hero-ribbon" | "sculpture";
  className?: string;
}

/**
 * High-contrast studio equirectangular environment map:
 * sharp pure-white softboxes against deep obsidian-black bands,
 * icy cyan-steel gradients, and a warm copper lower-right bounce.
 */
function createStudioEnvTexture(renderer: THREE.WebGLRenderer): THREE.Texture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // High-key icy-silver & cyan-steel studio base with crisp dark contrast bands
  const baseGrad = ctx.createLinearGradient(0, 0, 0, canvas.height);
  baseGrad.addColorStop(0, "#ffffff");
  baseGrad.addColorStop(0.2, "#d8e9f0");
  baseGrad.addColorStop(0.38, "#6a99ab");
  baseGrad.addColorStop(0.52, "#0d1f28");
  baseGrad.addColorStop(0.68, "#163544");
  baseGrad.addColorStop(0.85, "#4d7d90");
  baseGrad.addColorStop(1, "#a7c6d3");
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Left cyan-steel studio softbox
  const cyanLeft = ctx.createRadialGradient(210, 175, 10, 210, 175, 290);
  cyanLeft.addColorStop(0, "rgba(255, 255, 255, 1)");
  cyanLeft.addColorStop(0.35, "rgba(205, 232, 242, 0.95)");
  cyanLeft.addColorStop(0.72, "rgba(88, 138, 158, 0.55)");
  cyanLeft.addColorStop(1, "rgba(13, 31, 40, 0)");
  ctx.fillStyle = cyanLeft;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Lower-right warm copper / terracotta bounce reflection
  const copperRight = ctx.createRadialGradient(810, 355, 15, 810, 355, 260);
  copperRight.addColorStop(0, "rgba(235, 172, 136, 1)");
  copperRight.addColorStop(0.42, "rgba(192, 126, 92, 0.85)");
  copperRight.addColorStop(0.76, "rgba(96, 50, 32, 0.45)");
  copperRight.addColorStop(1, "rgba(13, 31, 40, 0)");
  ctx.fillStyle = copperRight;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Razor-sharp studio key-light strips for liquid-mercury specular highlights
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(40, 28, 480, 34);
  ctx.fillRect(540, 56, 420, 26);
  ctx.fillRect(100, 224, 320, 14);
  ctx.fillRect(600, 256, 340, 12);

  // Crisp negative-fill strips for metallic edge definition
  ctx.fillStyle = "#08141a";
  ctx.fillRect(0, 114, 1024, 24);
  ctx.fillRect(0, 308, 1024, 22);

  const rawTex = new THREE.CanvasTexture(canvas);
  rawTex.mapping = THREE.EquirectangularReflectionMapping;
  rawTex.colorSpace = THREE.SRGBColorSpace;

  const pmrem = new THREE.PMREMGenerator(renderer);
  pmrem.compileEquirectangularShader();
  const envRT = pmrem.fromEquirectangular(rawTex);
  rawTex.dispose();
  pmrem.dispose();

  return envRT.texture;
}

export function StellarChrome3D({
  variant = "hero-ribbon",
  className = "",
}: StellarChrome3DProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const width = container.clientWidth || 800;
    const height = container.clientHeight || 600;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, variant === "hero-ribbon" ? 7.4 : 6.8);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setClearColor(0x000000, 0);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.background = "transparent";
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.42;
    container.appendChild(renderer.domElement);

    const envTexture = createStudioEnvTexture(renderer);
    scene.environment = envTexture;

    // Studio key, icy cyan rim, and warm copper lower-right bounce lights
    const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
    keyLight.position.set(-5, 6, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x7ba6b8, 2.2);
    rimLight.position.set(5, 3, 4);
    scene.add(rimLight);

    const copperBounce = new THREE.PointLight(0xe09a75, 4.0, 24);
    copperBounce.position.set(4.5, -3.5, 3.2);
    scene.add(copperBounce);

    const chromeMaterial = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#f0f6f9"),
      metalness: 0.96,
      roughness: 0.055,
      clearcoat: 1.0,
      clearcoatRoughness: 0.02,
      iridescence: 0.38,
      iridescenceIOR: 1.34,
      reflectivity: 1.0,
      envMapIntensity: 2.35,
    });

    const group = new THREE.Group();
    scene.add(group);

    let basePositions: Float32Array | null = null;
    let morphGeometry: THREE.BufferGeometry | null = null;
    let secondaryGeometry: THREE.BufferGeometry | null = null;

    if (variant === "hero-ribbon") {
      // Volumetric liquid-chrome hero wave: sweeps down left edge, thickens across bottom, rises right
      const mainCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-6.2, 4.3, -0.8),
        new THREE.Vector3(-5.1, 1.4, 0.35),
        new THREE.Vector3(-4.0, -1.7, 1.0),
        new THREE.Vector3(-1.3, -2.85, 1.2),
        new THREE.Vector3(2.4, -2.55, 0.75),
        new THREE.Vector3(5.6, -0.75, -0.1),
        new THREE.Vector3(7.8, 1.2, -1.2),
      ]);

      const tubeGeo = new THREE.TubeGeometry(mainCurve, 200, 1.15, 48, false);
      const pos = tubeGeo.attributes.position;
      basePositions = new Float32Array(pos.array.length);

      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i);
        const y = pos.getY(i);
        const z = pos.getZ(i);
        // Sculpt organic liquid-mercury pinch & flare along the wave
        const organic = 1 + 0.28 * Math.sin(x * 0.7 + y * 0.45);
        pos.setXYZ(i, x, y, z * 0.65 * organic);
      }
      tubeGeo.computeVertexNormals();
      basePositions.set(pos.array);
      morphGeometry = tubeGeo;

      const mainWaveMesh = new THREE.Mesh(tubeGeo, chromeMaterial);
      group.add(mainWaveMesh);

      // Secondary sweeping chrome crest on the upper-left & lower-right edge
      const crestCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-5.2, 4.1, 0.1),
        new THREE.Vector3(-4.4, 1.1, 1.15),
        new THREE.Vector3(-3.3, -1.55, 1.6),
        new THREE.Vector3(-0.6, -2.4, 1.75),
        new THREE.Vector3(2.9, -2.05, 1.3),
        new THREE.Vector3(6.4, -0.1, 0.3),
      ]);
      const crestGeo = new THREE.TubeGeometry(crestCurve, 160, 0.22, 28, false);
      secondaryGeometry = crestGeo;
      const crestMesh = new THREE.Mesh(crestGeo, chromeMaterial);
      group.add(crestMesh);
    } else {
      // High-fashion twisted liquid-chrome sculpture sized cleanly inside frustum (no clipping)
      const knotGeo = new THREE.TorusKnotGeometry(0.92, 0.34, 240, 48, 2, 3);
      const pos = knotGeo.attributes.position;
      basePositions = new Float32Array(pos.array.length);
      basePositions.set(pos.array);
      morphGeometry = knotGeo;

      const sculptureMesh = new THREE.Mesh(knotGeo, chromeMaterial);
      group.add(sculptureMesh);
    }

    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    let scrollProgress = 0;

    const onPointerMove = (e: PointerEvent) => {
      pointer.targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      const maxScroll = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
      scrollProgress = window.scrollY / maxScroll;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    let isVisible = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    observer.observe(container);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 800;
      const h = container.clientHeight || 600;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!isVisible) return;

      const t = prefersReducedMotion ? 0 : clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.045;
      pointer.y += (pointer.targetY - pointer.y) * 0.045;

      if (variant === "hero-ribbon") {
        if (morphGeometry && basePositions && !prefersReducedMotion) {
          const pos = morphGeometry.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const bx = basePositions[i * 3];
            const by = basePositions[i * 3 + 1];
            const bz = basePositions[i * 3 + 2];
            const ripple =
              Math.sin(bx * 0.55 + t * 0.75) * 0.08 +
              Math.cos(by * 0.65 + t * 0.55) * 0.05;
            pos.setXYZ(i, bx, by + ripple, bz + ripple * 0.65);
          }
          pos.needsUpdate = true;
          morphGeometry.computeVertexNormals();
        }

        group.rotation.y = pointer.x * 0.08 + scrollProgress * 0.35;
        group.rotation.x = -pointer.y * 0.05 + scrollProgress * 0.16;
        group.position.y = Math.sin(t * 0.55) * 0.06 - scrollProgress * 0.45;
      } else {
        if (morphGeometry && basePositions && !prefersReducedMotion) {
          const pos = morphGeometry.attributes.position;
          for (let i = 0; i < pos.count; i++) {
            const bx = basePositions[i * 3];
            const by = basePositions[i * 3 + 1];
            const bz = basePositions[i * 3 + 2];

            const flow =
              Math.sin(bx * 1.45 + t * 0.95) * Math.cos(by * 1.35 + t * 0.75) * 0.15 +
              Math.sin(bz * 1.75 - t * 0.8) * 0.07;
            const scale = 1 + flow;
            pos.setXYZ(i, bx * scale, by * scale, bz * scale);
          }
          pos.needsUpdate = true;
          morphGeometry.computeVertexNormals();
        }

        group.rotation.y = t * 0.34 + pointer.x * 0.35 + scrollProgress * 3.8;
        group.rotation.x = Math.sin(t * 0.4) * 0.28 + pointer.y * 0.25 + scrollProgress * 1.3;
        group.position.y = Math.sin(t * 0.85) * 0.12;
      }

      renderer.render(scene, camera);
    };

    renderer.render(scene, camera);
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(animate);
    }

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      if (morphGeometry) morphGeometry.dispose();
      if (secondaryGeometry) secondaryGeometry.dispose();
      chromeMaterial.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [variant]);

  return (
    <div
      ref={containerRef}
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    />
  );
}
