
"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { ASPECT_RATIOS } from '@/lib/image-math';
import { Upload, Download, Maximize, StretchHorizontal } from 'lucide-react';

interface ControlsPanelProps {
  onImport: () => void;
  onExport: () => void;
  currentRatio: number;
  setRatio: (r: number) => void;
  sliderValue: number;
  setSliderValue: (v: number) => void;
  hasImage: boolean;
}

export function ControlsPanel({
  onImport,
  onExport,
  currentRatio,
  setRatio,
  sliderValue,
  setSliderValue,
  hasImage
}: ControlsPanelProps) {
  return (
    <div className="w-full bg-card/80 backdrop-blur-xl border-t border-white/5 p-6 pb-8 space-y-6 select-none">
      
      {/* Ratio Selectors */}
      <div className="flex justify-between items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {ASPECT_RATIOS.map((r) => (
          <Button
            key={r.label}
            variant={currentRatio === r.value ? "default" : "secondary"}
            size="sm"
            className={`min-w-16 h-10 font-code transition-all ${currentRatio === r.value ? 'bg-primary' : 'bg-secondary/50'}`}
            onClick={() => setRatio(r.value)}
          >
            {r.label}
          </Button>
        ))}
      </div>

      {/* The Magic Slider */}
      <div className="space-y-4">
        <div className="flex justify-between items-end px-1">
          <div className="flex flex-col">
            <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-tighter">Interpolation Mode</span>
            <div className="flex items-center gap-2 text-foreground font-headline font-semibold">
              <span className={sliderValue < 0.5 ? "text-accent" : ""}>CROP</span>
              <span className="text-muted-foreground">/</span>
              <span className={sliderValue >= 0.5 ? "text-accent" : ""}>STRETCH</span>
            </div>
          </div>
          <div className="font-code text-sm text-accent">S: {Math.round(sliderValue * 100)}</div>
        </div>
        
        <div className="relative py-4">
          <Slider
            disabled={!hasImage}
            value={[sliderValue * 100]}
            onValueChange={(v) => setSliderValue(v[0] / 100)}
            max={100}
            step={1}
            className="w-full"
          />
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[2px] bg-white/5 pointer-events-none -z-10" />
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-4">
        <Button 
          variant="outline" 
          className="h-14 border-white/10 bg-white/5 hover:bg-white/10 text-white rounded-2xl gap-3 text-base font-headline font-semibold"
          onClick={onImport}
        >
          <Upload className="w-5 h-5 text-primary" />
          Import
        </Button>
        <Button 
          disabled={!hasImage}
          className="h-14 bg-primary hover:bg-primary/90 text-white rounded-2xl shadow-lg shadow-primary/20 gap-3 text-base font-headline font-semibold"
          onClick={onExport}
        >
          <Download className="w-5 h-5" />
          Export
        </Button>
      </div>
    </div>
  );
}
