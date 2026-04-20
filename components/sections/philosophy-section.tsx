"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

export function PhilosophySection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    const alpineX = useTransform(smoothProgress, [0, 1], ["-100%", "0%"]);
    const forestX = useTransform(smoothProgress, [0, 1], ["100%", "0%"]);
    const titleOpacity = useTransform(smoothProgress, [0, 0.5], [1, 0]);
    const titleScale = useTransform(smoothProgress, [0, 0.5], [1, 0.8]);

    return (
        <section id="products" className="bg-black">
            {/* Scroll-Animated Product Grid */}
            <div ref={sectionRef} className="relative h-[200vh]">
                <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden">
                    <div className="relative w-full">
                        {/* Title - positioned behind the blocks */}
                        <motion.div
                            className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-0"
                            style={{ opacity: titleOpacity, scale: titleScale }}
                        >
                            <h2 className="text-[12vw] font-bold leading-none tracking-tighter text-white md:text-[10vw] lg:text-[8vw] text-center px-6 uppercase italic">
                                Alpine <span className="text-zinc-500">&</span>{" "}
                                Forest.
                            </h2>
                            <p className="text-zinc-500 font-mono text-sm tracking-[0.3em] uppercase mt-4">
                                Generation One
                            </p>
                        </motion.div>

                        {/* Product Grid */}
                        <div className="relative z-10 grid grid-cols-1 gap-6 px-6 md:grid-cols-2 md:px-12 lg:px-20">
                            {/* Alpine Image - comes from left */}
                            <motion.div
                                className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/5"
                                style={{ x: alpineX }}
                            >
                                <Image
                                    src="https://images.unsplash.com/photo-1621640786029-220e9ff8dd09?q=80&w=1000"
                                    alt="V1 Expedition Backpack in alpine setting"
                                    fill
                                    className="object-cover brightness-90 group-hover:brightness-100 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-8 left-8">
                                    <span className="backdrop-blur-xl px-6 py-3 text-xs font-bold tracking-widest rounded-full bg-white/10 text-white border border-white/20 uppercase">
                                        Alpine / $299
                                    </span>
                                </div>
                            </motion.div>

                            {/* Forest Image - comes from right */}
                            <motion.div
                                className="relative aspect-[4/3] overflow-hidden rounded-[2rem] border border-white/5"
                                style={{ x: forestX }}
                            >
                                <Image
                                    src="https://images.unsplash.com/photo-1511497584788-876760111969?q=80&w=1000"
                                    alt="V1 Thermal mug in forest setting"
                                    fill
                                    className="object-cover brightness-90 group-hover:brightness-100 transition-all duration-700"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                                <div className="absolute bottom-8 left-8">
                                    <span className="backdrop-blur-xl px-6 py-3 text-xs font-bold tracking-widest rounded-full bg-white/10 text-white border border-white/20 uppercase">
                                        Forest / $199
                                    </span>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Description */}
            <div className="px-6 py-32 md:px-12 lg:px-20 bg-gradient-to-b from-black to-zinc-950">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="max-w-4xl mx-auto text-center"
                >
                    <h3 className="text-zinc-600 font-mono text-xs uppercase tracking-[0.4em] mb-12">
                        Engineered Excellence
                    </h3>
                    <p className="text-2xl md:text-4xl lg:text-5xl font-medium leading-tight text-white tracking-tight">
                        Designed for those who refuse to compromise. Alpine &
                        Forest represent a new era of{" "}
                        <span className="italic text-zinc-500">
                            technical exploration gear
                        </span>
                        .
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
