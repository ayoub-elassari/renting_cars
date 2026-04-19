
"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { Navbar } from "@/components/navbar";
import { HeroCanvas } from "@/components/hero-canvas";
import { Preloader } from "@/components/preloader";
import { Sections } from "@/components/sections";
import { Button } from "@/components/ui/button";
import { ArrowLeft, ArrowRight, Instagram, Facebook, Twitter } from "lucide-react";
import data from "@/lib/placeholder-images.json";

export default function Home() {
  const [currentCarIndex, setCurrentCarIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [preloadingProgress, setPreloadingProgress] = useState(0);
  const [frames, setFrames] = useState<HTMLImageElement[]>([]);
  const [isSwitching, setIsSwitching] = useState(false);

  const car = data.carVariants[currentCarIndex];

  const preloadFrames = useCallback(async (carIndex: number) => {
    const variant = data.carVariants[carIndex];
    const totalFrames = variant.frameCount;
    const loadedFrames: HTMLImageElement[] = [];
    let loadedCount = 0;

    setIsSwitching(true);

    const promises = Array.from({ length: totalFrames }).map((_, i) => {
      return new Promise<void>((resolve) => {
        const img = new Image();
        const frameStr = i.toString().padStart(3, "0");
        img.src = `${variant.basePath}${frameStr}${variant.extension}`;
        img.onload = () => {
          loadedFrames[i] = img;
          loadedCount++;
          // Only update preloader if it's the initial load
          if (isLoading) {
            setPreloadingProgress((loadedCount / totalFrames) * 100);
          }
          resolve();
        };
        img.onerror = () => {
          console.error(`Failed to load frame ${i}`);
          resolve(); // Resolve anyway to not block
        };
      });
    });

    await Promise.all(promises);
    setFrames(loadedFrames);
    setIsSwitching(false);
  }, [isLoading]);

  useEffect(() => {
    preloadFrames(0).then(() => {
      // Small buffer
      setTimeout(() => setIsLoading(false), 500);
    });
  }, [preloadFrames]);

  useEffect(() => {
    const handleScroll = () => {
      // heroHeight represents the travel distance for the parallax effect.
      // With parallax-hero set to 800vh in globals.css, the travel is 700vh (800 - 100 sticky).
      const heroHeight = window.innerHeight * 7; 
      const scrolled = window.scrollY;
      const progress = Math.min(1, Math.max(0, scrolled / heroHeight));
      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNext = () => {
    const nextIndex = (currentCarIndex + 1) % data.carVariants.length;
    setCurrentCarIndex(nextIndex);
    preloadFrames(nextIndex);
  };

  const handlePrev = () => {
    const prevIndex = (currentCarIndex - 1 + data.carVariants.length) % data.carVariants.length;
    setCurrentCarIndex(prevIndex);
    preloadFrames(prevIndex);
  };

  return (
    <>
      {isLoading && <Preloader progress={preloadingProgress} onComplete={() => setIsLoading(false)} />}
      
      <main className="relative">
        <Navbar />

        {/* Hero Sticky Wrapper */}
        <section className="parallax-hero relative">
          <div className="sticky-content">
            <HeroCanvas scrollProgress={scrollProgress} frames={frames} isLoading={isSwitching} />
            
            <div className="container mx-auto px-6 h-full flex items-center justify-between relative z-10">
              {/* Left Content */}
              <div className={`max-w-xl transition-all duration-700 ${isSwitching ? "opacity-0 translate-x-[-20px]" : "opacity-100 translate-x-0"}`}>
                <h1 className="text-6xl md:text-8xl font-headline font-bold uppercase tracking-tighter leading-none mb-4">
                  {car.name.split(' ').map((word, i) => (
                    <span key={i} className={i === 1 ? "text-primary block" : "block"}>{word}</span>
                  ))}
                </h1>
                <p className="text-sm md:text-lg font-headline font-bold uppercase tracking-[0.3em] mb-6 text-primary">
                  {car.tagline}
                </p>
                <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-10 max-w-md">
                  {car.description}
                </p>
                
                <div className="flex gap-4">
                  <Button size="lg" className="rounded-full h-14 px-8 font-bold uppercase tracking-widest" style={{ backgroundColor: car.themeColor }}>
                    RENT NOW
                  </Button>
                  <Button size="lg" variant="outline" className="rounded-full h-14 px-8 font-bold uppercase tracking-widest bg-background/20 backdrop-blur-sm">
                    VIEW DETAILS
                  </Button>
                </div>
              </div>

              {/* Right Side Navigation */}
              <div className="flex flex-col items-end gap-12">
                <div className="text-8xl md:text-9xl font-headline font-bold text-primary/20 tracking-tighter select-none">
                  {(currentCarIndex + 1).toString().padStart(2, '0')}
                </div>
                
                <div className="flex flex-col gap-8 items-center">
                  <button 
                    onClick={handlePrev}
                    disabled={isSwitching}
                    className="flex flex-col items-center group disabled:opacity-30"
                  >
                    <ArrowLeft className="h-6 w-6 mb-2 group-hover:text-primary transition-colors" />
                    <span className="text-[10px] uppercase font-headline tracking-[0.3em] font-bold">PREV</span>
                  </button>
                  <div className="w-[1px] h-12 bg-foreground/20" />
                  <button 
                    onClick={handleNext}
                    disabled={isSwitching}
                    className="flex flex-col items-center group disabled:opacity-30"
                  >
                    <ArrowRight className="h-6 w-6 mb-2 group-hover:text-primary transition-colors" />
                    <span className="text-[10px] uppercase font-headline tracking-[0.3em] font-bold">NEXT</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Bottom Center Socials */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex items-center gap-8 opacity-40 hover:opacity-100 transition-opacity">
              <Instagram className="h-5 w-5 cursor-pointer hover:text-primary transition-colors" />
              <Facebook className="h-5 w-5 cursor-pointer hover:text-primary transition-colors" />
              <Twitter className="h-5 w-5 cursor-pointer hover:text-primary transition-colors" />
            </div>

            {/* Switch Loading Indicator */}
            {isSwitching && !isLoading && (
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-4">
                <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                <span className="text-[10px] uppercase font-headline tracking-widest font-bold">Switching Car</span>
              </div>
            )}
          </div>
        </section>

        <Sections />
      </main>
    </>
  );
}
