"use client";

import React, { useState, useRef } from 'react';
import { Workspace } from './Workspace';
import { ControlsPanel } from './ControlsPanel';
import { ASPECT_RATIOS, calculateScales, clampOffset } from '@/lib/image-math';
import { useToast } from '@/hooks/use-toast';

export default function ResizerApp() {
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [ratio, setRatio] = useState(ASPECT_RATIOS[0].value);
  const [slider, setSlider] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        setImage(img);
        setSlider(0); // Reset slider on new image
      };
      img.src = event.target?.result as string;
    };
    reader.readAsDataURL(file);
  };

  const triggerImport = () => {
    fileInputRef.current?.click();
  };

  const handleExport = () => {
    if (!image) return;

    // High fidelity export logic:
    let targetW = image.width;
    let targetH = targetW / ratio;
    
    if (targetH < image.height) {
      targetH = image.height;
      targetW = targetH * ratio;
    }

    const frameSize = { width: targetW, height: targetH };
    const { scaleX, scaleY } = calculateScales(
      { width: image.width, height: image.height },
      frameSize,
      slider
    );

    const scaledW = image.width * scaleX;
    const scaledH = image.height * scaleY;
    
    const exportX = (targetW - scaledW) / 2;
    const exportY = (targetH - scaledH) / 2;

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    
    if (!ctx) {
      toast({ title: "Export Error", variant: "destructive" });
      return;
    }

    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, targetW, targetH);
    ctx.drawImage(image, exportX, exportY, scaledW, scaledH);

    const link = document.createElement('a');
    link.download = `bava-canvas-${Date.now()}.png`;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
    
    toast({ title: "Image Exported Successfully", description: "Saved to your gallery." });
  };

  return (
    <div className="flex flex-col h-full w-full bg-background overflow-hidden">
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />

      <header className="px-6 py-4 border-b border-white/5 bg-card/50 flex justify-between items-center shrink-0">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
            <span className="text-white font-bold text-lg">B</span>
          </div>
          <h1 className="font-headline font-bold text-lg tracking-tight">Bava <span className="text-primary">Canvas</span></h1>
        </div>
        <div className="text-[10px] font-code text-muted-foreground bg-white/5 px-2 py-1 rounded border border-white/5">
          v1.0.0-OFFLINE
        </div>
      </header>

      <Workspace 
        image={image} 
        targetRatio={ratio} 
        sliderValue={slider} 
      />

      <ControlsPanel
        onImport={triggerImport}
        onExport={handleExport}
        currentRatio={ratio}
        setRatio={setRatio}
        sliderValue={slider}
        setSliderValue={setSlider}
        hasImage={!!image}
      />
    </div>
  );
}