"use client";

import { Slider } from "@/components/ui/slider";

type YearRangeSliderProps = {
  min: number;
  max: number;
  value: [number, number];
  onValueChange: (value: [number, number]) => void;
};

export function YearRangeSlider({
  min,
  max,
  value,
  onValueChange,
}: YearRangeSliderProps) {
  return (
    <div>
      <div className="mb-3 flex justify-between text-sm text-muted-foreground">
        <span>{value[1]}</span>
        <span>{value[0]}</span>
      </div>
      <Slider
        dir="rtl"
        min={min}
        max={max}
        step={1}
        thumbLabel={(year) => year}
        value={value}
        onValueChange={(next) => onValueChange([next[0], next[1]])}
      />
    </div>
  );
}
