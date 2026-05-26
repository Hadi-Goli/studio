
"use client";

import React, { useRef, useEffect, useState } from 'react';
import { Dimensions, Point, calculateScales, clampOffset } from '@/lib/image-math';

interface WorkspaceProps {
  image: HTMLImageElement | null;
  targetRatio: number;
  sliderValue: number; // 0 to 1
}

export function Workspace({ image, targetRatio, sliderValue }: WorkspaceProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [frameSize, setFrameSize] = useState<Dimensions>({ width: 0, height: 0 });
  const [offset, setOffset] = useState<Point>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStart = useRef<Point>({ x: 0, y: 0 });
  const initialOffset = useRef<Point>({ x: 0, y: 0 });

  // Update frame size based on container and ratio
  useEffect(() => {
    const updateSize = () => {
      if (!containerRef.current) return;
      const { clientWidth, clientHeight } = containerRef.current;
      const padding = 40;
      const availableW = clientWidth - padding;
      const availableH = clientHeight - padding;
      
      let w = availableW;
      let h = w / targetRatio;
      
      if (h > availableH) {
        h = availableH;
        w = h * targetRatio;
      }
      
      setFrameSize({ width: w, height: h });
    };

    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [targetRatio]);

  // Center image on new load or frame change
  useEffect(() => {
    if (image && frameSize.width > 0) {
      const { scaleX, scaleY } = calculateScales(
        { width: image.width, height: image.height },
        frameSize,
        sliderValue
      );
      const scaledW = image.width * scaleX;
      const scaledH = image.height * scaleY;
      setOffset({
        x: (frameSize.width - scaledW) / 2,
        y: (frameSize.height - scaledH) / 2
      });
    }
  }, [image, frameSize.width, frameSize.height]);

  // Render Loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !image || frameSize.width === 0) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { scaleX, scaleY } = calculateScales(
      { width: image.width, height: image.height },
      frameSize,
      sliderValue
    );

    // Ensure offset stays valid
    const clamped = clampOffset(offset, image, frameSize, scaleX, scaleY);
    
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(
      image,
      clamped.x, clamped.y, 
      image.width * scaleX, image.height * scaleY
    );
  }, [image, frameSize, sliderValue, offset]);

  const handlePointerDown = (e: React.PointerEvent) => {
    if (!image) return;
    setIsDragging(true);
    dragStart.current = { x: e.clientX, y: e.clientY };
    initialOffset.current = { ...offset };
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (!isDragging || !image) return;
    const dx = e.clientX - dragStart.current.x;
    const dy = e.clientY - dragStart.current.y;
    
    setOffset({
      x: initialOffset.current.x + dx,
      y: initialOffset.current.y + dy
    });
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    setIsDragging(false);
    (e.target as HTMLElement).releasePointerCapture(e.pointerId);
  };

  return (
    <div ref={containerRef} className="relative flex-1 w-full flex items-center justify-center overflow-hidden bg-background">
      {image ? (
        <div 
          className="relative shadow-2xl overflow-hidden bg-black border border-white/10"
          style={{ width: frameSize.width, height: frameSize.height }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
        >
          <canvas
            ref={canvasRef}
            width={frameSize.width}
            height={frameSize.height}
            className="cursor-move touch-none"
          />
        </div>
      ) : (
        <div className="flex flex-col items-center gap-4 text-muted-foreground animate-pulse">
          <div className="w-16 h-16 border-2 border-dashed border-primary/30 rounded-xl flex items-center justify-center">
            <span className="text-2xl opacity-50">🖼️</span>
          </div>
          <p className="font-headline text-sm uppercase tracking-widest font-semibold">Import Image to Start</p>
        </div>
      )}
      
      {/* Metrics Overlay */}
      {image && (
        <div className="absolute top-4 left-4 p-3 bg-black/60 backdrop-blur-md rounded-lg border border-white/5 font-code text-[10px] space-y-1 pointer-events-none">
          <div className="text-accent">RATIO: {(frameSize.width / frameSize.height).toFixed(2)}</div>
          <div className="text-foreground">FRAME: {Math.round(frameSize.width)}x{Math.round(frameSize.height)}</div>
          <div className="text-foreground">IMG: {image.width}x{image.height}</div>
          <div className="text-primary">SLIDER: {(sliderValue * 100).toFixed(0)}%</div>
        </div>
      )}
    </div>
  );
}
