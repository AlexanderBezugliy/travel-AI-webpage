"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function TestimonialsSection() {
  return (
    <section id="about" className="bg-black h-[60vh] flex flex-col justify-center relative overflow-hidden">
      {/* Large Text Statement */}
      <div className="px-6 md:px-12 lg:px-20 z-10">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="mx-auto max-w-5xl text-3xl leading-tight text-white md:text-5xl lg:text-6xl font-bold tracking-tighter uppercase italic"
        >
          Exploration is not a <span className="text-zinc-500">destination</span>, it's a <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-200 to-zinc-600">relentless pursuit</span> of the unknown.
        </motion.p>
      </div>

      {/* Decorative Background Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-20 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-zinc-500/20 via-transparent to-transparent" />
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}
