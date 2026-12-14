"use client";

import React, { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { siteConfig } from "@/config/siteConfig";
import { ContactModal } from "./ContactModal";
import { FileText, FileDown, ArrowUpRight, Sparkles, Play, ChevronDown } from "lucide-react";

export function Hero() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isCollectionMenuOpen, setIsCollectionMenuOpen] = useState(false);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const collectionMenuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (
        collectionMenuRef.current &&
        !collectionMenuRef.current.contains(event.target as Node)
      ) {
        setIsCollectionMenuOpen(false);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsCollectionMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Enforce muted properties prior to playback for reliable cross-browser autoplay
    video.defaultMuted = true;
    video.muted = true;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      video.autoplay = false;
      video.pause();
    }

    const attemptAutoplay = async () => {
      await Promise.resolve();
      if (prefersReducedMotion) {
        video.autoplay = false;
        if (!video.paused) {
          video.pause();
        }
        setAutoplayBlocked(true);
        return;
      }

      try {
        if (video.paused) {
          await video.play();
        }
        setAutoplayBlocked(false);
      } catch {
        setAutoplayBlocked(true);
      }
    };

    attemptAutoplay();
  }, []);

  const handleManualPlay = async () => {
    const video = videoRef.current;
    if (!video) return;
    try {
      video.muted = true;
      await video.play();
      setAutoplayBlocked(false);
    } catch {
      setAutoplayBlocked(true);
    }
  };

  return (
    <>
      <section className="relative w-full overflow-hidden pt-10 pb-16 sm:pt-14 sm:pb-24 lg:pt-16 lg:pb-24 bg-[#FAF8F5] border-b border-[#E7E0D4]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 lg:gap-8 items-center">
            {/* Left Column: Editorial Headline & Actions (7 cols on lg) */}
            <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
              {/* Artisanal Heritage Tag */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E7E0D4] shadow-2xs">
                <Sparkles className="w-3.5 h-3.5 text-[#B38A38]" />
                <span className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#785A1D]">
                  {siteConfig.companyName}
                </span>
              </div>

              {/* Headline */}
              <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[#1C1917] break-words uppercase">
                {siteConfig.tagline}
              </h1>

              {/* Supporting Description */}
              <p className="text-sm sm:text-base lg:text-lg text-[#44403C] font-light max-w-xl leading-relaxed">
                Antique & Silver-Coated Brass Idols for wholesalers, retailers and bulk buyers. Wide range of designs, multiple sizes, custom orders and flexible bulk supply.
              </p>

              {/* Two Primary Actions */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-3.5">
                {/* 1. EXPLORE OUR COLLECTION (2 Catalogue PDF Options) */}
                <div className="relative w-full sm:w-auto" ref={collectionMenuRef}>
                  <button
                    type="button"
                    onClick={() => setIsCollectionMenuOpen((prev) => !prev)}
                    aria-expanded={isCollectionMenuOpen}
                    aria-haspopup="menu"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-5 sm:px-6 py-3.5 rounded-full bg-[#1C1917] text-white text-xs font-semibold tracking-wider uppercase shadow-md hover:bg-[#292524] transition-all cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-[#C5A059]" />
                    <span>EXPLORE OUR COLLECTION</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 opacity-80 transition-transform duration-200 ${
                        isCollectionMenuOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isCollectionMenuOpen && (
                    <div
                      role="menu"
                      aria-label="Catalogue PDF Options"
                      className="absolute left-0 mt-2 w-full sm:w-80 rounded-2xl bg-white border border-[#E7E0D4] shadow-2xl p-2 z-50 space-y-1"
                    >
                      <div className="px-3 py-1.5 border-b border-[#F0EAE1]">
                        <p className="text-[10px] uppercase tracking-widest font-semibold text-[#785A1D]">
                          Select Catalogue PDF
                        </p>
                      </div>

                      {/* Option 1: Antique Brass Idol */}
                      <div className="flex items-center justify-between gap-2 rounded-xl hover:bg-[#FAF8F5] transition-colors p-1.5">
                        <a
                          href={siteConfig.cataloguePdfPath}
                          target="_blank"
                          rel="noopener noreferrer"
                          role="menuitem"
                          onClick={() => setIsCollectionMenuOpen(false)}
                          className="flex-1 flex items-center justify-between px-2 py-1.5 text-left"
                        >
                          <div>
                            <p className="font-serif text-sm font-semibold text-[#1C1917]">
                              Antique Brass Idol
                            </p>
                            <p className="text-[11px] text-[#785A1D]">
                              View Official Catalogue PDF
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#B38A38] shrink-0" />
                        </a>
                        <a
                          href={siteConfig.cataloguePdfPath}
                          download="Advaita-Tattva-Antique-Brass-Catalogue.pdf"
                          onClick={() => setIsCollectionMenuOpen(false)}
                          className="p-2 rounded-lg border border-[#E7E0D4] bg-white text-[#44403C] hover:text-[#B38A38] hover:border-[#B38A38] transition-colors"
                          title="Download Antique Brass Idol PDF"
                          aria-label="Download Antique Brass Idol PDF"
                        >
                          <FileDown className="w-4 h-4" />
                        </a>
                      </div>

                      {/* Option 2: Silver Brass Idol */}
                      <div className="flex items-center justify-between gap-2 rounded-xl hover:bg-[#FAF8F5] transition-colors p-1.5">
                        <a
                          href={siteConfig.silverCataloguePdfPath}
                          target="_blank"
                          rel="noopener noreferrer"
                          role="menuitem"
                          onClick={() => setIsCollectionMenuOpen(false)}
                          className="flex-1 flex items-center justify-between px-2 py-1.5 text-left"
                        >
                          <div>
                            <p className="font-serif text-sm font-semibold text-[#1C1917]">
                              Silver Brass Idol
                            </p>
                            <p className="text-[11px] text-[#785A1D]">
                              View Silver Brass Catalogue PDF
                            </p>
                          </div>
                          <ArrowUpRight className="w-4 h-4 text-[#B38A38] shrink-0" />
                        </a>
                        <a
                          href={siteConfig.silverCataloguePdfPath}
                          download="Advaita-Tattva-Silver-Brass-Catalogue.pdf"
                          onClick={() => setIsCollectionMenuOpen(false)}
                          className="p-2 rounded-lg border border-[#E7E0D4] bg-white text-[#44403C] hover:text-[#B38A38] hover:border-[#B38A38] transition-colors"
                          title="Download Silver Brass Idol PDF"
                          aria-label="Download Silver Brass Idol PDF"
                        >
                          <FileDown className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                {/* 2. Inquiry for Bulk/B2B */}
                <button
                  type="button"
                  onClick={() => setIsContactOpen(true)}
                  className="w-full sm:w-auto inline-flex items-center justify-center px-6 py-3.5 rounded-full border border-[#D8CCBD] bg-white text-xs font-semibold tracking-wider uppercase text-[#1C1917] hover:border-[#B38A38] hover:text-[#B38A38] hover:shadow-xs transition-all active:scale-[0.98] cursor-pointer"
                >
                  Inquiry for Bulk/B2B
                </button>
              </div>

              {/* Craftsmanship Reassurance */}
              <div className="pt-6 border-t border-[#E7E0D4] grid grid-cols-3 gap-2 sm:gap-4 max-w-lg text-[11px] sm:text-xs text-[#44403C]">
                <div>
                  <p className="font-serif font-bold text-[#1C1917] text-sm sm:text-base">100%</p>
                  <p className="text-[10px] sm:text-[11px] text-[#785A1D]">Solid Brass Idol</p>
                </div>
                <div>
                  <p className="font-serif font-bold text-[#1C1917] text-sm sm:text-base">2 Categories</p>
                  <p className="text-[10px] sm:text-[11px] text-[#785A1D]">Buddha &amp; Hindu</p>
                </div>
                <div>
                  <p className="font-serif font-bold text-[#1C1917] text-sm sm:text-base">Custom</p>
                  <p className="text-[10px] sm:text-[11px] text-[#785A1D]">Sizes on Request</p>
                </div>
              </div>
            </div>

            {/* Right Column: Vertical 9:16 Smartphone-Sized Video Showcase with Ambient Brass Atmosphere (5 cols on lg) */}
            <div className="lg:col-span-5 relative flex items-center justify-center lg:justify-end py-2 sm:py-4">
              {/* Premium Ambient  Brass Aura & Blurred Silhouettes (Behind Video) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -m-8 sm:-m-12 flex items-center justify-center overflow-visible select-none z-0"
              >
                {/* 1. Warm Golden Light Gradient Halo (Diffuse Radial Aura) */}
                <div className="absolute w-[340px] sm:w-[440px] md:w-[480px] lg:w-[520px] aspect-square rounded-full bg-[radial-gradient(circle_at_center,rgba(212,178,111,0.28)_0%,rgba(244,235,215,0.48)_38%,rgba(250,248,245,0)_72%)] blur-2xl sm:blur-3xl animate-ambient-pulse" />

                {/* 2. Concentric Brass Prabhavali Rings (Temple Halo Motifs) */}
                <div className="absolute w-[290px] sm:w-[360px] md:w-[390px] lg:w-[420px] aspect-square rounded-full border border-[#B38A38]/20 animate-spin-ultra-slow" />
                <div className="absolute w-[330px] sm:w-[410px] md:w-[440px] lg:w-[480px] aspect-square rounded-full border border-dashed border-[#C5A059]/15 animate-reverse-spin-slow" />

                {/* 3. Subtle  Brass Sculpture Silhouette 1 (Top-Left Shoulder: Buddha under Bodhi Tree Canopy) */}
                <div className="absolute -top-4 -left-4 sm:-top-8 sm:-left-8 w-40 sm:w-52 aspect-square opacity-20 sm:opacity-22 blur-2xl animate-float-drift">
                  <Image
                    src="/products/buddha-bodhi-tree.jpg"
                    alt=""
                    width={220}
                    height={220}
                    sizes="(max-width: 640px) 160px, 220px"
                    className="w-full h-full object-contain filter sepia-[0.35] contrast-105 pointer-events-none"
                  />
                </div>

                {/* 4. Subtle  Brass Sculpture Silhouette 2 (Bottom-Right Shoulder: Lord Ganesha Ornate Arch) */}
                <div className="absolute -bottom-4 -right-4 sm:-bottom-8 sm:-right-8 w-40 sm:w-52 aspect-square opacity-18 sm:opacity-20 blur-2xl animate-float-drift-reverse">
                  <Image
                    src="/products/lord-ganesha.jpg"
                    alt=""
                    width={220}
                    height={220}
                    sizes="(max-width: 640px) 160px, 220px"
                    className="w-full h-full object-contain filter sepia-[0.35] contrast-105 pointer-events-none"
                  />
                </div>

                {/* 5. Center Soft Brass Reflection Behind Phone Glass */}
                <div className="absolute w-[180px] sm:w-[220px] aspect-square rounded-full bg-[#B38A38]/12 blur-xl" />
              </div>

              {/* Existing Vertical Smartphone-Sized Video Frame (Focal Point) */}
              <div
                id="hero-video-frame"
                className="relative z-10 w-[220px] sm:w-[245px] md:w-[255px] lg:w-[275px] xl:w-[290px] aspect-[9/16] rounded-[2rem] p-1.5 bg-[#1C1917] ring-1 ring-[#B38A38]/40 shadow-[0_20px_50px_-10px_rgba(28,25,23,0.22),0_0_40px_rgba(212,178,111,0.2)] transition-shadow duration-500"
              >
                <div className="relative w-full h-full rounded-[1.625rem] overflow-hidden bg-[#1C1917]">
                  <video
                    ref={videoRef}
                    src="/videos/advaita-tattva-hero.mp4"
                    poster="/videos/advaita-tattva-hero-poster.jpg"
                    width={1080}
                    height={1920}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    disablePictureInPicture
                    onPlay={() => setAutoplayBlocked(false)}
                    className="w-full h-full object-cover block"
                    aria-label="Advaita Tattva  brass idol craftsmanship showcase"
                  />

                  {/* Subtle fallback play button shown only if browser autoplay is restricted */}
                  {autoplayBlocked && (
                    <button
                      type="button"
                      onClick={handleManualPlay}
                      aria-label="Play showcase video"
                      className="absolute inset-0 flex items-center justify-center bg-[#1C1917]/30 backdrop-blur-[2px] transition-opacity hover:bg-[#1C1917]/40 cursor-pointer"
                    >
                      <span className="w-12 h-12 rounded-full bg-[#FAF8F5]/90 text-[#1C1917] border border-[#B38A38]/50 flex items-center justify-center shadow-sm">
                        <Play className="w-5 h-5 fill-current ml-0.5" />
                      </span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reusable Contact Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />
    </>
  );
}
