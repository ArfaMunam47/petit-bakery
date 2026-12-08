import { motion } from "motion/react";
import { fmt, TOPPINGS, type BakeryItem } from "@/data/products";
import { Button } from "@/components/ui/button";

interface TeapotCollectionProps {
  onPour: (topping: BakeryItem, event: React.PointerEvent<HTMLButtonElement> | React.MouseEvent<HTMLButtonElement>) => void;
  pouringId: string | null;
  selectedToppingId: string | null;
}

/**
 * Three pastel pour-jugs — click one and it tips a topping into your box.
 */
export function TeapotCollection({ onPour, pouringId, selectedToppingId }: TeapotCollectionProps) {
  return (
    <div className="flex items-end justify-center gap-2 lg:gap-3 sm:gap-4">
      {TOPPINGS.map((t) => (
        <Button
          key={t.id}
          type="button"
          aria-label={`Pour ${t.name} into your box (+${fmt(t.price)})`}
          aria-pressed={selectedToppingId === t.id}
          onPointerDown={(event) => onPour(t, event)}
          onClick={(event) => { if (event.detail === 0) onPour(t, event); }}
          className={`group flex h-auto w-[44px] flex-col items-center whitespace-normal bg-transparent p-0 shadow-none hover:bg-transparent md:w-[56px] lg:w-[84px] ${selectedToppingId === t.id ? "rounded-lg ring-2 ring-berry" : ""}`}
        >
          <motion.img
            src={t.image}
            alt={t.name}
            width={1024}
            height={1024}
            loading="lazy"
            draggable={false}
            animate={pouringId === t.id ? { rotate: [0, -30, 0], y: [0, -8, 0] } : { rotate: 0, y: 0 }}
            transition={
              pouringId === t.id
                ? { duration: 0.9, ease: "easeInOut" }
                : { type: "spring", stiffness: 220, damping: 15 }
            }
            whileHover={{ y: -5, scale: 1.08 }}
            className="h-[44px] w-[44px] cursor-pointer object-contain drop-shadow-[0_6px_10px_var(--berry)] md:h-[56px] md:w-[56px] lg:h-[84px] lg:w-[84px]"
          />
          <span className="mt-1 rounded border border-blush/70 bg-cream/95 px-1 py-0.5 text-center shadow-sm transition-colors group-hover:border-berry/40 md:mt-1.5 md:rounded-full md:px-2 md:py-1">
            <span className="block whitespace-nowrap font-display text-[7px] font-semibold leading-tight text-berry md:text-[9px] lg:text-[12px]">
              {t.name}
            </span>
            <span className="block whitespace-nowrap text-[7px] leading-tight text-cocoa md:text-[9px] lg:text-[10px]">+{fmt(t.price)}</span>
          </span>
        </Button>
      ))}
    </div>
  );
}
