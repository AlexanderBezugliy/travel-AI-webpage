"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";

const word = "TRAVEL";

const sideImages = [
    {
        src: "https://images.unsplash.com/photo-1517824806704-9040b037703b?q=80&w=1000",
        alt: "Mountain hiking adventure",
        position: "left",
        span: 1,
    },
    {
        src: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?q=80&w=1000",
        alt: "Camping under stars",
        position: "left",
        span: 1,
    },
    {
        src: "https://images.unsplash.com/photo-1533873984035-25970ab07461?q=80&w=1000",
        alt: "Forest exploration",
        position: "right",
        span: 1,
    },
    {
        src: "https://images.unsplash.com/photo-1527004013197-933c4bb611b3?q=80&w=1000",
        alt: "Lake camping view",
        position: "right",
        span: 1,
    },
];

export function HeroSection() {
    const sectionRef = useRef<HTMLElement>(null);

    const { scrollYProgress } = useScroll({
        target: sectionRef,
        offset: ["start start", "end end"],
    });

    const smoothProgress = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001,
    });

    // Text fades out first (0 to 0.2)
    const textOpacity = useTransform(smoothProgress, [0, 0.2], [1, 0]);
    const textScale = useTransform(smoothProgress, [0, 0.2], [1, 0.95]);

    // Image transforms start after text fades (0.2 to 1)
    const imageProgress = useTransform(smoothProgress, [0.2, 1], [0, 1]);

    // Smooth interpolations
    const centerWidth = useTransform(imageProgress, [0, 1], ["100%", "42%"]);
    const centerHeight = useTransform(imageProgress, [0, 1], ["100%", "70%"]);
    const sideWidth = useTransform(imageProgress, [0, 1], ["0%", "22%"]);
    const sideOpacity = useTransform(imageProgress, [0, 0.3, 1], [0, 0.5, 1]);
    const sideTranslateLeft = useTransform(
        imageProgress,
        [0, 1],
        ["-100%", "0%"],
    );
    const sideTranslateRight = useTransform(
        imageProgress,
        [0, 1],
        ["100%", "0%"],
    );
    const borderRadius = useTransform(imageProgress, [0, 1], ["0px", "24px"]);
    const gap = useTransform(imageProgress, [0, 1], ["0px", "16px"]);
    const sideTranslateY = useTransform(imageProgress, [0, 1], ["0%", "-15%"]);

    return (
        <section ref={sectionRef} className="relative bg-background">
            {/* Sticky container for scroll animation */}
            <div className="sticky top-0 h-screen overflow-hidden">
                <div className="flex h-full w-full items-center justify-center">
                    {/* Bento Grid Container */}
                    <motion.div
                        className="relative flex h-full w-full items-stretch justify-center"
                        style={{
                            gap,
                            padding: useTransform(
                                imageProgress,
                                [0, 1],
                                ["0px", "16px"],
                            ),
                            paddingBottom: useTransform(
                                imageProgress,
                                [0, 1],
                                ["60px", "100px"],
                            ),
                        }}
                    >
                        {/* Left Column */}
                        <motion.div
                            className="flex flex-col"
                            style={{
                                width: sideWidth,
                                gap,
                                x: sideTranslateLeft,
                                y: sideTranslateY,
                                opacity: sideOpacity,
                            }}
                        >
                            {sideImages
                                .filter((img) => img.position === "left")
                                .map((img, idx) => (
                                    <motion.div
                                        key={idx}
                                        className="relative overflow-hidden"
                                        style={{
                                            flex: img.span,
                                            borderRadius,
                                        }}
                                    >
                                        <Image
                                            src={img.src || "/placeholder.svg"}
                                            alt={img.alt}
                                            fill
                                            className="object-cover brightness-75 transition-all duration-700 hover:brightness-100"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/40" />
                                    </motion.div>
                                ))}
                        </motion.div>

                        {/* Main Hero Image - Center */}
                        <motion.div
                            className="relative overflow-hidden shadow-2xl"
                            style={{
                                width: centerWidth,
                                height: centerHeight,
                                flex: "0 0 auto",
                                borderRadius,
                            }}
                        >
                            <Image
                                src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=2070"
                                alt="Mountain landscape with camping tent at sunset"
                                fill
                                className="object-cover"
                                priority
                            />

                            {/* Strong Dark Gradient Overlay for Text Readability */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/10 z-10" />
                            <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-transparent z-10" />

                            {/* Overlay Text - Fades out first */}
                            <motion.div
                                className="absolute inset-0 flex items-center justify-center z-20"
                                style={{
                                    opacity: textOpacity,
                                    scale: textScale,
                                }}
                            >
                                <h1 className="w-full text-[20vw] font-bold leading-none tracking-tighter text-white flex justify-center overflow-hidden">
                                    {word.split("").map((letter, index) => (
                                        <motion.span
                                            key={index}
                                            initial={{ y: "100%", opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{
                                                delay: index * 0.1,
                                                duration: 1.2,
                                                ease: [0.22, 1, 0.36, 1],
                                            }}
                                            className="inline-block"
                                            style={{
                                                textShadow:
                                                    "0 0 20px rgba(255,255,255,0.2)",
                                            }}
                                        >
                                            {letter}
                                        </motion.span>
                                    ))}
                                </h1>
                            </motion.div>
                        </motion.div>

                        {/* Right Column */}
                        <motion.div
                            className="flex flex-col"
                            style={{
                                width: sideWidth,
                                gap,
                                x: sideTranslateRight,
                                y: sideTranslateY,
                                opacity: sideOpacity,
                            }}
                        >
                            {sideImages
                                .filter((img) => img.position === "right")
                                .map((img, idx) => (
                                    <motion.div
                                        key={idx}
                                        className="relative overflow-hidden"
                                        style={{
                                            flex: img.span,
                                            borderRadius,
                                        }}
                                    >
                                        <Image
                                            src={img.src || "/placeholder.svg"}
                                            alt={img.alt}
                                            fill
                                            className="object-cover brightness-75 transition-all duration-700 hover:brightness-100"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/40" />
                                    </motion.div>
                                ))}
                        </motion.div>
                    </motion.div>
                </div>
            </div>

            {/* Scroll space to enable animation */}
            <div className="h-[200vh]" />

            {/* Tagline Section */}
            <div className="relative z-10 px-6 pt-32 pb-28 md:pt-48 md:px-12 md:pb-36 lg:px-20 lg:pt-56 lg:pb-44 bg-gradient-to-b from-transparent to-black">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="mx-auto max-w-4xl text-center"
                >
                    <p className="text-3xl leading-relaxed font-medium tracking-tight text-white md:text-5xl lg:text-7xl lg:leading-[1.1]">
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-200 via-white to-zinc-400">
                            Lightweight, durable
                        </span>
                        <br />
                        <span className="bg-clip-text text-transparent bg-gradient-to-r from-zinc-500 to-zinc-200">
                            and adventure-ready.
                        </span>
                    </p>
                    <div className="mt-12 flex justify-center gap-4">
                        <div className="h-px w-20 bg-gradient-to-r from-transparent to-zinc-500 my-auto" />
                        <span className="text-sm font-mono tracking-widest text-zinc-500 uppercase">
                            Est. 2024
                        </span>
                        <div className="h-px w-20 bg-gradient-to-l from-transparent to-zinc-500 my-auto" />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
