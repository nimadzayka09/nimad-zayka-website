import React, { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useSettings } from "../context/SettingsContext";

const AUTO_MS = 5600;

export const HeroSlider = () => {
    const { hero_slides } = useSettings();
    const slides = hero_slides && hero_slides.length > 0 ? hero_slides : [];
    const [idx, setIdx] = useState(0);
    const count = slides.length;

    const go = useCallback(
        (next) => setIdx(count === 0 ? 0 : ((next % count) + count) % count),
        [count],
    );

    useEffect(() => {
        if (count === 0) return undefined;
        const t = setInterval(() => go(idx + 1), AUTO_MS);
        return () => clearInterval(t);
    }, [idx, go, count]);

    if (count === 0) return null;
    const current = slides[idx];

    return (
        <section
            data-testid="hero-slider"
            className="relative overflow-hidden bg-brand-black text-brand-parchment"
        >
            <div className="relative sm:h-[82vh] sm:min-h-[560px] sm:max-h-[820px]">
                {/* SLIDE IMAGES */}
                {slides.map((s, i) => (
                    <div
                        key={s.key}
                        data-testid={`hero-slide-${i}`}
                        aria-hidden={i !== idx}
                        className={`hidden sm:block absolute inset-0 transition-opacity duration-[1100ms] ease-out ${
                            i === idx ? "opacity-100" : "opacity-0"
                        }`}
                    >
                        <div
                            className={`absolute inset-0 bg-cover bg-center ${
                                i === idx ? "animate-slow-zoom" : ""
                            }`}
                            style={{ backgroundImage: `url(${s.image})` }}
                        />
                       
                    </div>
                ))}

                {/* Fill the mobile banner with the full image and a soft image backdrop. */}
                <div
                    className="sm:hidden relative aspect-[16/9] overflow-hidden bg-brand-black"
                    aria-hidden="true"
                >
                    <div
                        className="absolute inset-0 scale-110 bg-cover bg-center opacity-60 blur-md"
                        style={{ backgroundImage: `url(${current.image})` }}
                    />
                    <img
                        key={`mobile-hero-${current.key}`}
                        src={current.image}
                        alt=""
                        loading={idx === 0 ? "eager" : "lazy"}
                        fetchPriority={idx === 0 ? "high" : "auto"}
                        decoding="async"
                        className="relative z-10 h-full w-full object-contain"
                    />
                </div>

                {/* Mobile copy sits on a warm, compact panel; desktop keeps the overlay. */}
                <div className="relative z-10 w-full max-w-7xl mx-auto bg-brand-parchment text-brand-black px-4 pt-4 pb-3 sm:bg-transparent sm:text-brand-parchment sm:px-6 sm:pt-0 sm:pb-20 lg:px-8 lg:pb-0 flex items-start sm:absolute sm:inset-0 sm:h-full sm:items-end lg:items-center">
                    <div className="max-w-2xl">
                        <p
                            key={`kicker-${idx}`}
                            data-testid="hero-kicker"
                            className="kicker text-brand-chilli sm:text-brand-turmeric animate-fade-up"
                        >
                            <i className="fa-solid fa-mortar-pestle" />
                            {current.chapter}
                        </p>

                        {current.title && (
                            <h1
                                key={`title-${idx}`}
                                data-testid="hero-slide-title"
                                className="mt-3 sm:mt-5 font-serif text-3xl sm:text-5xl lg:text-7xl leading-[1.05] tracking-tight text-brand-black sm:text-brand-parchment animate-fade-up"
                                lang="hi"
                            >
                                {current.title}
                            </h1>
                        )}

                        {current.subtitle && (
                            <p
                                key={`sub-${idx}`}
                                data-testid="hero-slide-subtitle"
                                className="mt-3 sm:mt-4 text-brand-earth sm:text-brand-parchment/85 text-sm sm:text-base lg:text-lg animate-fade-up"
                            >
                                {current.subtitle}
                            </p>
                        )}

                        <div className="mt-4 sm:mt-8">
                            <Link
                                to={current.cta_to || "/"}
                                data-testid="hero-primary-cta"
                                className="btn-primary-brand"
                            >
                                {current.cta_label}
                                <i className="fa-solid fa-arrow-right text-xs" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* MAIN TAGLINE — subtle, bottom */}
                <div className="absolute bottom-10 right-6 lg:right-12 z-10 hidden md:block max-w-xs text-right">
                    <p
                        data-testid="hero-main-tagline"
                        className="font-serif italic text-brand-turmeric text-lg lg:text-xl leading-snug"
                    >
                        Legacy of Purity · Powered by Women · Driven by Heritage
                    </p>
                </div>
            </div>

            {/* CONTROLS */}
            <div className="absolute top-[clamp(100px,32vw,240px)] sm:top-1/2 left-0 right-0 -translate-y-1/2 z-20 flex items-center justify-between px-3 lg:px-6 pointer-events-none">
                <button
                    data-testid="hero-prev-btn"
                    onClick={() => go(idx - 1)}
                    aria-label="Previous slide"
                    className="pointer-events-auto h-11 w-11 grid place-items-center bg-brand-black/50 hover:bg-brand-chilli border border-white/20 text-brand-parchment transition-colors"
                >
                    <ChevronLeft />
                </button>
                <button
                    data-testid="hero-next-btn"
                    onClick={() => go(idx + 1)}
                    aria-label="Next slide"
                    className="pointer-events-auto h-11 w-11 grid place-items-center bg-brand-black/50 hover:bg-brand-chilli border border-white/20 text-brand-parchment transition-colors"
                >
                    <ChevronRight />
                </button>
            </div>

            {/* DOTS */}
            <div className="hidden sm:flex absolute bottom-5 left-0 right-0 z-20 items-center justify-center gap-3">
                {slides.map((s, i) => (
                    <button
                        key={s.key}
                        data-testid={`hero-dot-${i}`}
                        onClick={() => go(i)}
                        aria-label={`Go to slide ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                            i === idx
                                ? "w-10 bg-brand-turmeric"
                                : "w-5 bg-brand-parchment/40 hover:bg-brand-parchment/70"
                        }`}
                    />
                ))}
            </div>
            <div className="relative z-20 flex sm:hidden items-center justify-center gap-3 bg-brand-parchment pb-4">
                {slides.map((s, i) => (
                    <button
                        key={s.key}
                        data-testid={`hero-dot-${i}`}
                        onClick={() => go(i)}
                        aria-label={`Go to slide ${i + 1}`}
                        className={`h-1.5 rounded-full transition-all ${
                            i === idx
                                ? "w-10 bg-brand-chilli"
                                : "w-5 bg-brand-earth/30 hover:bg-brand-earth/60"
                        }`}
                    />
                ))}
            </div>
        </section>
    );
};

export default HeroSlider;
