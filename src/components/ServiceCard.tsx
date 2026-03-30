"use client";

import { useState } from "react";
import Image from "next/image";
import { Product } from "@/data/products";
import { useCartStore } from "@/store/useCartStore";
import Card from "./ui/Card";
import Button from "./ui/Button";
import ProductModal from "./ProductModal";

interface ServiceCardProps {
  product: Product;
}

export default function ServiceCard({ product }: ServiceCardProps) {
  const addToCart = useCartStore((state) => state.addToCart);
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <Card
        className="group h-full flex flex-col cursor-pointer"
        onClick={() => setIsModalOpen(true)}
      >
        <div className="w-full h-[280px] relative overflow-hidden bg-gray-50">
          <Image
            src={product.image}
            alt={product.title}
            fill
            className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-4 right-4 z-10">
            <span className="bg-white/90 backdrop-blur-sm text-accent-color font-bold px-3 py-1.5 rounded-full text-sm shadow-lg">
              S/ {product.price}
            </span>
          </div>
        </div>

        <div className="p-8 flex flex-col flex-1">
          <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-accent-color transition-colors duration-300">
            {product.title}
          </h3>

          <p
            className="text-gray-600 text-sm leading-relaxed mb-8 grow"
            dangerouslySetInnerHTML={{
              __html: product.description.replace("\n", "<br/>"),
            }}
          />

          <div className="flex gap-3">
            <Button
              variant="secondary"
              onClick={(e) => {
                e.stopPropagation();
                if (
                  product.category === "identificaciones" ||
                  product.category === "restauraciones"
                ) {
                  setIsModalOpen(true);
                } else {
                  addToCart(product);
                }
              }}
              className="flex-1 gap-3 py-3"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                <path d="M3 6h18" />
                <path d="M16 10a4 4 0 0 1-8 0" />
              </svg>
              <span>
                {product.category === "identificaciones" ||
                product.category === "restauraciones"
                  ? "Configurar"
                  : "Añadir"}
              </span>
            </Button>
            <Button
              variant="outline"
              onClick={(e) => {
                e.stopPropagation();
                setIsModalOpen(true);
              }}
              className="p-3"
              title="Ver detalles y ejemplos"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
            </Button>
          </div>
        </div>
      </Card>

      <ProductModal
        product={product}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
