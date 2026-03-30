export interface SizeOption {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category:
    | "identificaciones"
    | "restauraciones"
    | "retratos"
    | "eventos"
    | "productos";
  sizes?: SizeOption[];
}

const standardSizes: SizeOption[] = [
  { label: "10x15", price: 10 },
  { label: "13x18", price: 15 },
  { label: "15x21", price: 20 },
  { label: "20x30", price: 30 },
  { label: "30x45", price: 45 },
];

export const products: Product[] = [
  {
    id: "identificacion",
    title: "Identificación",
    description: "Carnet, Pasaporte y Visas. Listas en 5 minutos.",
    price: 10,
    image: "/carnet_example.png",
    category: "identificaciones",
    sizes: standardSizes,
  },
  {
    id: "restauracion",
    title: "Restauración",
    description: "Recupera fotos antiguas y dañadas. Digitalización HD.",
    price: 30,
    image: "/restoration_after_2_v2.jpeg",
    category: "restauraciones",
    sizes: [
      { label: "Digital", price: 30 },
      { label: "10x15", price: 35 },
      { label: "13x18", price: 40 },
      { label: "15x21", price: 45 },
      { label: "20x30", price: 55 },
      { label: "30x45", price: 75 },
    ],
  },
  {
    id: "estudio",
    title: "Sesiones de Estudio",
    description: "Retratos artísticos, familiares y de perfil profesional.",
    price: 15,
    image: "/portfolio_landscape.png",
    category: "retratos",
    sizes: standardSizes,
  },
  {
    id: "eventos",
    title: "Eventos",
    description: "Cobertura de bodas, bautizos y graduaciones.",
    price: 500,
    image: "/portfolio_event.png",
    category: "eventos",
  },
  {
    id: "cuadros",
    title: "Cuadros y Marcos",
    description:
      "Enmarca tus fotos favoritas con variedad de estilos y tamaños listos para colgar.",
    price: 45,
    image: "/cuadro_fotografico.png",
    category: "productos",
    sizes: [
      { label: "10x15", price: 25 },
      { label: "13x18", price: 30 },
      { label: "15x21", price: 35 },
      { label: "20x30", price: 45 },
      { label: "30x45", price: 65 },
    ],
  },
  {
    id: "impresiones",
    title: "Impresiones",
    description:
      "Imprime tus fotos favoritas en alta calidad. Papel fotográfico profesional en los tamaños que necesites.",
    price: 10,
    image: "/portfolio_retrato_individual_1.jpeg",
    category: "productos",
    sizes: [
      { label: "10x15", price: 10 },
      { label: "13x18", price: 15 },
      { label: "15x21", price: 20 },
      { label: "20x30", price: 30 },
      { label: "30x45", price: 45 },
    ],
  },
];
