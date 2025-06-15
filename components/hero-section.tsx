"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";

const heroImages = [
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1920&h=1080&fit=crop",
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?w=1920&h=1080&fit=crop",
  "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop",
];

export function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroImages.length);
  };

  const prevSlide = () => {
    setCurrentSlide(
      (prev) => (prev - 1 + heroImages.length) % heroImages.length
    );
  };

  return (
    <section className="relative h-screen w-full overflow-hidden bg-slate-50">
      {/* Image Slideshow */}
      <div className="absolute inset-0 w-full h-full">
        {heroImages.map((image, index) => (
          <div
            key={index}
            className={`absolute inset-0 w-full h-full transition-opacity duration-1000 ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            <img
              src={image || "/placeholder.svg"}
              alt={`Hero slide ${index + 1}`}
              className="w-full h-full object-cover"
            />
          </div>
        ))}
      </div>

      {/* Minimal Overlay */}
      <div className="absolute inset-0 bg-black/40 w-full h-full" />

      {/* Content */}
      <div className="relative z-10 flex items-center h-full w-full px-4">
        <div className="max-w-7xl mx-auto w-full">
          <div className="max-w-4xl">
            <div
              className="mb-8 animate-fade-in-up"
              style={{ animationDelay: "0.2s" }}
            >
              <span className="inline-block px-6 py-3 bg-white/95 backdrop-blur-sm text-slate-900 text-sm font-medium tracking-wide uppercase rounded-sm shadow-sm">
                Premium Sri Lankan Hospitality
              </span>
            </div>
            <h1
              className="text-4xl md:text-6xl lg:text-8xl font-serif font-light text-white mb-8 leading-tight text-balance animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              Celebrate.
              <br />
              Relax.
              <br />
              <span className="font-normal text-slate-200">Remember.</span>
            </h1>
            <p
              className="text-lg md:text-xl lg:text-2xl text-white/90 mb-12 max-w-2xl leading-relaxed font-light animate-fade-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              Where Sri Lankan heritage meets contemporary elegance. Create
              extraordinary moments in our thoughtfully designed spaces.
            </p>
            <div
              className="flex flex-col sm:flex-row gap-4 max-w-lg animate-fade-in-up"
              style={{ animationDelay: "0.8s" }}
            >
              <Button
                size="lg"
                className="bg-slate-800 text-white hover:bg-slate-700 px-8 py-6 text-base font-medium hover-minimal shadow-lg hover:shadow-xl transition-all duration-300"
              >
                Book Your Stay
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-2 border-white/80 hover:bg-white/10 bg-white/10 hover:border-white text-white backdrop-blur-sm px-8 py-6 text-base font-medium hover-minimal transition-all duration-300"
              >
                Plan Your Event
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Navigation */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/10 backdrop-blur-sm hover:bg-white/20 p-3 rounded-full transition-all duration-300 hover:scale-110"
      >
        <ChevronLeft className="w-5 h-5 text-white" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-6 top-1/2 transform -translate-y-1/2 z-20 bg-white/10 backdrop-blur-sm hover:bg-white/20 p-3 rounded-full transition-all duration-300 hover:scale-110"
      >
        <ChevronRight className="w-5 h-5 text-white" />
      </button>

      {/* Enhanced Indicators */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-20 flex space-x-3">
        {heroImages.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-2 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-white w-8 shadow-lg"
                : "bg-white/50 w-2 hover:bg-white/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
