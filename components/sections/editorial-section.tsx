"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const specs = [
    { label: "Material", value: "Carbon V2" },
    { label: "Endurance", value: "72 Hours" },
    { label: "Weight", value: "320g" },
    { label: "Altitude", value: "8000m+" },
];

export function EditorialSection() {
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    return (
        <section className="bg-black">
            {/* Specs Grid */}
            <div className="grid grid-cols-2 border-t border-white/5 md:grid-cols-4">
                {specs.map((spec, index) => (
                    <motion.div
                        key={spec.label}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        viewport={{ once: true }}
                        className="border-b border-r border-white/5 p-12 text-center last:border-r-0 md:border-b-0 hover:bg-zinc-900/50 transition-colors group"
                    >
                        <p className="mb-4 text-[10px] font-mono uppercase tracking-[0.3em] text-zinc-500 group-hover:text-zinc-300 transition-colors">
                            {spec.label}
                        </p>
                        <p className="font-bold text-white text-4xl md:text-5xl tracking-tighter italic uppercase group-hover:scale-105 transition-transform">
                            {spec.value}
                        </p>
                    </motion.div>
                ))}
            </div>

            {/* Full-width Video/Image Placeholder with digital glow */}
            <div className="relative aspect-[16/9] w-full md:aspect-[21/9] overflow-hidden group">
                {isMounted ? (
                    <video
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 h-full w-full object-cover brightness-50 group-hover:brightness-75 transition-all duration-1000"
                        src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/bcdafadc-cb7e-4cb7-9cbf-edcbaf2360a5_1-cNBCz5fomcLRmm1cTXSBOKCq10VP91.mp4"
                    />
                ) : (
                    <div className="absolute inset-0 bg-zinc-900" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40" />

                {/* Overlay Content */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1 }}
                        className="text-center"
                    >
                        <div className="inline-block px-4 py-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-md mb-6">
                            <span className="text-[10px] font-mono text-white uppercase tracking-[0.2em]">
                                Live Stream
                            </span>
                        </div>
                        <h3 className="text-4xl md:text-7xl font-bold text-white tracking-tighter uppercase italic">
                            Built for{" "}
                            <span className="text-zinc-500">The Edge</span>
                        </h3>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
