"use client";

import Link from "next/link";
import Image from "next/image";
import { MagnifyingGlassIcon, ShoppingCartIcon } from "@heroicons/react/24/outline";
import { Button } from "../ui/Button";

const navigation = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Services", href: "/services" },
    { name: "Products", href: "/products" },
    { name: "Case Studies", href: "/case-studies" },
    { name: "Contact", href: "/contact" },
];

export default function Header() {
    return (
        <header className="bg-[#1d4ed8] text-white">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-8">
                <div className="flex h-20 items-center justify-between gap-8">
                    {/* Logo Section */}
                    <div className="flex shrink-0 items-center gap-3">
                        <Link href="/" className="flex items-center gap-2">
                            <div className="relative h-20 w-20">
                                <Image
                                    src="/logo.png"
                                    alt="Tatva Networks Logo"
                                    fill
                                    className="object-contain"
                                    priority
                                />
                            </div>
                        </Link>
                    </div>

                    {/* Navigation Links */}
                    <nav className="hidden md:flex ml-auto gap-8">
                        {navigation.map((item) => (
                            <Link
                                key={item.name}
                                href={item.href}
                                className="text-sm font-medium hover:text-white/80 transition-colors"
                            >
                                {item.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Actions Section */}
                    <div className="flex items-center gap-4">
                        {/* Search Bar */}
                        <div className="relative hidden lg:block">
                            <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                                <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" aria-hidden="true" />
                            </div>
                            <input
                                type="text"
                                name="search"
                                id="search"
                                className="block w-64 rounded-md border-0 bg-white py-2 pl-10 pr-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-indigo-500 sm:text-sm sm:leading-6"
                                placeholder="Search"
                            />
                        </div>

                        {/* Cart Button */}
                        <Button icon={<ShoppingCartIcon />} variant="filled">
                            Cart
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    );
}
