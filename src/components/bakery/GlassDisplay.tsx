import { useEffect } from "react";
import { motion, useAnimationControls } from "motion/react";
import { CATEGORIES, fmt, PASTRIES, type BakeryCategory, type BakeryItem } from "@/data/products";
import { DraggablePastry } from "./DraggablePastry";
import { Button } from "@/components/ui/button";

interface GlassDisplayProps {
  onGrab: (item: BakeryItem, e: React.PointerEvent) => void;
  pulse: number;
  className?: string;
  category: BakeryCategory;
  onCategoryChange: (category: BakeryCategory) => void;
}

export function GlassDisplay({ onGrab, pulse, className, category, onCategoryChange }: GlassDisplayProps) {
  const controls = useAnimationControls();
  useEffect(() => {
    if (pulse > 0) controls.start({ scale: [1, 1.012, 1], transition: { duration: 0.5, ease: "easeInOut" } });
  }, [pulse, controls]);
  const items = PASTRIES.filter((item) => item.category === category);
  const manyRows = items.length > 6;

  return (
    <div className={className}>
      <motion.div animate={controls} className="relative h-full w-full overflow-hidden" style={{ borderRadius: "46% 46% 1.4rem 1.4rem / 20% 20% 1.4rem 1.4rem", border: "10px solid var(--berry)", boxShadow: "0 26px 44px -18px oklch(0.348 0.095 351.1 / 0.45), inset 0 0 0 2px oklch(1 0 0 / 0.35)" }}>
        <div className="case-glass absolute inset-0 overflow-hidden" style={{ borderRadius: "44% 44% 1rem 1rem / 19% 19% 0.9rem 0.9rem" }}>
          <div className={`case-shelf absolute inset-x-2 h-[7px] rounded-full ${manyRows ? "top-[47%]" : "top-[59%]"}`} />
          <div className={`case-shelf absolute inset-x-2 h-[7px] rounded-full ${manyRows ? "top-[71%]" : "top-[95%]"}`} />
          {manyRows && <div className="case-shelf absolute inset-x-2 top-[95%] h-[7px] rounded-full" />}
          <div className={`absolute inset-x-6 h-4 rounded-full bg-white/40 blur-md ${manyRows ? "top-[48%]" : "top-[60%]"}`} />
          <div className={`absolute inset-x-6 h-4 rounded-full bg-white/40 blur-md ${manyRows ? "top-[72%]" : "top-[96%]"}`} />
        </div>
        <div className="absolute inset-x-0 top-[9%] z-[4] flex justify-center gap-1.5 px-3 sm:gap-2">
          {CATEGORIES.map((label) => (
            <Button key={label} type="button" size="sm" aria-pressed={category === label} onClick={() => onCategoryChange(label)} className={`h-auto rounded-full border px-2.5 py-1 font-display text-[11px] font-semibold leading-tight shadow-sm sm:px-3 sm:text-[12px] ${category === label ? "border-berry bg-berry text-cream hover:bg-berry-deep" : "border-blush bg-cream/95 text-berry hover:border-berry/60 hover:bg-cream"}`}>
              {label === "Croissants & Pastries" ? "Pastries" : label === "Cakes & Desserts" ? "Cakes" : label === "Biscuits & Small Treats" ? "Biscuits" : label}
            </Button>
          ))}
        </div>
        <div className="absolute inset-x-4 bottom-[5%] top-[22%] z-[2] grid auto-rows-fr grid-cols-3 gap-x-1 gap-y-0 overflow-y-auto sm:inset-x-8 sm:gap-x-3">
          {items.map((item, index) => {
            return (
              <div key={item.id} className="relative z-[2] flex min-w-0 flex-col items-center justify-end">
                <div className="relative flex w-full flex-col items-center justify-end">
                  <div className="case-plate absolute bottom-0 z-[0] h-[8px] w-[68px] max-w-full rounded-[50%]" />
                  <div className="relative z-[1] mb-1">
                    <DraggablePastry item={item} size={manyRows ? item.size === "large" ? 42 : item.size === "small" ? 34 : 38 : item.size === "large" ? 58 : item.size === "small" ? 46 : 52} onGrab={onGrab} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>
      <div className="absolute right-[-18px] top-1/2 hidden h-16 w-2.5 -translate-y-1/2 rounded-full bg-berry-deep shadow-md lg:block" />
    </div>
  );
}