"use client";

import { useEffect, useRef } from "react";

/**
 * Global minimal custom cursor that smoothly tracks mouse movement
 * across all pages, sections, and scroll positions without hover triggers.
 */
export function CustomCursor() {
  const containerRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const rootEl = document.documentElement;
    const container = containerRef.current;
    const dotEl = dotRef.current;
    const trailEl = trailRef.current;
    const ringEl = ringRef.current;

    if (!container || !dotEl || !trailEl || !ringEl) return;

    let rafId = 0;
    let lastFrameTime = 0;
    let isVisible = false;
    let isEnabled = finePointerQuery.matches && !reducedMotionQuery.matches;

    const target = { x: -100, y: -100 };
    const dotPos = { x: -100, y: -100 };
    const trailPos = { x: -100, y: -100 };
    const ringPos = { x: -100, y: -100 };

    const setVisibility = (visible: boolean) => {
      if (isVisible === visible) return;
      isVisible = visible;
      container.style.opacity = visible ? "1" : "0";
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      lastFrameTime = 0;
    };

    const applyPosition = (el: HTMLDivElement, x: number, y: number) => {
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0) translate3d(-50%, -50%, 0)`;
    };

    const tick = (timestamp: number) => {
      if (!isEnabled || !isVisible) {
        stopLoop();
        return;
      }

      const dt = lastFrameTime ? Math.min(timestamp - lastFrameTime, 48) : 16.667;
      lastFrameTime = timestamp;
      const frameScale = dt / 16.667;

      const dotEase = 1 - Math.pow(1 - 0.45, frameScale);
      const trailEase = 1 - Math.pow(1 - 0.24, frameScale);
      const ringEase = 1 - Math.pow(1 - 0.14, frameScale);

      dotPos.x += (target.x - dotPos.x) * dotEase;
      dotPos.y += (target.y - dotPos.y) * dotEase;

      trailPos.x += (target.x - trailPos.x) * trailEase;
      trailPos.y += (target.y - trailPos.y) * trailEase;

      ringPos.x += (target.x - ringPos.x) * ringEase;
      ringPos.y += (target.y - ringPos.y) * ringEase;

      applyPosition(dotEl, dotPos.x, dotPos.y);
      applyPosition(trailEl, trailPos.x, trailPos.y);
      applyPosition(ringEl, ringPos.x, ringPos.y);

      const settled =
        Math.abs(target.x - dotPos.x) < 0.05 &&
        Math.abs(target.y - dotPos.y) < 0.05 &&
        Math.abs(target.x - trailPos.x) < 0.05 &&
        Math.abs(target.y - trailPos.y) < 0.05 &&
        Math.abs(target.x - ringPos.x) < 0.05 &&
        Math.abs(target.y - ringPos.y) < 0.05;

      if (settled) {
        applyPosition(dotEl, target.x, target.y);
        applyPosition(trailEl, target.x, target.y);
        applyPosition(ringEl, target.x, target.y);
        stopLoop();
        return;
      }

      rafId = requestAnimationFrame(tick);
    };

    const startLoop = () => {
      if (!rafId && isEnabled && isVisible) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const syncCursorAvailability = () => {
      isEnabled = finePointerQuery.matches && !reducedMotionQuery.matches;
      if (isEnabled) {
        rootEl.classList.add("custom-cursor-active");
      } else {
        rootEl.classList.remove("custom-cursor-active");
        setVisibility(false);
        stopLoop();
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isEnabled) return;
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") {
        setVisibility(false);
        stopLoop();
        return;
      }

      // Snap positions on initial appearance so cursor never flies in from offscreen
      if (!isVisible) {
        dotPos.x = trailPos.x = ringPos.x = e.clientX;
        dotPos.y = trailPos.y = ringPos.y = e.clientY;
        applyPosition(dotEl, e.clientX, e.clientY);
        applyPosition(trailEl, e.clientX, e.clientY);
        applyPosition(ringEl, e.clientX, e.clientY);
      }

      target.x = e.clientX;
      target.y = e.clientY;
      setVisibility(true);
      startLoop();
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        setVisibility(false);
        stopLoop();
      }
    };

    const handlePointerOut = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        setVisibility(false);
        stopLoop();
      }
    };

    const handleVisibilityOrBlur = () => {
      setVisibility(false);
      stopLoop();
    };

    syncCursorAvailability();

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("blur", handleVisibilityOrBlur);
    document.addEventListener("mouseleave", handleVisibilityOrBlur);
    document.addEventListener("mouseout", handlePointerOut);
    finePointerQuery.addEventListener("change", syncCursorAvailability);
    reducedMotionQuery.addEventListener("change", syncCursorAvailability);

    return () => {
      stopLoop();
      rootEl.classList.remove("custom-cursor-active");
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("blur", handleVisibilityOrBlur);
      document.removeEventListener("mouseleave", handleVisibilityOrBlur);
      document.removeEventListener("mouseout", handlePointerOut);
      finePointerQuery.removeEventListener("change", syncCursorAvailability);
      reducedMotionQuery.removeEventListener("change", syncCursorAvailability);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden opacity-0 transition-opacity duration-200"
    >
      <div ref={ringRef} className="vionsys-cursor-ring" />
      <div ref={trailRef} className="vionsys-cursor-trail" />
      <div ref={dotRef} className="vionsys-cursor-dot" />
    </div>
  );
}
