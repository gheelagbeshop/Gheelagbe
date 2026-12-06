
import { useEffect, useRef } from "react";

const CustomCursor = () => {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    const isDesktop = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    );

    if (!isDesktop.matches) return;

    const cursor = cursorRef.current;
    const ring = ringRef.current;

    if (!cursor || !ring) return;

    document.documentElement.classList.add(
      "gheelagbe-custom-cursor"
    );

    const handlePointerMove = (event) => {
      if (event.pointerType !== "mouse") return;

      const { clientX, clientY } = event;

      cursor.style.transform =
        `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;

      ring.style.transform =
        `translate3d(${clientX}px, ${clientY}px, 0) translate(-50%, -50%)`;
    };

    const handlePointerOver = (event) => {
      const target = event.target;

      if (
        target instanceof Element &&
        target.closest(
          'a, button, [role="button"], input, select, textarea, label'
        )
      ) {
        ring.classList.add("cursor-hover");
      } else {
        ring.classList.remove("cursor-hover");
      }
    };

    const handlePointerDown = () => {
      ring.classList.add("cursor-click");
    };

    const handlePointerUp = () => {
      ring.classList.remove("cursor-click");
    };

    const handleWindowBlur = () => {
      ring.style.opacity = "0";
      cursor.style.opacity = "0";
    };

    const handleWindowFocus = () => {
      ring.style.opacity = "1";
      cursor.style.opacity = "1";
    };

    window.addEventListener("pointermove", handlePointerMove);
    document.addEventListener("pointerover", handlePointerOver);
    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("pointerup", handlePointerUp);
    window.addEventListener("blur", handleWindowBlur);
    window.addEventListener("focus", handleWindowFocus);

    return () => {
      document.documentElement.classList.remove(
        "gheelagbe-custom-cursor"
      );

      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("blur", handleWindowBlur);
      window.removeEventListener("focus", handleWindowFocus);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className="custom-cursor-ring"
        aria-hidden="true"
      />

      <div
        ref={cursorRef}
        className="custom-cursor-dot"
        aria-hidden="true"
      />
    </>
  );
};

export default CustomCursor;
