import React, { useRef, useEffect } from "react";

export default function AvatarCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgOverlayRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const imgOverlay = imgOverlayRef.current;
    if (!container || !canvas || !imgOverlay) return;

    const mainCtx = canvas.getContext("2d");
    if (!mainCtx) return;

    // Use a low-resolution mask scale of 15% for optimal calculation speed and liquid smoothing
    const MASK_SCALE = 0.15;
    const maskCanvas = document.createElement("canvas");
    const maskCtx = maskCanvas.getContext("2d");

    // Initialize 7 blobs with varying parameters to make them trail and pinch organically
    interface Blob {
      x: number;
      y: number;
      vx: number;
      vy: number;
      radius: number;
      stiffness: number;
      damping: number;
      lagFactor: number;
    }

    const blobs: Blob[] = [
      { x: 0, y: 0, vx: 0, vy: 0, radius: 105, stiffness: 0.10, damping: 0.78, lagFactor: 1.0 },
      { x: 0, y: 0, vx: 0, vy: 0, radius: 90,  stiffness: 0.08, damping: 0.82, lagFactor: 1.4 },
      { x: 0, y: 0, vx: 0, vy: 0, radius: 80,  stiffness: 0.11, damping: 0.74, lagFactor: 1.9 },
      { x: 0, y: 0, vx: 0, vy: 0, radius: 95,  stiffness: 0.06, damping: 0.86, lagFactor: 2.3 },
      { x: 0, y: 0, vx: 0, vy: 0, radius: 75,  stiffness: 0.09, damping: 0.80, lagFactor: 2.8 },
      { x: 0, y: 0, vx: 0, vy: 0, radius: 65,  stiffness: 0.05, damping: 0.88, lagFactor: 3.3 },
      { x: 0, y: 0, vx: 0, vy: 0, radius: 60,  stiffness: 0.07, damping: 0.83, lagFactor: 3.6 },
    ];

    let targetX = 0;
    let targetY = 0;
    let targetScale = 0;
    let currentScale = 0;
    let hasInteracted = false;

    // Check device type
    const isTouchDevice =
      typeof window !== "undefined" &&
      ("ontouchstart" in window || navigator.maxTouchPoints > 0);

    const updateTarget = (clientX: number, clientY: number) => {
      const rect = container.getBoundingClientRect();
      targetX = clientX - rect.left;
      targetY = clientY - rect.top;

      if (!hasInteracted) {
        // Snap blobs on initial entry so they don't slide across the screen
        blobs.forEach((b) => {
          b.x = targetX;
          b.y = targetY;
          b.vx = 0;
          b.vy = 0;
        });
        hasInteracted = true;
      }
      targetScale = 1.0;
    };

    const handleReset = () => {
      targetScale = 0.0;
    };

    const onMouseMove = (e: MouseEvent) => {
      updateTarget(e.clientX, e.clientY);
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        updateTarget(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches && e.touches[0]) {
        updateTarget(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onTouchEnd = () => {
      handleReset();
    };

    if (!isTouchDevice) {
      container.addEventListener("mousemove", onMouseMove);
      container.addEventListener("mouseleave", handleReset);
    } else {
      container.addEventListener("touchstart", onTouchStart, { passive: true });
      container.addEventListener("touchmove", onTouchMove, { passive: true });
      container.addEventListener("touchend", onTouchEnd);
    }

    let animationId: number;

    const render = () => {
      const rect = container.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;

      if (width > 0 && height > 0) {
        // Handle canvas resize dynamically
        if (canvas.width !== width || canvas.height !== height) {
          canvas.width = width;
          canvas.height = height;
        }

        const maskWidth = Math.floor(width * MASK_SCALE);
        const maskHeight = Math.floor(height * MASK_SCALE);

        if (maskCanvas.width !== maskWidth || maskCanvas.height !== maskHeight) {
          maskCanvas.width = maskWidth;
          maskCanvas.height = maskHeight;
        }

        // Smoothly scale up or collapse blobs depending on active state
        currentScale += (targetScale - currentScale) * 0.08;

        // Apply spring physics
        blobs.forEach((b) => {
          const ax = ((targetX - b.x) * b.stiffness) / b.lagFactor;
          const ay = ((targetY - b.y) * b.stiffness) / b.lagFactor;
          b.vx = (b.vx + ax) * b.damping;
          b.vy = (b.vy + ay) * b.damping;
          b.x += b.vx;
          b.y += b.vy;
        });

        // Inter-blob repulsion for beautiful organic lava-lamp separation
        for (let i = 0; i < blobs.length; i++) {
          for (let j = i + 1; j < blobs.length; j++) {
            const bA = blobs[i];
            const bB = blobs[j];
            const dx = bB.x - bA.x;
            const dy = bB.y - bA.y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            const sizeA = bA.radius * currentScale;
            const sizeB = bB.radius * currentScale;
            const minDist = (sizeA + sizeB) * 0.4;

            if (dist < minDist) {
              if (dist > 0.01) {
                const overlap = minDist - dist;
                const force = overlap * 0.08; // Gentle push multiplier
                const pushX = (dx / dist) * force;
                const pushY = (dy / dist) * force;

                bA.vx -= pushX;
                bA.vy -= pushY;
                bB.vx += pushX;
                bB.vy += pushY;
              } else {
                // If perfectly overlapping, push in random directions
                const angle = Math.random() * Math.PI * 2;
                const force = 1.0;
                bA.vx -= Math.cos(angle) * force;
                bA.vy -= Math.sin(angle) * force;
                bB.vx += Math.cos(angle) * force;
                bB.vy += Math.sin(angle) * force;
              }
            }
          }
        }

        // Render masked image on main canvas if scale is active
        if (currentScale > 0.005 && maskCtx && maskWidth > 0 && maskHeight > 0) {
          // Precalculate squared radii for high-speed computation inside pixel loop
          const activeBlobs = blobs.map((b) => {
            const r = b.radius * currentScale;
            return {
              x: b.x,
              y: b.y,
              rSq: r * r,
            };
          });

          const imgData = maskCtx.createImageData(maskWidth, maskHeight);
          const data = imgData.data;

          for (let y = 0; y < maskHeight; y++) {
            const mainY = y / MASK_SCALE;
            for (let x = 0; x < maskWidth; x++) {
              const mainX = x / MASK_SCALE;

              let sum = 0;
              for (let i = 0; i < activeBlobs.length; i++) {
                const ab = activeBlobs[i];
                const dx = mainX - ab.x;
                const dy = mainY - ab.y;
                const d2 = dx * dx + dy * dy;

                if (d2 > 0.1) {
                  sum += ab.rSq / d2;
                }
              }

              // Smoothstep on threshold 1.0 (ranges from 0.75 to 1.25 for liquid boundary)
              const t = (sum - 0.75) / 0.50;
              const clamped = Math.max(0, Math.min(1, t));
              const alpha = clamped * clamped * (3 - 2 * clamped);

              const idx = (y * maskWidth + x) * 4;
              data[idx] = 255;
              data[idx + 1] = 255;
              data[idx + 2] = 255;
              data[idx + 3] = Math.floor(alpha * 255);
            }
          }
          maskCtx.putImageData(imgData, 0, 0);

          // Render active/smiling portrait layer masked by the upscaled metaballs
          mainCtx.clearRect(0, 0, width, height);
          
          if (imgOverlay.complete && imgOverlay.naturalWidth > 0) {
            const imgRatio = imgOverlay.naturalWidth / imgOverlay.naturalHeight;
            const containerRatio = width / height;
            let drawX = 0;
            let drawY = 0;
            let drawWidth = width;
            let drawHeight = height;

            if (containerRatio > imgRatio) {
              drawHeight = width / imgRatio;
              drawY = (height - drawHeight) / 2;
            } else {
              drawWidth = height * imgRatio;
              drawX = (width - drawWidth) / 2;
            }

            mainCtx.drawImage(imgOverlay, drawX, drawY, drawWidth, drawHeight);
            
            // Mask image with the low-res upscaled canvas
            mainCtx.globalCompositeOperation = "destination-in";
            mainCtx.drawImage(maskCanvas, 0, 0, width, height);
            mainCtx.globalCompositeOperation = "source-over";
          }
        } else {
          mainCtx.clearRect(0, 0, width, height);
        }
      }

      animationId = requestAnimationFrame(render);
    };

    // Begin render frame loop
    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      if (!isTouchDevice) {
        container.removeEventListener("mousemove", onMouseMove);
        container.removeEventListener("mouseleave", handleReset);
      } else {
        container.removeEventListener("touchstart", onTouchStart);
        container.removeEventListener("touchmove", onTouchMove);
        container.removeEventListener("touchend", onTouchEnd);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="lens-reveal-container w-full h-full relative overflow-hidden cursor-crosshair select-none bg-slate-950 group"
    >
      {/* Neutral Portrait (base layer, always visible) */}
      <img
        src="https://lh3.googleusercontent.com/d/1yj2N70l_inwTtpQ5egl17wM1CKPsqsXx"
        crossOrigin="anonymous"
        alt="Bankole Olaoluwa Neutral"
        className="img-base absolute top-0 left-0 w-full h-full object-cover pointer-events-none filter grayscale-[0.2] contrast-[1.05]"
        referrerPolicy="no-referrer"
      />

      {/* Smiling Portrait (drawn onto canvas dynamically, kept hidden in DOM) */}
      <img
        ref={imgOverlayRef}
        src="https://lh3.googleusercontent.com/d/1R5Yodqa0utrQ2LgkoHNMP_1nLbXzC_8i"
        crossOrigin="anonymous"
        alt="Bankole Olaoluwa Smiling"
        className="hidden"
        referrerPolicy="no-referrer"
      />

      {/* Interactive Liquid Masking Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none"
      />

      {/* High-fidelity branding overlay badge */}
      <div className="absolute bottom-6 right-6 z-10 bg-gold-brand text-black px-4 py-1.5 rounded-full font-mono text-xs font-bold tracking-wider shadow-lg select-none">
        MIVA UNDERGRAD
      </div>
    </div>
  );
}
