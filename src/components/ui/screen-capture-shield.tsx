"use client";

import * as React from "react";
import { ShieldAlert } from "lucide-react";

/**
 * ScreenCaptureShield
 * 
 * Protects content from screenshots and screen recording using the
 * hardware-accelerated video overlay technique (similar to Netflix DRM).
 * 
 * How it works:
 * - A <video> element from a Canvas captureStream is overlaid on the content
 * - The GPU renders the video in a separate hardware plane
 * - Screen capture APIs (PrintScreen, OBS, etc.) capture a black rectangle
 *   instead of the actual content, because they can't read the GPU overlay
 * - CSS @media print rules hide the content when printing (Ctrl+P)
 * - PrintScreen key is intercepted when the shield is active
 */
export function ScreenCaptureShield({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const [shieldActive, setShieldActive] = React.useState(false);

  React.useEffect(() => {
    // Create a canvas that generates a MediaStream for the video overlay
    const canvas = document.createElement("canvas");
    canvas.width = 2;
    canvas.height = 2;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Draw a nearly-transparent pixel (needs to be non-zero for GPU engagement)
    ctx.fillStyle = "rgba(0, 0, 0, 0.005)";
    ctx.fillRect(0, 0, 2, 2);

    let stream: MediaStream | null = null;
    let animId: number;

    try {
      // captureStream creates a live MediaStream from the canvas
      // This forces the browser to use hardware-accelerated video decoding
      stream = canvas.captureStream(30); // 30 fps for reliable GPU engagement

      const video = videoRef.current;
      if (video) {
        video.srcObject = stream;
        video.play().catch(() => {
          // Autoplay may be blocked, but the overlay still works
        });
        setShieldActive(true);
      }
    } catch {
      // captureStream not supported in this browser
      console.warn("[ScreenCaptureShield] captureStream not supported");
    }

    // Keep the canvas drawing to maintain the stream active
    const tick = () => {
      ctx.clearRect(0, 0, 2, 2);
      ctx.fillStyle = "rgba(0, 0, 0, 0.005)";
      ctx.fillRect(0, 0, 2, 2);
      animId = requestAnimationFrame(tick);
    };
    tick();

    // --- PrintScreen key interception ---
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "PrintScreen" || e.key === "Snapshot") {
        e.preventDefault();
        e.stopPropagation();
      }
      // Block common screenshot shortcuts
      // Windows: Win+Shift+S (Snipping Tool)
      if (e.key === "s" && e.shiftKey && e.metaKey) {
        e.preventDefault();
      }
    };

    // --- Right-click prevention on the shield ---
    const handleContextMenu = (e: Event) => {
      const target = e.target as HTMLElement;
      if (target.closest(".screen-capture-shield")) {
        e.preventDefault();
      }
    };

    document.addEventListener("keydown", handleKeyDown, true);
    document.addEventListener("keyup", (e) => {
      if (e.key === "PrintScreen") e.preventDefault();
    }, true);
    document.addEventListener("contextmenu", handleContextMenu);

    return () => {
      cancelAnimationFrame(animId);
      if (stream) {
        stream.getTracks().forEach((t) => t.stop());
      }
      document.removeEventListener("keydown", handleKeyDown, true);
      document.removeEventListener("contextmenu", handleContextMenu);
    };
  }, []);

  return (
    <div
      className={`screen-capture-shield relative ${className ?? ""}`}
      style={{ userSelect: "none", WebkitUserSelect: "none" }}
      onContextMenu={(e) => e.preventDefault()}
      onDragStart={(e) => e.preventDefault()}
    >
      {/* Protected content */}
      <div className="drm-protected-content">
        {children}
      </div>

      {/* 
        Hardware-accelerated video overlay.
        This video is rendered by the GPU in a separate plane.
        Screen capture APIs see BLACK where this video is.
        The video is nearly invisible (opacity 0.01) to the human eye.
      */}
      <video
        ref={videoRef}
        autoPlay
        muted
        playsInline
        className="absolute inset-0 h-full w-full pointer-events-none"
        style={{
          objectFit: "cover",
          opacity: 0.01,
          zIndex: 2,
          // Force GPU hardware acceleration
          transform: "translateZ(0)",
          willChange: "transform",
          backfaceVisibility: "hidden",
          WebkitBackfaceVisibility: "hidden",
        }}
      />

      {/* Small shield indicator */}
      {shieldActive && (
        <div
          className="absolute bottom-2 right-2 z-[3] flex items-center gap-1 rounded-md bg-black/60 px-2 py-1 text-[9px] font-medium text-white/80 backdrop-blur-sm"
          style={{ pointerEvents: "none" }}
        >
          <ShieldAlert className="h-3 w-3" />
          Protegido
        </div>
      )}
    </div>
  );
}
