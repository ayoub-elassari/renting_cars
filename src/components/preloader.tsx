
"use client";

import { useEffect, useState } from "react";
import { Progress } from "@/components/ui/progress";

interface PreloaderProps {
  progress: number;
  onComplete: () => void;
}

export function Preloader({ progress, onComplete }: PreloaderProps) {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        setIsExiting(true);
        setTimeout(onComplete, 800);
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [progress, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#0e0d0c] transition-all duration-700 ease-in-out ${
        isExiting ? "opacity-0 translate-y-[-100%]" : "opacity-100"
      }`}
    >
      <div className="w-full max-w-md px-8 text-center space-y-8">
        <h1 className="text-4xl md:text-5xl font-headline font-bold text-white tracking-tighter">
          ATLAS <span className="text-[#ff6a00]">DRIVE</span>
        </h1>
        
        <div className="space-y-4">
          <div className="flex justify-between text-xs font-headline uppercase tracking-widest text-white/50">
            <span>Syncing Assets</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-[2px] bg-white/10" />
        </div>
        
        <p className="text-white/30 text-[10px] uppercase tracking-[0.2em] font-headline">
          Preparing your premium experience
        </p>
      </div>
    </div>
  );
}
