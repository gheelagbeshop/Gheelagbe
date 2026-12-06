
import { useEffect, useRef } from "react";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const outerRef = useRef(null);
  const labelRef = useRef(null);

  useEffect(() => {
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (!media.matches || reducedMotion.matches) return;

    const cursor = cursorRef.current;
    const ring = ringRef.current;
    const outer = outerRef.current;
    const label = labelRef.current;

    if (!cursor || !ring || !outer || !label) return;

    let mouseX = -100;
    let mouseY = -100;

    let ringX = mouseX;
    let ringY = mouseY;

    let outerX = mouseX;
    let outerY = mouseY;

    let animationFrame;

    const setPosition = (element, x, y) => {
      element.style.transform =
        `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`;
    };

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;

      outerX += (mouseX - outerX) * 0.09;
      outerY += (mouseY - outerY) * 0.09;

      setPosition(cursor, mouseX, mouseY);
      setPosition(ring, ringX, ringY);
      setPosition(outer, outerX, outerY);

      animationFrame = requestAnimationFrame(animate);
    };

    const handlePointerMove = (event) => {
      if (event.pointerType !== "mouse") return;

      mouseX = event.clientX;
      mouseY = event.clientY;

      cursor.classList.add("cursor-visible");
      ring.classList.add("cursor-visible");
      outer.classList.add("cursor-visible");

      const target = event.target;

      if (!(target instanceof Element)) return;

      const interactive = target.closest(
        'a, button, [role="button"], input, select, textarea, [data-cursor="hover"]'
      );

      if (interactive) {
        ring.classList.add("cursor-hover");
        outer.classList.add("cursor-hover");

        const customText = interactive.getAttribute("data-cursor-text");

        const text = customText ||
          (interactive.matches("a") ? "VIEW" : "CLICK");

        label.textContent = text;
        ring.classList.add("cursor-label-visible");
      } else {
        ring.classList.remove("cursor-hover", "cursor-label-visible");
        outer.classList.remove("cursor-hover");
        label.textContent = "";
      }
    };

    const handlePointerDown = () => {
      ring.classList.add("cursor-click");
      cursor.classList.add("cursor-click");
    };

    const handlePointerUp = () => {
      ring.classList.remove("cursor-click");
      cursor.classList.remove("cursor-click");
    };

    const handlePointerLeave = () => {
      cursor.classList.remove("cursor-visible");
      ring.classList.remove("cursor-visible");
      outer.classList.remove("cursor-visible");
    };

    const handlePointerEnter = () => {
      cursor.classList.add("cursor-visible");
      ring.classList.add("cursor-visible");
      outer.classList.add("cursor-visible");
    };

    document.documentElement.classList.add(
      "gheelagbe-custom-cursor"
    );

    animationFrame = requestAnimationFrame(animate);

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    document.addEventListener("pointerleave", handlePointerLeave);
    document.addEventListener("pointerenter", handlePointerEnter);

    return () => {
      cancelAnimationFrame(animationFrame);

      document.documentElement.classList.remove(
        "gheelagbe-custom-cursor"
      );

      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.removeEventListener("pointerleave", handlePointerLeave);
      document.removeEventListener("pointerenter", handlePointerEnter);
    };
  }, []);

  return (
    <>
      {/* Outer trailing glow */}
      <div
        ref={outerRef}
        className="custom-cursor-outer"
        aria-hidden="true"
      />

      {/* Main animated ring */}
      <div
        ref={ringRef}
        className="custom-cursor-ring"
        aria-hidden="true"
      >
        <span ref={labelRef} className="custom-cursor-label" />
      </div>

      {/* Center gold dot */}
      <div
        ref={cursorRef}
        className="custom-cursor-dot"
        aria-hidden="true"
      />
    </>
  );
};

export default CustomCursor;
