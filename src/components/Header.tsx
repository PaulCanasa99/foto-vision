"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { useCartStore } from "@/store/useCartStore";
import CartSidebar from "./CartSidebar";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleCart = useCartStore((state) => state.toggleCart);
  const cartCount = useCartStore((state) => state.getCartCount());

  useEffect(() => {
    const handleScroll = () => {
      // Check if page is scrolled for header styling
      setIsScrolled(window.scrollY > 20);

      // Scroll Spy logic
      const sections = [
        "inicio",
        "servicios",
        "testimonios",
        "nosotros",
        "contacto",
      ];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (
            scrollPosition >= offsetTop &&
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    // Initial call
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { name: "Inicio", id: "inicio" },
    { name: "Servicios", id: "servicios" },
    { name: "Testimonios", id: "testimonios" },
    { name: "Nosotros", id: "nosotros" },
  ];

  const scrollToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
      setIsMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 w-full z-[1000] border-b transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md py-2 shadow-md border-black/5"
          : "bg-transparent py-4 border-transparent"
      }`}
    >
      <nav className="max-w-[1200px] mx-auto flex justify-between items-center px-8">
        <Link
          href="/"
          className="flex items-center"
          onClick={(e) => scrollToSection(e, "inicio")}
        >
          <Image
            src="/logo.png"
            alt="Foto Vision Digital"
            width={180}
            height={60}
            priority
            className={`transition-all duration-300 ${isScrolled ? "h-[50px]" : "h-[65px]"} w-auto`}
          />
        </Link>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 items-center list-none">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                onClick={(e) => scrollToSection(e, item.id)}
                className={`text-xs font-bold uppercase tracking-widest transition-all duration-300 relative py-1 ${
                  activeSection === item.id
                    ? "text-accent-color after:w-full"
                    : `${isScrolled ? "text-gray-700" : "text-white"} hover:text-accent-color after:w-0`
                } after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-accent-color after:transition-all after:duration-300`}
              >
                {item.name}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contacto"
              onClick={(e) => scrollToSection(e, "contacto")}
              className="bg-accent-color text-white px-7 py-2.5 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-accent-hover transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg shadow-blue-900/30"
            >
              Contacto
            </a>
          </li>
          <li className="ml-2 border-l border-gray-200 pl-4">
            <button
              onClick={toggleCart}
              className={`relative p-2 transition-colors ${isScrolled ? "text-gray-800" : "text-white"} hover:text-accent-color`}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
              </svg>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold h-5 w-5 flex items-center justify-center rounded-full animate-bounce">
                  {cartCount}
                </span>
              )}
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <div
          className={`md:hidden text-2xl cursor-pointer z-[1001] ${isScrolled ? "text-gray-800" : "text-white"}`}
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <div className="w-6 h-5 flex flex-col justify-between items-end">
            <span
              className={`h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? "w-6 translate-y-2 -rotate-45" : "w-6"}`}
            ></span>
            <span
              className={`h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? "opacity-0" : "w-4"}`}
            ></span>
            <span
              className={`h-0.5 bg-current transition-all duration-300 ${isMenuOpen ? "w-6 -translate-y-2.5 rotate-45" : "w-5"}`}
            ></span>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <div
          className={`fixed top-0 right-0 h-screen w-full sm:w-[350px] bg-white shadow-2xl transform transition-transform duration-500 ease-in-out z-[1000] flex flex-col p-12 ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}
        >
          <div className="mb-12">
            <Image
              src="/logo.png"
              alt="Logo"
              width={150}
              height={50}
              className="h-10 w-auto"
            />
          </div>
          <ul className="flex flex-col gap-6 list-none w-full">
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`text-2xl font-bold transition-colors ${activeSection === item.id ? "text-accent-color" : "text-gray-900"}`}
                  onClick={(e) => scrollToSection(e, item.id)}
                >
                  {item.name}
                </a>
              </li>
            ))}
            <li className="mt-4">
              <a
                href="#contacto"
                className="inline-block bg-accent-color text-white px-8 py-4 rounded-full text-sm font-bold uppercase tracking-widest"
                onClick={(e) => scrollToSection(e, "contacto")}
              >
                Contacto
              </a>
            </li>
          </ul>
        </div>
      </nav>
      <CartSidebar />
    </header>
  );
}
