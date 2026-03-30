"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Reveal } from "./Reveal";
import Button from "./ui/Button";

export default function Hero() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const scrollToServices = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.getElementById("servicios");
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      id="inicio"
      ref={containerRef}
      className="h-screen flex items-center justify-center text-center relative px-4 overflow-hidden bg-gray-900"
    >
      {/* Parallax Background */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.3)), url('/hero_background.png')",
          }}
        />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="max-w-[900px] w-full text-white relative z-10"
      >
        <Reveal>
          <h1 className="text-5xl md:text-8xl font-bold mb-6 leading-[1.1] tracking-tight">
            Tus Recuerdos, <br />
            <span className="text-brand-light">Eternos.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.4}>
          <p className="text-xl md:text-2xl text-gray-200 mb-12 font-light max-w-2xl mx-auto">
            Estudio de fotografía profesional reconocido por capturar la esencia
            de tus momentos más especiales.
          </p>
        </Reveal>
        <Reveal delay={0.6}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button onClick={scrollToServices} className="px-10 py-4 text-base">
              Ver Servicios
            </Button>
            <Button
              variant="ghost"
              href="#portafolio"
              className="text-white border border-white/20 hover:bg-white/10 px-10 py-4 text-base"
            >
              Portafolio
            </Button>
          </div>
        </Reveal>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] text-white/40 font-bold">
          Scroll
        </span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-brand-light to-transparent">
          <motion.div
            animate={{
              y: [0, 48, 0],
              opacity: [0, 1, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-full h-4 bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
