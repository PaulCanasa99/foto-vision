"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useCartStore } from "@/store/useCartStore";
import { usePendingFilesStore } from "@/store/usePendingFilesStore";

const BlobThumbnail = ({
  file,
  alt,
  className,
}: {
  file: File;
  alt: string;
  className?: string;
}) => {
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    const url = URL.createObjectURL(file);
    setSrc(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  if (!src) return <div className={className} />;
  return <img src={src} alt={alt} className={className} />;
};

export default function CartSidebar() {
  const { isCartOpen, toggleCart, cartItems, removeFromCart, getCartTotal } =
    useCartStore();
  const getPendingFiles = usePendingFilesStore((s) => s.getFiles);
  const getAllPending = usePendingFilesStore((s) => s.getAllPending);
  const cartTotal = getCartTotal();
  const [isUploading, setIsUploading] = useState(false);

  const handleCheckout = async () => {
    const pending = getAllPending();
    if (pending.length === 0) {
      openWhatsApp(buildMessage(cartItems.map((i) => ({ item: i, urls: getItemUrls(i) }))));
      return;
    }

    setIsUploading(true);
    try {
      const urlsByCartItemId: Record<string, string[]> = {};
      for (const { cartItemId, files } of pending) {
        const urls: string[] = [];
        for (const file of files) {
          const formData = new FormData();
          formData.append("file", file);
          const res = await fetch("/api/upload-server", { method: "POST", body: formData });
          if (!res.ok) {
            const data = await res.json().catch(() => ({}));
            throw new Error(data.error || "Error al subir");
          }
          const { url } = await res.json();
          urls.push(url);
        }
        urlsByCartItemId[cartItemId] = urls;
      }

      const itemsWithUrls = cartItems.map((item) => ({
        item,
        urls: item.hasPendingFiles && item.cartItemId
          ? urlsByCartItemId[item.cartItemId] || []
          : getItemUrls(item),
      }));
      openWhatsApp(buildMessage(itemsWithUrls));
    } catch (error) {
      console.error(error);
      alert("Error al subir las fotos. Por favor intenta de nuevo.");
    } finally {
      setIsUploading(false);
    }
  };

  const getItemUrls = (item: { imageUrls?: string[]; imageUrl?: string }) =>
    item.imageUrls?.length ? item.imageUrls : item.imageUrl ? [item.imageUrl] : [];

  const buildMessage = (
    items: Array<{ item: { title: string; size?: string; quantity: number }; urls: string[] }>
  ) =>
    `Hola, quiero cotizar los siguientes servicios:\n\n${items
      .map(
        ({ item, urls }) =>
          `- ${item.title} ${item.size ? `(${item.size}cm)` : ""} (x${item.quantity})` +
          (urls.length ? `\n   Fotos (${urls.length}): ${urls.join("\n   ")}` : "")
      )
      .join("\n")}\n\nTotal estimado: S/ ${cartTotal}`;

  const openWhatsApp = (message: string) => {
    window.open(
      `https://wa.me/51959779219?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
            className="fixed inset-0 bg-black z-40"
          />

          {/* Sidebar */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 20 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-2xl z-50 flex flex-col"
          >
            <div className="p-4 border-b flex justify-between items-center">
              <h2 className="text-xl font-bold">Tu Carrito</h2>
              <button
                onClick={toggleCart}
                className="p-2 hover:bg-gray-100 rounded-full"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="18" y1="6" x2="6" y2="18"></line>
                  <line x1="6" y1="6" x2="18" y2="18"></line>
                </svg>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-gray-500">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="64"
                    height="64"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="mb-4"
                  >
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                  </svg>
                  <p>Tu carrito está vacío</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {cartItems.map((item) => {
                    const pendingFiles = item.cartItemId
                      ? getPendingFiles(item.cartItemId)
                      : undefined;
                    const thumbSrc =
                      item.imageUrls?.[0] || item.imageUrl || item.image;
                    const firstPendingFile = pendingFiles?.[0];
                    const photoCount = item.imageUrls?.length ?? pendingFiles?.length ?? 0;
                    return (
                      <motion.div
                        key={item.cartItemId || `${item.id}-${item.imageUrl}-${item.size}`}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex gap-4 bg-gray-50 p-3 rounded-lg"
                      >
                        <div className="w-20 h-20 relative rounded-md overflow-hidden shrink-0 bg-gray-100">
                          {firstPendingFile ? (
                            <BlobThumbnail
                              file={firstPendingFile}
                              alt={item.title}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <Image
                              src={thumbSrc}
                              alt={item.title}
                              fill
                              className="object-cover"
                            />
                          )}
                          {photoCount && photoCount > 1 && (
                            <span className="absolute bottom-1 right-1 bg-black/70 text-white text-xs font-bold px-2 py-0.5 rounded">
                              {photoCount} fotos
                            </span>
                          )}
                        </div>
                        <div className="flex-1">
                          <h4 className="font-bold text-sm">{item.title}</h4>
                          <p className="text-gray-500 text-sm">
                            {item.size && (
                              <span className="block text-accent-color font-bold mb-1">
                                Tamaño: {item.size} cm
                              </span>
                            )}
                            S/ {item.price} x {item.quantity}
                          </p>
                          <div className="flex justify-between items-center mt-2">
                            <span className="font-bold text-accent-color">
                              S/ {item.price * item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                removeFromCart(
                                  item.id,
                                  item.imageUrl,
                                  item.size,
                                  item.cartItemId
                                )
                              }
                              className="text-red-500 text-xs hover:underline"
                            >
                              Eliminar
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </div>
              )}
            </div>

            {cartItems.length > 0 && (
              <div className="p-4 border-t bg-gray-50">
                {cartItems.some((i) => i.hasPendingFiles) && (
                  <p className="text-xs text-gray-500 mb-3">
                    Las fotos se subirán al enviar la cotización
                  </p>
                )}
                <div className="flex justify-between items-center mb-4">
                  <span className="font-bold">Total Estimado:</span>
                  <span className="text-xl font-bold text-accent-color">
                    S/ {cartTotal}
                  </span>
                </div>
                <button
                  onClick={handleCheckout}
                  disabled={isUploading}
                  className="w-full bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600 disabled:opacity-70 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
                >
                  {isUploading ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Subiendo fotos...
                    </>
                  ) : (
                    <>
                      <i className="fab fa-whatsapp text-xl"></i>
                      Cotizar por WhatsApp
                    </>
                  )}
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
