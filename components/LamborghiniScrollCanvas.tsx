"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import { MotionValue } from "framer-motion";

interface LamborghiniScrollCanvasProps {
  scrollYProgress: MotionValue<number>;
  totalFrames: number;
  imageFolderPath: string;
}

export const LamborghiniScrollCanvas: React.FC<LamborghiniScrollCanvasProps> = ({
  scrollYProgress,
  totalFrames = 240,
  imageFolderPath = "/images/lamborghini-sequence",
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentRenderedFrameRef = useRef<number>(-1);
  const targetFrameRef = useRef<number>(0);
  const redrawRef = useRef<() => void>(() => {});
  const animationFrameIdRef = useRef<number | null>(null);

  const [imagesLoaded, setImagesLoaded] = useState<boolean>(false);
  const [firstFrameReady, setFirstFrameReady] = useState<boolean>(false);
  const [loadProgress, setLoadProgress] = useState<number>(0);

  // Preload all 240 frames
  useEffect(() => {
    let isCancelled = false;
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    // Expose the (partially filled) array immediately so frames can be drawn
    // as soon as they arrive instead of waiting for the full 6 MB sequence.
    imagesRef.current = loadedImages;

    // Normalize folder path ensuring no trailing slash
    const basePath = imageFolderPath.endsWith("/")
      ? imageFolderPath.slice(0, -1)
      : imageFolderPath;

    for (let i = 1; i <= totalFrames; i++) {
      const img = new Image();
      img.src = `${basePath}/${i}.jpg`;

      img.onload = () => {
        if (isCancelled) return;
        loadedCount++;
        setLoadProgress(Math.floor((loadedCount / totalFrames) * 100));
        if (loadedCount === 1) setFirstFrameReady(true);

        if (loadedCount === totalFrames) {
          setImagesLoaded(true);
        }

        requestAnimationFrame(() => redrawRef.current());
      };

      img.onerror = () => {
        if (isCancelled) return;
        // Even on error, increment count so app doesn't hang
        loadedCount++;
        setLoadProgress(Math.floor((loadedCount / totalFrames) * 100));
        if (loadedCount === 1) setFirstFrameReady(true);
        if (loadedCount === totalFrames) {
          setImagesLoaded(true);
        }
      };

      loadedImages.push(img);
    }

    return () => {
      isCancelled = true;
    };
  }, [totalFrames, imageFolderPath]);

  // Pick the closest decoded frame so the sequence never flashes blank while
  // the rest of the sequence is still streaming in.
  const resolveDrawableFrame = useCallback((frameIdx: number) => {
    const images = imagesRef.current;
    const isReadyFrame = (index: number) =>
      !!images[index] && images[index].complete && images[index].naturalWidth > 0;

    if (isReadyFrame(frameIdx)) return frameIdx;

    for (let distance = 1; distance < images.length; distance++) {
      if (isReadyFrame(frameIdx - distance)) return frameIdx - distance;
      if (isReadyFrame(frameIdx + distance)) return frameIdx + distance;
    }

    return -1;
  }, []);

  // High-DPI draw frame function with object-fit: contain
  const drawFrame = useCallback((frameIdx: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const drawableFrame = resolveDrawableFrame(frameIdx);
    if (drawableFrame < 0) return;
    const img = imagesRef.current[drawableFrame];
    if (!img) return;

    // Cap the backing-store scale so 3x/4x phone screens don't allocate
    // tens of megapixels per frame.
    const dpr =
      typeof window !== "undefined"
        ? Math.min(window.devicePixelRatio || 1, 2)
        : 1;
    const clientWidth = canvas.clientWidth;
    const clientHeight = canvas.clientHeight;

    // Ensure canvas internal bitmap matches scaled resolution
    if (
      canvas.width !== Math.round(clientWidth * dpr) ||
      canvas.height !== Math.round(clientHeight * dpr)
    ) {
      canvas.width = Math.round(clientWidth * dpr);
      canvas.height = Math.round(clientHeight * dpr);
    }

    // Reset transform & scale for devicePixelRatio
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.scale(dpr, dpr);

    // Clear canvas
    ctx.fillStyle = "#0B0B0B";
    ctx.fillRect(0, 0, clientWidth, clientHeight);

    // Object-fit: contain calculation
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canvasRatio = clientWidth / clientHeight;

    let drawWidth = clientWidth;
    let drawHeight = clientHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasRatio > imgRatio) {
      // Canvas is wider than image: fit height
      drawHeight = clientHeight;
      drawWidth = clientHeight * imgRatio;
      offsetX = (clientWidth - drawWidth) / 2;
    } else {
      // Canvas is taller than image: fit width
      drawWidth = clientWidth;
      drawHeight = clientWidth / imgRatio;
      offsetY = (clientHeight - drawHeight) / 2;
    }

    // Render frame
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);

    // Cinematic vignette effect on edges
    const gradient = ctx.createRadialGradient(
      clientWidth / 2,
      clientHeight / 2,
      Math.min(clientWidth, clientHeight) * 0.35,
      clientWidth / 2,
      clientHeight / 2,
      Math.max(clientWidth, clientHeight) * 0.75
    );
    gradient.addColorStop(0, "rgba(11, 11, 11, 0)");
    gradient.addColorStop(1, "rgba(11, 11, 11, 0.7)");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, clientWidth, clientHeight);

    currentRenderedFrameRef.current = drawableFrame;
  }, [resolveDrawableFrame]);

  // Sync with scrollYProgress without causing React re-renders
  useEffect(() => {
    if (!firstFrameReady) return;

    const updateFrame = () => {
      const progress = scrollYProgress.get();
      // Clamp progress between 0 and 1
      const clamped = Math.max(0, Math.min(1, progress));
      // Calculate target frame index (0 to totalFrames - 1)
      const targetIndex = Math.min(
        Math.floor(clamped * totalFrames),
        totalFrames - 1
      );

      targetFrameRef.current = targetIndex;

      if (targetIndex !== currentRenderedFrameRef.current) {
        drawFrame(targetIndex);
      }
    };

    // Let image onload handlers repaint the frame that is currently on screen.
    redrawRef.current = updateFrame;

    // Initial render
    updateFrame();

    // Subscribe to motion value changes
    const unsubscribe = scrollYProgress.on("change", () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      animationFrameIdRef.current = requestAnimationFrame(updateFrame);
    });

    // Resize listener for responsive canvas resizing
    const handleResize = () => {
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
      animationFrameIdRef.current = requestAnimationFrame(() => {
        currentRenderedFrameRef.current = -1;
        drawFrame(targetFrameRef.current);
      });
    };

    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      unsubscribe();
      window.removeEventListener("resize", handleResize);
      redrawRef.current = () => {};
      if (animationFrameIdRef.current) {
        cancelAnimationFrame(animationFrameIdRef.current);
      }
    };
  }, [firstFrameReady, scrollYProgress, totalFrames, drawFrame]);

  return (
    <div className="relative w-full h-full bg-lamborghini-black flex items-center justify-center overflow-hidden">
      {/* HTML5 Canvas */}
      <canvas
        ref={canvasRef}
        role="img"
        aria-label="Lamborghini Revuelto rotating 360-degree studio view"
        className="w-full h-full block object-contain z-0"
      />

      {/* Cinematic Ambient Glow behind the car */}
      <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(246,201,0,0.06)_0%,transparent_60%)]" />

      {/* Slim download indicator while the rest of the frames stream in */}
      {firstFrameReady && !imagesLoaded && (
        <div className="absolute top-0 left-0 right-0 h-[2px] z-20 pointer-events-none bg-white/5">
          <div
            className="h-full bg-lamborghini-yellow transition-[width] duration-200 ease-out"
            style={{ width: `${loadProgress}%` }}
          />
        </div>
      )}

      {/* Preloading HUD Overlay */}
      {!firstFrameReady && (
        <div
          role="status"
          aria-live="polite"
          className="absolute inset-0 z-30 bg-[#0B0B0B] flex flex-col items-center justify-center gap-6 p-6"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="font-orbitron text-xs sm:text-sm tracking-[0.35em] text-lamborghini-yellow font-bold uppercase animate-pulse">
              INITIALIZING TELEMETRY ENGINE
            </span>
            <span className="font-rajdhani text-sm tracking-[0.2em] text-neutral-400">
              SYNCHRONIZING 240 HIGH-DPI ROTATION FRAMES
            </span>
          </div>

          {/* Progress bar */}
          <div className="w-64 sm:w-80 h-1.5 bg-[#202020] relative overflow-hidden border border-[#303030]">
            <div
              className="h-full bg-lamborghini-yellow transition-all duration-150 ease-out box-glow-yellow-sm"
              style={{ width: `${loadProgress}%` }}
            />
          </div>

          <div className="font-orbitron text-xs tracking-[0.25em] text-white">
            {loadProgress}% <span className="text-neutral-500">LOADED</span>
          </div>
        </div>
      )}
    </div>
  );
};
