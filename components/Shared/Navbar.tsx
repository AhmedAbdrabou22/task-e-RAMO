


"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import Button from "./Buttons/Button";
import ButtonSecondary from "./Buttons/ButttonsSecondary";
import { MdOutlinePerson } from "react-icons/md";

import "../../styles/NavBar.css";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },
        { name: "Products", href: "/products" },
        { name: "How It Works", href: "/how-it-works" },
        { name: "Contact Us", href: "/contact" },
        { name: "Membership", href: "/membership" },
    ];

    return (
        <nav className="navbar">
            <div className="navbar-container">

                {/* Logo */}
                <div className="navbar-logo">
                    <Image src="/assets/logo.png" alt="Chair Location Logo" width={40} height={40} />
                </div>

                {/* Desktop Links */}
                <div className="navbar-links">
                    {navLinks.map((link) => (
                        <Link key={link.name} href={link.href}>
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Desktop Right */}
                <div className="navbar-right">
                    <select className="navbar-select">
                        <option>العربية 🇸🇦</option>
                        <option>English 🇺🇸</option>
                    </select>
                    <Button text="Create Account" />
                    <ButtonSecondary text="Login" icon={<MdOutlinePerson />} />
                </div>

                {/* Hamburger (mobile only) */}
                <button
                    className={`navbar-hamburger ${menuOpen ? "open" : ""}`}
                    onClick={() => setMenuOpen(!menuOpen)}
                    aria-label="Toggle menu"
                >
                    <span />
                    <span />
                    <span />
                </button>
            </div>

            
            <div className={`navbar-mobile-menu ${menuOpen ? "active" : ""}`}>
                <div className="mobile-links">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            href={link.href}
                            onClick={() => setMenuOpen(false)}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                <div className="mobile-actions">
                    <select className="navbar-select">
                        <option>العربية 🇸🇦</option>
                        <option>English 🇺🇸</option>
                    </select>
                    <Button text="Create Account" />
                    <ButtonSecondary text="Login" icon={<MdOutlinePerson />} />
                </div>
            </div>
        </nav>
    );
};

export default Navbar;