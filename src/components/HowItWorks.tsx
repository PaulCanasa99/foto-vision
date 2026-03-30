import { Reveal } from "./Reveal";
import Card from "./ui/Card";

const steps = [
  {
    number: "01",
    title: "Solicitud Digital o Presencial",
    description:
      "Envía tus fotos por la web/WhatsApp o agenda una sesión profesional en nuestro estudio.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
        <polyline points="17 8 12 3 7 8" />
        <line x1="12" y1="3" x2="12" y2="15" />
      </svg>
    ),
  },
  {
    number: "02",
    title: "Procesamiento Premium",
    description:
      "Retocamos y preparamos cada imagen con precisión para garantizar colores vibrantes y máxima nitidez.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M12 2v2" />
        <path d="M12 20v2" />
        <path d="m4.93 4.93 1.41 1.41" />
        <path d="m17.66 17.66 1.41 1.41" />
        <path d="M2 12h2" />
        <path d="M20 12h2" />
        <path d="m6.34 17.66-1.41 1.41" />
        <path d="m19.07 4.93-1.41 1.41" />
        <circle cx="12" cy="12" r="4" />
      </svg>
    ),
  },
  {
    number: "03",
    title: "Entrega a tu Medida",
    description:
      "Recoge tu pedido en nuestro local o recíbelo directamente en tu casa con nuestro servicio de delivery.",
    icon: (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="32"
        height="32"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
        <polyline points="3.27 6.96 12 12.01 20.73 6.96" />
        <line x1="12" y1="22.08" x2="12" y2="12" />
      </svg>
    ),
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-surface-alt">
      <div className="section-container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="section-title">¿Cómo Trabajamos?</h2>
            <p className="section-subtitle">
              Un proceso sencillo y profesional diseñado para que tus recuerdos
              sean perfectos.
            </p>
          </Reveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Reveal key={index} delay={index * 0.2}>
              <Card className="p-8 h-full flex flex-col items-center text-center relative hover:border-brand-light/20">
                <span className="absolute top-4 right-6 text-gray-100 font-bold text-6xl -z-0 pointer-events-none select-none">
                  {step.number}
                </span>
                <div className="w-16 h-16 bg-accent-color/5 text-accent-color rounded-2xl flex items-center justify-center mb-6 relative z-10 group-hover:bg-accent-color group-hover:text-white transition-colors duration-500">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {step.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
