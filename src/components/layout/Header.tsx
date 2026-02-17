"use strict";
"use client";

import * as React from "react";
import Link from "next/link";
import { siteConfig } from "@/data/config";
import { Button } from "@/components/ui/button";
import { Menu, X, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
    const [isOpen, setIsOpen] = React.useState(false);
    const [scrolled, setScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "sticky top-0 z-50 w-full transition-all duration-300 border-b border-transparent",
                scrolled ? "bg-white/95 backdrop-blur shadow-sm border-gray-200 py-2" : "bg-white py-4"
            )}
        >
            <div className="container mx-auto px-4 flex items-center justify-between">
                {/* LOGO */}
                <Link href="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
                    <span className="bg-m10-secondary text-m10-primary px-2 py-1 rounded-sm font-heading">M10</span>
                    <span className="hidden sm:inline-block font-heading text-m10-secondary">GRÚAS</span>
                </Link>

                {/* DESKTOP NAV */}
                <nav className="hidden lg:flex items-center gap-8">
                    {siteConfig.menu.map((item) => (
                        <div key={item.name} className="relative group">
                            <Link
                                href={item.href}
                                className="text-sm font-medium text-gray-700 hover:text-m10-primary transition-colors flex items-center gap-1"
                            >
                                {item.name}
                                {item.submenu && <ChevronDown size={14} />}
                            </Link>

                            {/* DROPDOWN */}
                            {item.submenu && (
                                <div className="absolute top-full left-0 w-48 bg-white shadow-lg rounded-md border border-gray-100 p-2 hidden group-hover:block animate-in fade-in slide-in-from-top-2 pt-4">
                                    <div className="flex flex-col gap-1">
                                        {item.submenu.map((sub) => (
                                            <Link
                                                key={sub.name}
                                                href={sub.href}
                                                className="text-sm text-gray-600 hover:text-m10-primary hover:bg-gray-50 px-3 py-2 rounded-md"
                                            >
                                                {sub.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ))}
                </nav>

                {/* ACTIONS */}
                <div className="hidden lg:flex items-center gap-4">
                    <Button asChild className="bg-m10-primary text-black hover:bg-m10-primary/90 font-bold uppercase tracking-wide">
                        <Link href={siteConfig.links.cotizar_external} target="_blank">
                            Cotizar Aquí
                        </Link>
                    </Button>
                </div>

                {/* MOBILE TOGGLE */}
                <button
                    className="lg:hidden p-2 text-gray-600"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* MOBILE MENU */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="lg:hidden bg-white border-t border-gray-100 overflow-hidden"
                    >
                        <div className="container mx-auto px-4 py-6 flex flex-col gap-4">
                            {siteConfig.menu.map((item) => (
                                <div key={item.name} className="flex flex-col">
                                    <Link
                                        href={item.href}
                                        onClick={() => !item.submenu && setIsOpen(false)}
                                        className="text-lg font-medium py-2 border-b border-gray-50"
                                    >
                                        {item.name}
                                    </Link>
                                    {item.submenu && (
                                        <div className="pl-4 flex flex-col gap-2 mt-2">
                                            {item.submenu.map(sub => (
                                                <Link
                                                    key={sub.name}
                                                    href={sub.href}
                                                    onClick={() => setIsOpen(false)}
                                                    className="text-gray-500 py-1"
                                                >
                                                    {sub.name}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            ))}
                            <div className="mt-4">
                                <Button className="w-full bg-m10-primary text-black font-bold" asChild>
                                    <Link href={siteConfig.links.cotizar_external} target="_blank">Cotizar Ahora</Link>
                                </Button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
