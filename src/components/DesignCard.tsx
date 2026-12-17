"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Design } from "@/types/db";

export function DesignCard({ design, index = 0 }: { design: Design; index?: number }) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "200px" }}
      transition={{ duration: 0.3, delay: (index % 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <Link href={`/designs/${design.id}`} className="group block">
        <motion.div
          className="relative aspect-[3/4] overflow-hidden rounded-lg bg-accent-soft shadow-sm transition-shadow duration-300 group-hover:shadow-xl"
          whileHover="active"
          whileTap="active"
        >
          {design.cover_photo_url && (
            <motion.img
              src={design.cover_photo_url}
              alt={design.title}
              className="h-full w-full object-cover"
              variants={{ active: { scale: 1.06 } }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-plum/70 via-plum/0 to-plum/0 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span
            className="absolute top-3 left-3 -rotate-3 rounded bg-background/95 text-foreground text-[11px] font-serif italic px-2 py-0.5 shadow-sm"
            aria-hidden="true"
          >
            Look {String(index + 1).padStart(2, "0")}
          </span>
          <span className="absolute bottom-3 left-3 text-xs text-gold-rich rounded-full bg-plum/90 px-3 py-1 opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            View details
          </span>
        </motion.div>
        <div className="mt-2 flex items-center justify-between gap-2">
          <p className="text-sm transition group-hover:text-accent">{design.title}</p>
        </div>
        <p className="mt-1 inline-block rounded-full bg-gold-soft text-foreground/80 text-xs px-2.5 py-0.5">
          {design.labour_price != null
            ? `From ₦${design.labour_price.toLocaleString()}`
            : "Price on request"}
        </p>
      </Link>
    </motion.div>
  );
}
