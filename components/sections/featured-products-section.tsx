"use client";

import { FadeImage } from "@/components/fade-image";
import { motion } from "framer-motion";

const features = [
    {
        title: "Thermal Precision",
        description: "Innovation",
        image: "https://images.unsplash.com/photo-1510312305653-8ed496efae75?q=80&w=1000",
        className: "md:col-span-2 md:row-span-1",
    },
    {
        title: "Carbon Matrix",
        description: "Performance",
        image: "https://images.unsplash.com/photo-1558611848-73f7eb4001a1?q=80&w=1000",
        className: "md:col-span-1 md:row-span-2",
    },
    {
        title: "Atmospheric Shield",
        description: "Durability",
        image: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?q=80&w=1000",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Orbital Tracking",
        description: "Navigation",
        image: "https://images.unsplash.com/photo-1508873535684-277a3cbcc4e8?q=80&w=1000",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Lumina Vision",
        description: "Visibility",
        image: "https://images.unsplash.com/photo-1478760329108-5c3ed9d495a0?q=80&w=1000",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Ignis Core",
        description: "Comfort",
        image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?q=80&w=1000",
        className: "md:col-span-1 md:row-span-1",
    },
];

export function FeaturedProductsSection() {
    return (
        <section id="technology" className="bg-black py-32">
            {/* Section Title */}
            <div className="px-6 mb-20 md:px-12 lg:px-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-8"
                >
                    <h2 className="text-4xl md:text-7xl font-bold tracking-tighter text-white uppercase italic leading-[0.9]">
                        Core <span className="text-zinc-600">Technologies</span>
                    </h2>
                    <p className="max-w-xs text-sm font-mono text-zinc-500 uppercase tracking-widest leading-relaxed">
                        The intersection of aerospace engineering and outdoor
                        survival.
                    </p>
                </motion.div>
            </div>

            {/* Features Bento Grid */}
            <div className="px-6 md:px-12 lg:px-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
                    {features.map((feature, index) => (
                        <motion.div
                            key={feature.title}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`group relative overflow-hidden rounded-[2.5rem] bg-zinc-900 border border-white/5 ${feature.className}`}
                        >
                            {/* Image */}
                            <FadeImage
                                src={feature.image}
                                alt={feature.title}
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-50 group-hover:opacity-100"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                            {/* Content */}
                            <div className="absolute inset-0 p-10 flex flex-col justify-end">
                                <p className="mb-2 text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-400">
                                    {feature.description}
                                </p>
                                <h3 className="text-white text-3xl font-bold tracking-tight uppercase italic">
                                    {feature.title}
                                </h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
