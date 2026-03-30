"use client";

import { useState, useRef, useEffect, MouseEvent, TouchEvent } from "react";
import Image from "next/image";

interface BeforeAfterSliderProps {
  beforeSrc: string;
  afterSrc: string;
  alt: string;
}

export default function BeforeAfterSlider({
  beforeSrc,
  afterSrc,
  alt,
}: BeforeAfterSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50); // Percentage
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const updatePosition = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPosition(percentage);
  };

  const handleMouseDown = () => {
    isDragging.current = true;
  };
  const handleTouchStart = () => {
    isDragging.current = true;
  };

  const handleMouseUp = () => {
    isDragging.current = false;
  };
  const handleTouchEnd = () => {
    isDragging.current = false;
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDragging.current) {
      e.preventDefault(); // Prevent text selection
      updatePosition(e.clientX);
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (isDragging.current) {
      updatePosition(e.touches[0].clientX);
    }
  };

  // Global event listeners for drag release outside component
  useEffect(() => {
    const stopDrag = () => {
      isDragging.current = false;
    };
    const moveDrag = (e: globalThis.MouseEvent) => {
      if (isDragging.current) {
        updatePosition(e.clientX);
      }
    };

    // We attach mouse move only to window to catching dragging outside container
    window.addEventListener("mouseup", stopDrag);
    window.addEventListener("mousemove", moveDrag);

    return () => {
      window.removeEventListener("mouseup", stopDrag);
      window.removeEventListener("mousemove", moveDrag);
    };
  }, []);

  return (
    <div
      className="relative w-full h-full overflow-hidden rounded-[10px] cursor-col-resize select-none"
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onTouchMove={handleTouchMove}
      onClick={(e) => updatePosition(e.clientX)}
    >
      {/* Base Layer: The restored/color image (Right side by reveal) */}
      <Image
        src={afterSrc}
        alt={`${alt} Después`}
        fill
        sizes="(max-width: 768px) 100vw, 33vw"
        className="absolute top-0 left-0 w-full h-full object-cover pointer-events-none z-[1]"
      />

      {/* Top Layer: The original/before image (Left side), clipped from right */}
      <div
        className="absolute top-0 left-0 h-full overflow-hidden z-[2]"
        style={{ width: `${sliderPosition}%` }}
      >
        <Image
          src={beforeSrc}
          alt={`${alt} Antes`}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover w-full h-full absolute top-0 left-0"
        />
      </div>
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-white z-[3] shadow-[0_0_10px_rgba(0,0,0,0.3)]"
        style={{ left: `${sliderPosition}%` }}
      />
      <div
        className="absolute top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 rounded-full z-[5] cursor-ew-resize flex items-center justify-center shadow-[0_0_10px_rgba(0,0,0,0.5)] pointer-events-auto before:content-[''] before:w-0 before:h-0 before:border-y-[6px] before:border-y-transparent before:border-r-[8px] before:border-r-[#333] before:mr-[2px] after:content-[''] after:w-0 after:h-0 after:border-y-[6px] after:border-y-transparent after:border-l-[8px] after:border-l-[#333] after:ml-[2px]"
        style={{
          left: `${sliderPosition}%`,
          transform: "translate(-50%, -50%)",
        }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      ></div>
      <div className="absolute top-[10px] left-[10px] px-2 py-1 bg-black/60 text-white text-xs rounded z-[3] pointer-events-none">
        Antes
      </div>
      <div className="absolute top-[10px] right-[10px] px-2 py-1 bg-black/60 text-white text-xs rounded z-[3] pointer-events-none">
        Después
      </div>
    </div>
  );
}
