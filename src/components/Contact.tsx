import { Reveal } from "./Reveal";

export default function Contact() {
  return (
    <section id="contacto" className="py-24 bg-surface-alt">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="section-title">Contáctanos</h2>
            <p className="section-subtitle">
              Estamos aquí para responder tus dudas y agendar tu próxima sesión.
              ¡Hablemos!
            </p>
          </Reveal>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-[1fr_1.5fr] gap-16 bg-white/50 backdrop-blur-sm p-8 md:p-12 rounded-[20px] border border-gray-200">
          <Reveal direction="left">
            <div className="flex flex-col gap-6">
              <div className="flex items-center mb-6">
                {/* ICON */}
                <div className="w-10 h-10 bg-accent-color/20 rounded-full flex items-center justify-center mr-4 text-accent-color shrink-0">
                  📍
                </div>
                <p className="text-gray-600">
                  Calle Gral. Morán 102-B, Arequipa
                </p>
              </div>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-accent-color/20 rounded-full flex items-center justify-center mr-4 text-accent-color shrink-0">
                  📞
                </div>
                <p className="text-gray-600">
                  <a
                    href="https://wa.me/51972756688"
                    target="_blank"
                    title="Chat en WhatsApp"
                    className="hover:text-accent-color transition-colors"
                  >
                    +51 972 756 688
                  </a>
                </p>
              </div>
              <div className="flex items-center mb-6">
                <div className="w-10 h-10 bg-accent-color/20 rounded-full flex items-center justify-center mr-4 text-accent-color shrink-0">
                  📧
                </div>
                <p className="text-gray-600">fotovision.digital25@gmail.com</p>
              </div>
            </div>
          </Reveal>
          <Reveal direction="right" width="100%">
            <div className="w-full h-full min-h-[400px] rounded-[15px] overflow-hidden border border-gray-200 shadow-xl">
              <iframe
                src="https://maps.google.com/maps?q=-16.3999169,-71.5357455&hl=es&z=19&output=embed"
                width="100%"
                height="450"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
