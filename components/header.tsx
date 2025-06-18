"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Mail } from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const navigationItems = [
    { name: "Rooms", href: "#rooms" },
    { name: "Facilities", href: "#facilities" },
    { name: "Events", href: "#events" },
    { name: "Testimonials", href: "#testimonials" },
    { name: "Gallery", href: "#gallery" },
    { name: "Contact", href: "#contact" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    const targetId = href.substring(1); // Remove the # symbol
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      const headerOffset = 80; // Account for fixed header height
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition =
        elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      });
    }

    // Close mobile menu if open
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled || isMenuOpen
            ? "bg-white backdrop-blur-lg shadow-lg  border-slate-200/20"
            : "bg-transparent"
        }`}
      >
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <div className="flex-shrink-0">
              <h1
                className={`text-2xl lg:text-3xl font-serif font-semibold transition-all duration-300 ${
                  isScrolled || isMenuOpen
                    ? "text-slate-900"
                    : "text-white drop-shadow-md"
                }`}
              >
                GitLanka Hotels
              </h1>
            </div>{" "}
            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative font-medium text-sm tracking-wide transition-all duration-300 hover:scale-105 group cursor-pointer ${
                    isScrolled
                      ? "text-slate-700 hover:text-slate-900"
                      : "text-white/90 hover:text-white drop-shadow-sm"
                  }`}
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-current transition-all duration-300 group-hover:w-full"></span>
                </a>
              ))}
            </nav>
            {/* Desktop CTA & Mobile Menu Button */}
            <div className="flex items-center space-x-4">
              {/* Desktop Contact Info */}
              <div className="hidden xl:flex items-center space-x-4 mr-4">
                <div className="flex items-center space-x-2">
                  <Phone
                    className={`w-4 h-4 ${
                      isScrolled ? "text-slate-600" : "text-white/80"
                    }`}
                  />
                  <span
                    className={`text-sm font-medium ${
                      isScrolled ? "text-slate-700" : "text-white/90"
                    }`}
                  >
                    +94 71 912 7912
                  </span>
                </div>
              </div>

              {/* Book Now Button */}
              <Button
                className={`hidden md:inline-flex px-6 py-2.5 font-semibold text-sm tracking-wide transition-all duration-300 hover:scale-105 hover:shadow-lg ${
                  isScrolled
                    ? "bg-slate-900 text-white hover:bg-slate-800 border-2 border-slate-900"
                    : "bg-white text-slate-900 hover:bg-slate-50 border-2 border-white shadow-lg"
                }`}
              >
                Book Now
              </Button>

              {/* Mobile Menu Button */}
              <button
                onClick={toggleMenu}
                className={`lg:hidden p-2 rounded-lg transition-all duration-300 hover:scale-110 ${
                  isScrolled || isMenuOpen
                    ? "text-slate-900 hover:bg-slate-100"
                    : "text-white hover:bg-white/10 drop-shadow-md"
                }`}
                aria-label="Toggle mobile menu"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeMenu}
          ></div>
          <nav className="absolute top-16 left-0 right-0 bg-white shadow-2xl border-b border-slate-200">
            <div className="container mx-auto px-4 py-6">
              {" "}
              {/* Mobile Navigation Links */}
              <div className="space-y-1">
                {navigationItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="block px-4 py-3 text-slate-700 font-medium hover:bg-slate-50 hover:text-slate-900 rounded-lg transition-all duration-200 hover:translate-x-1 cursor-pointer"
                  >
                    {item.name}
                  </a>
                ))}
              </div>
              {/* Mobile Contact Info */}
              <div className="mt-6 pt-6 border-t border-slate-200">
                <div className="space-y-3">
                  <div className="flex items-center space-x-3 px-4">
                    <Phone className="w-5 h-5 text-slate-600" />
                    <span className="text-slate-700 font-medium">
                      +94 71 912 7912
                    </span>
                  </div>
                  <div className="flex items-center space-x-3 px-4">
                    <Mail className="w-5 h-5 text-slate-600" />
                    <span className="text-slate-700 font-medium">
                      info@heritagepalace.com
                    </span>
                  </div>
                </div>
              </div>
              {/* Mobile CTA Button */}
              <div className="mt-6 px-4">
                <Button
                  onClick={closeMenu}
                  className="w-full bg-slate-900 text-white hover:bg-slate-800 py-3 font-semibold text-base tracking-wide hover:shadow-lg transition-all duration-300"
                >
                  Book Now
                </Button>
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
