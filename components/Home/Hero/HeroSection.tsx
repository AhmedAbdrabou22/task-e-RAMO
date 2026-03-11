"use client";
import Image from "next/image";
import { DM_Sans } from "next/font/google";
import Virtual from "../Body/Virtual";
import "../../../styles/Hero.css";

const dmSans = DM_Sans({
    subsets: ["latin"],
    weight: ["400", "500", "700"],
    variable: "--font-dm-sans",
});

const Hero = () => {
    return (
        <div className="hero" >
            <section className={`hero-section ${dmSans.className}`}>
                <Image
                    src="/assets/hero.jpg"
                    alt="Office workspace"
                    fill
                    priority
                />

                <div className="hero-gradient" />

                <div className="hero-text">
                    <h1>
                        Office That Fit You
                        <br />
                        Creative Way To Work
                    </h1>
                </div>
            </section>

            <div className="hero-virtual">
                <Virtual />
            </div>
        </div>
    );
};

export default Hero;