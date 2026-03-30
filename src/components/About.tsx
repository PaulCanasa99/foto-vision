"use client";

import Image from "next/image";
import { Reveal } from "./Reveal";

export default function About() {
  return (
    <section id="nosotros" className="py-24 bg-surface-alt">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="section-title">Sobre Nosotros</h2>
            <p className="section-subtitle">
              Pasión, técnica y compromiso para preservar tus momentos más
              importantes.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <Reveal direction="left">
            <div className="space-y-6">
              <div className="space-y-4 text-gray-600 leading-relaxed text-lg font-light">
                <p>
                  En{" "}
                  <span className="text-accent-color font-bold">
                    Foto Vision Digital
                  </span>
                  , no solo tomamos fotos, creamos recuerdos eternos. Con más de
                  25 años de experiencia, nuestro equipo de fotógrafos
                  apasionados se dedica a contar historias a través de la lente.
                </p>
                <p>
                  Creemos que cada imagen es una obra de arte. Por eso,
                  combinamos el arte tradicional de la fotografía con equipos de
                  última generación y técnicas de restauración digital
                  avanzadas.
                </p>
                <p>
                  Nuestra misión es preservar la belleza de los momentos más
                  importantes de tu vida, garantizando una calidad excepcional
                  en cada clic.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right">
            <div className="flex justify-center items-center relative">
              <div className="absolute -inset-4 bg-accent-color/5 rounded-3xl blur-2xl -z-0" />
              <div className="relative bg-white p-12 rounded-3xl shadow-xl border border-black/5 transition-transform duration-500 hover:scale-105 z-10 w-full max-w-md">
                <Image
                  src="/logo.png"
                  alt="Foto Vision Digital Logo"
                  width={320}
                  height={320}
                  className="w-full h-auto"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
