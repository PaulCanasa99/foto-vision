export interface PortfolioItem {
  id: number;
  title: string;
  category: "retratos" | "eventos" | "restauraciones" | "identificaciones";
  image: string;
  beforeImage?: string; // Only for restorations
}

export const portfolioItems: PortfolioItem[] = [
  {
    id: 1,
    title: "Retrato Familiar",
    category: "retratos",
    image: "/restoration_after_1.jpeg",
  },
  {
    id: 2,
    title: "Retrato Familiar Clásico",
    category: "retratos",
    image: "/portfolio_retrato_familiar_2.jpeg",
  },
  {
    id: 3,
    title: "Estilo Individual Contemporáneo",
    category: "retratos",
    image: "/portfolio_retrato_individual_1.jpeg",
  },
  {
    id: 4,
    title: "Retrato en Estudio",
    category: "retratos",
    image: "/portfolio_retrato_individual_2.jpeg",
  },
  {
    id: 5,
    title: "Restauración Sesión Comunión",
    category: "restauraciones",
    image: "/restoration_after_3_v2.jpeg",
    beforeImage: "/restoration_before_3_v2.jpeg",
  },
  {
    id: 7,
    title: "Celebración Familiar",
    category: "eventos",
    image: "/portfolio_event.png",
  },
  {
    id: 8,
    title: "Restauración de Foto Antigua",
    category: "restauraciones",
    image: "/restoration_after_1_v2.jpeg",
    beforeImage: "/restoration_before_1_v2.jpeg",
  },
  {
    id: 9,
    title: "Restauración Artística",
    category: "restauraciones",
    image: "/restoration_after_2_v2.jpeg",
    beforeImage: "/restoration_before_2_v2.jpeg",
  },
  {
    id: 10,
    title: "Foto Carnet Estándar",
    category: "identificaciones",
    image: "/carnet_example.png",
  },
];
