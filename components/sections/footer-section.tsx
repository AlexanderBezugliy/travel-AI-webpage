"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const footerLinks = {
    explore: [
        { label: "Products", href: "#products" },
        { label: "Technology", href: "#technology" },
        { label: "Gallery", href: "#gallery" },
        { label: "Accessories", href: "#accessories" },
    ],
    about: [
        { label: "Our Story", href: "#" },
        { label: "Team", href: "#" },
        { label: "Careers", href: "#" },
        { label: "Contact", href: "#" },
    ],
    service: [
        { label: "FAQ", href: "#" },
        { label: "Shipping", href: "#" },
        { label: "Returns", href: "#" },
        { label: "Warranty", href: "#" },
    ],
};

export function FooterSection() {
    return (
        <footer className="bg-black h-[40vh] flex flex-col justify-between border-t border-white/5 pt-12">
            {/* Main Footer Content */}
            <div className="px-6 md:px-12 lg:px-20">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-5">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1 lg:col-span-2">
                        <Link
                            href="/"
                            className="text-3xl font-bold tracking-tighter text-white uppercase italic"
                        >
                            TRAVEL
                        </Link>
                        <p className="mt-4 max-w-xs text-sm leading-relaxed text-zinc-500 font-mono uppercase tracking-tight">
                            Premium outdoor gear engineered for the modern
                            explorer. Lightweight, durable, adventure-ready.
                        </p>
                    </div>

                    {/* Explore */}
                    <div>
                        <h4 className="mb-4 text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                            Explore
                        </h4>
                        <ul className="space-y-2">
                            {footerLinks.explore.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-zinc-500 transition-colors hover:text-white"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* About */}
                    <div>
                        <h4 className="mb-4 text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                            About
                        </h4>
                        <ul className="space-y-2">
                            {footerLinks.about.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-zinc-500 transition-colors hover:text-white"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Service */}
                    <div>
                        <h4 className="mb-4 text-xs font-mono font-bold text-zinc-400 uppercase tracking-widest">
                            Service
                        </h4>
                        <ul className="space-y-2">
                            {footerLinks.service.map((link) => (
                                <li key={link.label}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-zinc-500 transition-colors hover:text-white"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/5 px-6 py-6 md:px-12 lg:px-20">
                <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
                    <p className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.2em]">
                        &copy; 2026 TRAVEL. DESIGNED FOR THE UNKNOWN.
                    </p>

                    {/* Social Links */}
                    <div className="flex items-center gap-6">
                        {["Instagram", "Twitter", "YouTube"].map((social) => (
                            <Link
                                key={social}
                                href="#"
                                className="text-[10px] font-mono text-zinc-600 transition-colors hover:text-white uppercase tracking-[0.2em]"
                            >
                                {social}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
