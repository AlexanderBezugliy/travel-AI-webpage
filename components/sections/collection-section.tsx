"use client";

import { FadeImage } from "@/components/fade-image";
import { motion } from "framer-motion";

const accessories = [
    {
        id: 1,
        name: "Expedition Backpack",
        description: "65L technical pack with carbon-fiber frame",
        price: "$299",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=1000",
        className: "md:col-span-2 md:row-span-2",
    },
    {
        id: 2,
        name: "Summit Boots",
        description: "Vibram® sole mountain footwear",
        price: "$245",
        image: "https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?q=80&w=1000",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        id: 3,
        name: "Precision Compass",
        description: "Mirror-sighting global navigation",
        price: "$85",
        image: "https://images.unsplash.com/photo-1521405924368-64c5b84bec60?q=80&w=1000",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        id: 4,
        name: "Adventure Flask",
        description: "Titanium insulated thermal bottle",
        price: "$120",
        image: "https://images.unsplash.com/photo-1589156191108-c762ff4b96ab?q=80&w=1000",
        className: "md:col-span-1 md:row-span-2",
    },
    {
        id: 5,
        name: "Field Watch",
        description: "Solar-powered sapphire glass chronometer",
        price: "$450",
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1000",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        id: 6,
        name: "Peak Optics",
        description: "Polarized HD lens mountaineering goggles",
        price: "$185",
        image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?q=80&w=1000",
        className: "md:col-span-1 md:row-span-1",
    },
];

export function CollectionSection() {
    return (
        <section id="accessories" className="bg-black py-24">
            <div className="px-6 md:px-12 lg:px-20 mb-16">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row md:items-end justify-between gap-6"
                >
                    <div>
                        <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white uppercase italic">
                            Gear{" "}
                            <span className="text-zinc-500">Essentials</span>
                        </h2>
                        <p className="mt-4 text-zinc-400 max-w-md">
                            High-performance equipment engineered for the most
                            demanding environments on Earth.
                        </p>
                    </div>
                    <button className="px-8 py-4 bg-white text-black text-sm font-bold uppercase tracking-widest hover:bg-zinc-200 transition-colors">
                        View All Collection
                    </button>
                </motion.div>
            </div>

            {/* Bento Grid */}
            <div className="px-6 md:px-12 lg:px-20">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                    {accessories.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            viewport={{ once: true }}
                            className={`group relative overflow-hidden rounded-3xl border border-white/5 bg-zinc-900/50 backdrop-blur-sm ${item.className}`}
                        >
                            <FadeImage
                                src={item.image}
                                alt={item.name}
                                fill
                                className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                            />

                            {/* Glass Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-100 transition-opacity duration-500" />

                            {/* Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end transform transition-transform duration-500">
                                <div className="flex justify-between items-end gap-4">
                                    <div>
                                        <span className="text-xs font-mono text-zinc-400 tracking-widest uppercase mb-2 block">
                                            {item.price}
                                        </span>
                                        <h3 className="text-2xl font-bold text-white leading-tight">
                                            {item.name}
                                        </h3>
                                        <p className="text-sm text-zinc-400 mt-2 line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                            {item.description}
                                        </p>
                                    </div>
                                    <div className="h-12 w-12 rounded-full border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 hover:bg-white hover:text-black">
                                        <svg
                                            width="20"
                                            height="20"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M5 12h14M12 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
