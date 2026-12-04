"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  if (reduce) return <div className={className}>{children}</div>;
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  body,
}: {
  index: string;
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <Reveal>
      <div className="mb-10 md:mb-14">
        <div className="flex items-center gap-3">
          <span className="tick-label text-[#38e1ff]">{index}</span>
          <span className="h-px w-10 bg-[#38e1ff]/40" aria-hidden />
          <span className="tick-label text-[#929baa]">{eyebrow}</span>
        </div>
        <h2 className="mt-4 text-3xl md:text-[2.6rem] md:leading-[1.1] font-semibold tracking-tight text-[#f5f7fa]">
          {title}
        </h2>
        {body ? (
          <p className="mt-4 max-w-2xl text-[15px] md:text-base leading-relaxed text-[#929baa]">
            {body}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
