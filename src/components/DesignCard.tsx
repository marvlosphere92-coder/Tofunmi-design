"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import type { Design } from "@/types/db";

// Alternating tilt + a little vertical drift per card, like photos pinned to
// an atelier mood board rather than a uniform product grid — on hover each
// one straightens and lifts off the board.
const TILTS = [-2, 1.5, -1, 2, -1.5, 1];
const DRIFTS = [0, 10, 4, 14, 2, 8];
const TAPE_COLORS = ["bg-gold-rich/70", "bg-accent/60", "bg-gold-rich/70", "bg-accent/60"];

export function DesignCard({ design, index = 0 }: { design: Design; index?: number }) {
  const shouldReduceMotion = useReducedMotion();
  const tilt = TILTS[index % TILTS.length];
  const drift = DRIFTS[index % DRIFTS.length];

  return (
    <motion.div
      initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "200px" }}
      transition={{ duration: 0.3, delay: (index % 8) * 0.05, ease: [0.22, 1, 0.36, 1] }}
      style={{ marginTop: drift }}
    >
      <Link href={`/designs/${design.id}`} className="group block">
        <motion.div
          className="relative bg-surface p-2.5 pb-4 rounded-sm shadow-md"
          initial={{ rotate: shouldReduceMotion ? 0 : tilt }}
          whileHover={{ rotate: 0, scale: 1.04, y: -6 }}
          whileTap={{ rotate: 0, scale: 1.02 }}
          transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <span
            className={`absolute -top-2 left-1/2 -translate-x-1/2 -rotate-2 h-5 w-14 ${TAPE_COLORS[index % TAPE_COLORS.length]} shadow-sm`}
            aria-hidden="true"
          />
          <div className="relative aspect-[3/4] overflow-hidden bg-accent-soft">
            {design.cover_photo_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={design.cover_photo_url}
                alt={design.title}
                className="h-full w-full object-cover"
              />
            )}
            <span
              className="absolute top-2 left-2 rounded bg-background/95 text-foreground text-[11px] font-serif italic px-2 py-0.5 shadow-sm"
              aria-hidden="true"
            >
              Look {String(index + 1).padStart(2, "0")}
            </span>
          </div>
          <div className="pt-3 px-1">
            <p className="font-serif italic text-sm leading-snug transition group-hover:text-accent">
              {design.title}
            </p>
            <p className="mt-1.5 inline-block rounded-full bg-gold-soft text-foreground/80 text-xs px-2.5 py-0.5">
              {design.labour_price != null
                ? `From ₦${design.labour_price.toLocaleString()}`
                : "Price on request"}
            </p>
          </div>
        </motion.div>
      </Link>
    </motion.div>
  );
}
