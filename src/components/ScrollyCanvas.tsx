'use client';

import { useEffect, useRef, useState } from 'react';
import type { MotionValue } from 'framer-motion';

export default function ScrollyCanvas({ scrollProgress }: { scrollProgress: MotionValue<number> }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [progress, setProgress] = useState(0); 
  const frameCount = 120; // Exact count from directory

  // 1. Preload sequence completely before triggering render states
  useEffect(() => {
    let isCancelled = false;
    const loadedImages: HTMLImageElement[] = new Array(frameCount);
    let loadedCount = 0;

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      const frameIndex = i.toString().padStart(3, '0');
      img.src = `/sequence/frame_${frameIndex}_delay-0.066s.png`;
      
      img.onload = () => {
        if (isCancelled) return;
        loadedImages[i] = img;
        loadedCount++;
        setProgress(Math.round((loadedCount / frameCount) * 100));
        
        if (loadedCount === frameCount) {
          // Preloading complete
          setImages(loadedImages);
          setIsLoading(false);
        }
      };
      
      img.onerror = () => {
        if (isCancelled) return;
        loadedCount++; // Avoid breaking the counter on missing frames
        if (loadedCount === frameCount) {
          setImages(loadedImages.filter(Boolean));
          setIsLoading(false);
        }
      };
    }
    
    return () => { isCancelled = true; };
  }, []);

  // 2-5 & 7. Core Canvas Rendering Architecture
  useEffect(() => {
    if (isLoading || images.length === 0) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    // Optimize performance by disabling alpha blending on the canvas buffer
    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    let lastRenderedFrameIndex = -1;

    // The high-performance GPU-friendly drawing function
    const renderFrame = (frameIndex: number) => {
      // Prevent unnecessary redraws of the same frame
      if (frameIndex === lastRenderedFrameIndex) return; 
      
      const img = images[frameIndex];
      if (!img || !img.complete || img.naturalWidth === 0) return;

      // Mathematical logic for object-fit: cover
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const drawWidth = img.width * scale;
      const drawHeight = img.height * scale;
      const x = (canvas.width - drawWidth) / 2;
      const y = (canvas.height - drawHeight) / 2;

      ctx.fillStyle = "#050505";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, x, y, drawWidth, drawHeight);
      
      lastRenderedFrameIndex = frameIndex;
    };

    // Smooth Lerp Animation Loop
    let targetProgress = scrollProgress.get();
    let currentProgress = scrollProgress.get();
    let animationFrameId: number;

    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };

    // Continuously interpolates current scroll state towards target scroll state
    const loop = () => {
      currentProgress = lerp(currentProgress, targetProgress, 0.07);
      
      // Calculate discrete frame ensuring we don't overflow
      const frameIndex = Math.min(
        images.length - 1,
        Math.max(0, Math.floor(currentProgress * images.length))
      );
      
      renderFrame(frameIndex);
      animationFrameId = requestAnimationFrame(loop);
    };

    // Subscribing to scroll changes
    const unsubscribeX = scrollProgress.on('change', (latest) => {
      targetProgress = latest;
    });

    // Start the continuous requestAnimationFrame loop
    animationFrameId = requestAnimationFrame(loop);

    // Window Resize -> Properly adjust coordinate system using devicePixelRatio
    const handleResize = () => {
      const ratio = Math.max(window.devicePixelRatio || 1, 1);
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      
      // Force redraw on resize by clearing the discrete frame cache
      lastRenderedFrameIndex = -1;
      
      const frameIndex = Math.min(
        images.length - 1,
        Math.max(0, Math.floor(currentProgress * images.length))
      );
      renderFrame(frameIndex);
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Trigger correct sizing & initial draw

    return () => {
      unsubscribeX();
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, [images, isLoading, scrollProgress]);

  return (
    <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505] flex items-center justify-center">
        
        {/* Loading Fallback Structure */}
        {isLoading && (
          <div className="absolute z-50 flex flex-col items-center justify-center text-white font-mono tracking-widest text-sm opacity-50">
            <span>LOADING SEQUENCE</span>
            <span className="mt-2 text-xs">{progress}%</span>
          </div>
        )}
        
        <canvas
          ref={canvasRef}
          className={`w-full h-full transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/30 to-[#050505]/70 pointer-events-none" />
      </div>
    </div>
  );
}
