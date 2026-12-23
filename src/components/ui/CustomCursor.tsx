import { useEffect, useRef, useState } from "react";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null);
  const ringRef = useRef<HTMLDivElement | null>(null);
  const labelRef = useRef<HTMLSpanElement | null>(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [pressed, setPressed] = useState(false);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    let targetX = -100;
    let targetY = -100;
    let ringX = -100;
    let ringY = -100;
    let rafId = 0;

    const handleMove = (e: PointerEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
      }

      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const interactiveEl = target?.closest(
        "a, button, [role='button'], input, textarea, select"
      );

      if (cursorEl) {
        setLabel(cursorEl.dataset.cursor || "");
        setActive(true);
      } else if (interactiveEl) {
        setLabel("");
        setActive(true);
      } else {
        setLabel("");
        setActive(false);
      }
    };

    const handleDown = () => setPressed(true);
    const handleUp = () => setPressed(false);
    const handleLeave = () => {
      targetX = -100;
      targetY = -100;
    };

    const tick = () => {
      ringX += (targetX - ringX) * 0.16;
      ringY += (targetY - ringY) * 0.16;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerdown", handleDown);
    window.addEventListener("pointerup", handleUp);
    document.addEventListener("mouseleave", handleLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerdown", handleDown);
      window.removeEventListener("pointerup", handleUp);
      document.removeEventListener("mouseleave", handleLeave);
    };
  }, []);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100]">
      {/* Precision inner dot */}
      <div
        ref={dotRef}
        className="fixed top-0 left-0 rounded-full bg-[#FF5733] shadow-[0_0_8px_#FF5733] transition-opacity duration-150"
        style={{
          width: active && label ? 0 : 6,
          height: active && label ? 0 : 6,
          opacity: active && label ? 0 : 1,
        }}
      />
      {/* Spring physics outer ring / label pill */}
      <div
        ref={ringRef}
        className="fixed top-0 left-0 flex items-center justify-center rounded-full border transition-[width,height,background-color,border-color] duration-200 ease-out"
        style={{
          width: label ? 80 : active ? 42 : 28,
          height: label ? 28 : active ? 42 : 28,
          backgroundColor: label
            ? "rgba(255, 87, 51, 0.94)"
            : active
            ? "rgba(0, 240, 255, 0.08)"
            : "rgba(244, 244, 246, 0)",
          borderColor: label
            ? "#FF5733"
            : active
            ? "rgba(0, 240, 255, 0.72)"
            : "rgba(244, 244, 246, 0.32)",
          scale: pressed ? "0.88" : "1",
        }}
      >
        <span
          ref={labelRef}
          className="font-mono-tech text-[10px] font-semibold tracking-[0.14em] uppercase text-[#070709]"
        >
          {label}
        </span>
      </div>
    </div>
  );
}
