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
          <span className="h-[7px] w-[7px] bg-[#315c9b]" aria-hidden="true" />
          <span className="tick-label text-[#646b67]">
            {index} / {eyebrow}
          </span>
        </div>
        <h2 className="mt-4 font-serif text-3xl font-normal tracking-[-0.025em] text-[#202522] md:text-[2.6rem] md:leading-[1.1]">
          {title}
        </h2>
        {body ? (
          <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-[#58605c] md:text-base">
            {body}
          </p>
        ) : null}
      </div>
    </Reveal>
  );
}
