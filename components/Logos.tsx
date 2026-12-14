"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { brands, customerCount } from "@/lib/content";

const tile = "flex h-28 items-center justify-center gap-3.5 rounded-[14px] border border-line bg-white p-4";

export function Logos() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-white px-5 pb-24 md:px-12">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center gap-7">
        <span className="text-sm font-semibold text-sub">Restaurants already serving with Snapserve</span>
        <div className="grid w-full max-w-[1040px] grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {brands.map((b, i) => (
            <motion.div
              key={b.name}
              initial={reduce ? false : { opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.35 }}
              className={tile}
            >
              <Image src={b.logo} alt={`${b.name} logo`} width={72} height={72} className="size-[72px] shrink-0 rounded-xl object-contain" />
              <span className="text-[17px] font-semibold leading-tight text-ink">{b.name}</span>
            </motion.div>
          ))}
          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: brands.length * 0.05, duration: 0.35 }}
            className={tile}
          >
            <span className="text-4xl font-bold leading-none text-brand">{customerCount}</span>
            <span className="text-sm leading-snug text-muted">
              restaurants
              <br />
              and growing
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
