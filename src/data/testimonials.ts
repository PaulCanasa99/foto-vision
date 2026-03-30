export interface Testimonial {
  id: number;
  name: string;
  role: string;
  content: string;
  rating: number;
  avatar?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "María García",
    role: "Cliente de Retratos",
    content:
      "La calidad de las fotos superó mis expectativas. Capturaron la esencia de mi familia de una manera única. Muy profesionales!",
    rating: 5,
  },
  {
    id: 2,
    name: "Juan Pérez",
    role: "Restauración Digital",
    content:
      "Pude recuperar una foto muy dañada de mis abuelos. El nivel de detalle en la restauración es increíble. Mil gracias!",
    rating: 5,
  },
  {
    id: 3,
    name: "Ana Rodríguez",
    role: "Sesión de Evento",
    content:
      "Excelente atención y puntualidad. Las fotos de la comunión de mi hijo quedaron hermosas. Los recomiendo totalmente.",
    rating: 5,
  },
];
