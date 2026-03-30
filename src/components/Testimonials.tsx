"use client";

import { Reveal } from "./Reveal";
import Card from "./ui/Card";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-24 bg-surface-alt">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="section-title">Lo que dicen nuestros clientes</h2>
            <p className="section-subtitle">
              Nuestra mayor satisfacción es ver la sonrisa de nuestros clientes
              al recibir sus recuerdos.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <Reveal key={testimonial.id} delay={index * 0.2}>
              <Card className="p-8 h-full flex flex-col items-start hover:border-brand-light/20">
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <svg
                      key={i}
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="#fbbf24"
                      stroke="#fbbf24"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                    </svg>
                  ))}
                </div>

                <blockquote className="text-gray-700 italic leading-relaxed mb-8 flex-1">
                  "{testimonial.content}"
                </blockquote>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-accent-color/10 rounded-full flex items-center justify-center text-accent-color font-bold text-lg border border-accent-color/20">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm leading-none mb-1">
                      {testimonial.name}
                    </h4>
                    <span className="text-xs text-gray-500 font-medium">
                      {testimonial.role}
                    </span>
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
