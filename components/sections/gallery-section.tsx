"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const images = [
    {
        src: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?q=80&w=1000",
        alt: "Foggy forest morning",
        title: "Misty Valleys",
        location: "Norway",
    },
    {
        src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1000",
        alt: "Mountain lake reflection",
        title: "Still Waters",
        location: "Canadian Rockies",
    },
    {
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000",
        alt: "Snowy mountain peak",
        title: "Summit Breath",
        location: "Swiss Alps",
    },
    {
        src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?q=80&w=1000",
        alt: "Sunlight through ancient trees",
        title: "Ancient Spirits",
        location: "Redwood National Park",
    },
    {
        src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1000",
        alt: "Vibrant valley landscape",
        title: "Golden Hour",
        location: "Yosemite Valley",
    },
    {
        src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1000",
        alt: "Green meadow with wildflowers",
        title: "Wild Meadows",
        location: "Scottish Highlands",
    },
    {
        src: "https://images.unsplash.com/photo-1472214103451-9374bd1c798e?q=80&w=1000",
        alt: "Distant mountain sunset",
        title: "Infinite Horizon",
        location: "Patagonia",
    },
];

export function GallerySection() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-70%"]);
    const springX = useSpring(x, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    return (
        <section ref={targetRef} className="relative h-[400vh] bg-black">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <div className="absolute top-20 left-6 md:left-12 lg:left-20 z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-5xl md:text-8xl font-bold tracking-tighter text-white uppercase italic">
                            Visual{" "}
                            <span className="text-zinc-500">Journeys</span>
                        </h2>
                        <div className="mt-4 flex items-center gap-4">
                            <div className="h-px w-12 bg-zinc-500" />
                            <p className="text-sm font-mono tracking-widest text-zinc-400 uppercase">
                                Scroll to explore
                            </p>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    style={{ x: springX }}
                    className="flex gap-8 px-6 md:px-12 lg:px-20"
                >
                    {images.map((image, index) => (
                        <div
                            key={index}
                            className="group relative h-[60vh] w-[80vw] flex-shrink-0 overflow-hidden rounded-[2rem] md:w-[50vw] lg:w-[40vw] border border-white/5 shadow-2xl"
                        >
                            <Image
                                src={image.src}
                                alt={image.alt}
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale-[50%] group-hover:grayscale-0"
                                priority={index < 2}
                            />

                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                            {/* Content */}
                            <div className="absolute bottom-0 left-0 p-10 transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-out">
                                <p className="text-xs font-mono text-zinc-400 tracking-[0.2em] uppercase mb-2">
                                    {image.location}
                                </p>
                                <h3 className="text-3xl md:text-4xl font-bold text-white tracking-tighter uppercase italic">
                                    {image.title}
                                </h3>
                            </div>

                            {/* Decorative Number */}
                            <div className="absolute top-6 right-8 text-white/10 text-8xl font-black italic tracking-tighter">
                                0{index + 1}
                            </div>
                        </div>
                    ))}

                    {/* Final Section height buffer */}
                    <div className="w-[20vw] flex-shrink-0" />
                </motion.div>
            </div>
        </section>
    );
}
