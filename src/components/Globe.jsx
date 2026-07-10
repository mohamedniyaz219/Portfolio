import { useEffect, useRef, useCallback, useState } from "react";
import createGlobe from "cobe";

const defaultMarkers = [
  { id: "india", location: [20.59, 78.96], label: "India" },
  { id: "uae", location: [23.42, 53.85], label: "UAE" },
  { id: "us", location: [37.09, -95.71], label: "US" },
  { id: "saudi", location: [23.89, 45.08], label: "Saudi Arabia" },
];

const defaultArcs = [
  { id: "arc-india-uae", from: [20.59, 78.96], to: [23.42, 53.85] },
  { id: "arc-india-us", from: [20.59, 78.96], to: [37.09, -95.71] },
  { id: "arc-uae-us", from: [23.42, 53.85], to: [37.09, -95.71] },
  { id: "arc-india-saudi", from: [20.59, 78.96], to: [23.89, 45.08] },
  { id: "arc-saudi-us", from: [23.89, 45.08], to: [37.09, -95.71] },
];

export default function Globe({
  markers = defaultMarkers,
  arcs = defaultArcs,
  className = "",
  speed = 0.002,
}) {
  const canvasRef = useRef(null);
  const pointerInteracting = useRef(null);
  const dragOffset = useRef({ phi: 0, theta: 0 });
  const phiOffsetRef = useRef(0);
  const thetaOffsetRef = useRef(0);
  const isPausedRef = useRef(false);
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  // Observe theme changes on html element
  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setIsDarkTheme(!isLight);

    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === "class") {
          const isLightNow = document.documentElement.classList.contains("light");
          setIsDarkTheme(!isLightNow);
        }
      });
    });

    observer.observe(document.documentElement, { attributes: true });
    return () => observer.disconnect();
  }, []);

  const handlePointerDown = useCallback((e) => {
    pointerInteracting.current = { x: e.clientX, y: e.clientY };
    if (canvasRef.current) canvasRef.current.style.cursor = "grabbing";
    isPausedRef.current = true;
  }, []);

  const handlePointerUp = useCallback(() => {
    if (pointerInteracting.current !== null) {
      phiOffsetRef.current += dragOffset.current.phi;
      thetaOffsetRef.current += dragOffset.current.theta;
      dragOffset.current = { phi: 0, theta: 0 };
    }
    pointerInteracting.current = null;
    if (canvasRef.current) canvasRef.current.style.cursor = "grab";
    isPausedRef.current = false;
  }, []);

  useEffect(() => {
    const handlePointerMove = (e) => {
      if (pointerInteracting.current !== null) {
        dragOffset.current = {
          phi: (e.clientX - pointerInteracting.current.x) / 300,
          theta: (e.clientY - pointerInteracting.current.y) / 1000,
        };
      }
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [handlePointerUp]);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    let globe = null;
    let animationId;
    let phi = 0;

    function init() {
      const width = canvas.offsetWidth;
      if (width === 0 || globe) return;

      globe = createGlobe(canvas, {
        devicePixelRatio: Math.min(window.devicePixelRatio || 1, 2),
        width,
        height: width,
        phi: 0.6,
        theta: 0.25,
        dark: isDarkTheme ? 1 : 0,
        diffuse: 1.2,
        mapSamples: 16000,
        mapBrightness: 6,
        baseColor: isDarkTheme ? [0.15, 0.15, 0.15] : [0.9, 0.9, 0.9],
        markerColor: isDarkTheme ? [0.9, 0.9, 0.9] : [0.1, 0.1, 0.1],
        glowColor: isDarkTheme ? [0.08, 0.08, 0.08] : [0.95, 0.95, 0.95],
        markerElevation: 0.03,
        markers: markers.map((m) => ({
          location: m.location,
          size: 0.06,
        })),
        onRender: () => {},
      });

      function animate() {
        if (!isPausedRef.current) phi += speed;
        globe.update({
          phi: phi + phiOffsetRef.current + dragOffset.current.phi,
          theta: 0.25 + thetaOffsetRef.current + dragOffset.current.theta,
        });
        animationId = requestAnimationFrame(animate);
      }
      animate();
      setTimeout(() => canvas && (canvas.style.opacity = "1"));
    }

    if (canvas.offsetWidth > 0) {
      init();
    } else {
      const ro = new ResizeObserver((entries) => {
        if (entries[0]?.contentRect.width > 0) {
          ro.disconnect();
          init();
        }
      });
      ro.observe(canvas);
    }

    return () => {
      if (animationId) cancelAnimationFrame(animationId);
      if (globe) globe.destroy();
    };
  }, [markers, arcs, speed, isDarkTheme]);

  return (
    <div
      className={`globe-wrapper ${className}`}
      style={{ position: "relative", aspectRatio: "1", userSelect: "none" }}
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        style={{
          width: "100%",
          height: "100%",
          cursor: "grab",
          opacity: 0,
          transition: "opacity 1.2s ease",
          borderRadius: "50%",
          touchAction: "none",
        }}
      />
    </div>
  );
}
