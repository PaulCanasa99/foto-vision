"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";
import Card from "./ui/Card";
import Button from "./ui/Button";
import BeforeAfterSlider from "./BeforeAfterSlider";
import UploadZone from "./UploadZone";
import { Product, SizeOption } from "@/data/products";
import { portfolioItems } from "@/data/portfolio";

interface ProductModalProps {
  product: Product;
  isOpen: boolean;
  onClose: () => void;
}

export default function ProductModal({
  product,
  isOpen,
  onClose,
}: ProductModalProps) {
  const addToCart = useCartStore((state) => state.addToCart);
  const [uploadedUrl, setUploadedUrl] = useState<string | null>(null);
  const [pendingFiles, setPendingFiles] = useState<File[]>([]);
  const [selectedSize, setSelectedSize] = useState<SizeOption | undefined>(
    product.sizes?.[0]
  );

  const isImpresiones = product.id === "impresiones";
  const hasUploadedPhotos = isImpresiones
    ? pendingFiles.length > 0
    : !!uploadedUrl;

  const handleClose = () => {
    setUploadedUrl(null);
    setPendingFiles([]);
    onClose();
  };

  // Filter portfolio items that match this product's category
  const relevantPortfolio = portfolioItems.filter(
    (item) => item.category === product.category
  );

  const handleAddToCart = () => {
    if (isImpresiones && pendingFiles.length > 0) {
      addToCart(
        product,
        undefined,
        selectedSize?.label,
        selectedSize?.price,
        undefined,
        pendingFiles
      );
    } else {
      addToCart(
        product,
        uploadedUrl || undefined,
        selectedSize?.label,
        selectedSize?.price
      );
    }
    handleClose();
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        />

        {/* Modal Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-white rounded-3xl overflow-hidden shadow-2xl flex flex-col md:flex-row"
        >
          {/* Left Side: Product Info & Upload */}
          <div className="w-full md:w-1/2 p-8 overflow-y-auto">
            <button
              onClick={handleClose}
              className="absolute top-4 left-4 p-2 hover:bg-gray-100 rounded-full transition-colors md:hidden"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path d="M19 12H5M12 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="mb-6">
              <span className="text-accent-color font-bold text-xs uppercase tracking-widest mb-2 block">
                {product.category}
              </span>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">
                {product.title}
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                {product.description}
              </p>
              <div className="text-2xl font-bold text-gray-900">
                S/ {selectedSize?.price ?? product.price}
              </div>
            </div>

            {/* Upload Section for Digital-capable products */}
            {(product.category === "identificaciones" ||
              product.category === "restauraciones" ||
              product.id === "impresiones") && (
              <div className="mb-8">
                <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">
                  {isImpresiones
                    ? "Selecciona tus fotos para imprimir"
                    : "Sube tu foto para trabajar"}
                </h3>
                {isImpresiones && (
                  <p className="text-xs text-gray-500 mb-4">
                    Se subirán al enviar la cotización por WhatsApp
                  </p>
                )}
                <UploadZone
                  multiple={isImpresiones}
                  deferUpload={isImpresiones}
                  onUploadComplete={(url) => setUploadedUrl(url)}
                  onFilesReady={isImpresiones ? setPendingFiles : undefined}
                />
              </div>
            )}
            {/* Size Selector */}
            {product.sizes && product.sizes.length > 0 && (
              <div className="mb-8">
                <h3 className="text-sm font-bold text-gray-900 mb-4 uppercase tracking-wider">
                  Selecciona el tamaño (cm)
                </h3>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size.label}
                      onClick={() => setSelectedSize(size)}
                      className={`px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 border-2 ${
                        selectedSize?.label === size.label
                          ? "bg-accent-color border-accent-color text-white shadow-md scale-105"
                          : "bg-white border-gray-100 text-gray-500 hover:border-accent-color hover:text-accent-color"
                      }`}
                    >
                      {size.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <Button
              variant="primary"
              onClick={handleAddToCart}
              className="w-full py-4 text-lg"
              disabled={
                (product.category === "identificaciones" ||
                  product.category === "restauraciones" ||
                  product.id === "impresiones") &&
                !hasUploadedPhotos
              }
            >
              {hasUploadedPhotos ? "Confirmar y Añadir" : "Añadir al Carrito"}
            </Button>

            {(product.category === "identificaciones" ||
              product.category === "restauraciones" ||
              product.id === "impresiones") &&
              !hasUploadedPhotos && (
                <p className="text-center text-xs text-gray-400 mt-4">
                  * Por favor sube{" "}
                  {isImpresiones ? "al menos una foto" : "una imagen"} para
                  continuar
                </p>
              )}
          </div>

          {/* Right Side: Gallery */}
          <div className="w-full md:w-1/2 bg-gray-50 p-8 overflow-y-auto border-l border-gray-100">
            <h3 className="text-sm font-bold text-gray-900 mb-6 uppercase tracking-wider">
              Ejemplos de nuestro trabajo
            </h3>
            <div className="space-y-6">
              {relevantPortfolio.length > 0 ? (
                relevantPortfolio.map((item) => (
                  <div key={item.id} className="space-y-2">
                    <Card className="aspect-[4/3] relative overflow-hidden bg-white">
                      {item.category === "restauraciones" &&
                      item.beforeImage ? (
                        <BeforeAfterSlider
                          beforeSrc={item.beforeImage}
                          afterSrc={item.image}
                          alt={item.title}
                        />
                      ) : (
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover"
                        />
                      )}
                    </Card>
                    <p className="text-xs font-medium text-gray-500 text-center">
                      {item.title}
                    </p>
                  </div>
                ))
              ) : (
                <div className="flex flex-col items-center justify-center h-48 text-gray-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="48"
                    height="48"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    className="mb-4"
                  >
                    <rect width="18" height="18" x="3" y="3" rx="2" ry="2" />
                    <circle cx="9" cy="9" r="2" />
                    <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                  </svg>
                  <p className="text-sm">Próximamente más ejemplos</p>
                </div>
              )}
            </div>
          </div>

          {/* Close Button Desktop */}
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full transition-colors hidden md:block"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
