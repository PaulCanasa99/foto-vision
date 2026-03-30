"use client";

import { useState, useRef } from "react";
import Image from "next/image";

interface UploadZoneProps {
  onUploadComplete: (url: string) => void;
  onUploadsComplete?: (urls: string[]) => void;
  onFilesReady?: (files: File[]) => void;
  multiple?: boolean;
  deferUpload?: boolean;
}

export default function UploadZone({
  onUploadComplete,
  onUploadsComplete,
  onFilesReady,
  multiple = false,
  deferUpload = false,
}: UploadZoneProps) {
  const [isUploading, setIsUploading] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [previews, setPreviews] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const uploadFile = async (file: File): Promise<string> => {
    const formData = new FormData();
    formData.append("file", file);
    const res = await fetch("/api/upload-server", {
      method: "POST",
      body: formData,
    });
    if (!res.ok) {
      const data = await res.json().catch(() => ({}));
      throw new Error(data.error || "Error al subir");
    }
    const { url } = await res.json();
    return url;
  };

  const handleUpload = async (file: File) => {
    try {
      setIsUploading(true);
      const localPreview = URL.createObjectURL(file);
      setPreview(localPreview);

      const url = await uploadFile(file);
      onUploadComplete(url);
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Hubo un error al subir la imagen. Por favor intenta de nuevo.");
      setPreview(null);
    } finally {
      setIsUploading(false);
    }
  };

  const handleMultipleFiles = (files: FileList | File[]) => {
    const fileArray = Array.from(files);
    if (fileArray.length === 0) return;

    const newPreviews = fileArray.map((f) => URL.createObjectURL(f));
    setPreviews(newPreviews);

    if (deferUpload) {
      onFilesReady?.(fileArray);
    } else {
      setIsUploading(true);
      (async () => {
        let revokePreviews = newPreviews;
        try {
          const urls: string[] = [];
          for (const file of fileArray) {
            const url = await uploadFile(file);
            urls.push(url);
          }
          onUploadsComplete?.(urls);
        } catch (error) {
          console.error("Upload failed:", error);
          alert("Hubo un error al subir las imágenes. Por favor intenta de nuevo.");
          revokePreviews.forEach((url) => URL.revokeObjectURL(url));
          setPreviews([]);
        } finally {
          setIsUploading(false);
        }
      })();
    }
  };

  const handleReset = () => {
    if (multiple) {
      previews.forEach((url) => URL.revokeObjectURL(url));
      setPreviews([]);
    } else {
      if (preview) URL.revokeObjectURL(preview);
      setPreview(null);
    }
    fileInputRef.current?.click();
  };

  const hasContent = multiple ? previews.length > 0 : !!preview;

  return (
    <div className="w-full">
      <div
        onClick={() => {
          if (!hasContent) fileInputRef.current?.click();
        }}
        className={`relative border-2 border-dashed rounded-2xl p-8 transition-all duration-300 flex flex-col items-center justify-center min-h-[200px] ${
          hasContent ? "cursor-default" : "cursor-pointer"
        } ${
          isUploading
            ? "border-accent-color/50 bg-accent-color/5"
            : "border-gray-200 hover:border-accent-color hover:bg-accent-color/5"
        }`}
      >
        <input
          type="file"
          ref={fileInputRef}
          className="hidden"
          accept="image/*"
          multiple={multiple}
            onChange={(e) => {
            const files = e.target.files;
            if (!files?.length) return;
            if (multiple) {
              handleMultipleFiles(files);
            } else {
              handleUpload(files[0]);
            }
            e.target.value = "";
          }}
        />

        {multiple && hasContent ? (
          <div className="w-full space-y-4">
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 max-h-[240px] overflow-y-auto">
              {previews.map((src, i) => (
                <div
                  key={i}
                  className="relative aspect-square rounded-lg overflow-hidden bg-gray-100"
                >
                  <Image
                    src={src}
                    alt={`Preview ${i + 1}`}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-600 font-medium">
                {previews.length} foto{previews.length !== 1 ? "s" : ""} seleccionada
                {previews.length !== 1 ? "s" : ""}
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="text-accent-color font-bold text-sm hover:underline"
              >
                Cambiar fotos
              </button>
            </div>
          </div>
        ) : !multiple && preview ? (
          <div className="relative w-full aspect-video rounded-lg overflow-hidden">
            <Image
              src={preview}
              alt="Preview"
              fill
              className="object-cover opacity-60"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              {isUploading ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-8 h-8 border-4 border-accent-color border-t-transparent rounded-full animate-spin" />
                  <span className="text-white font-bold text-sm drop-shadow-md">
                    Subiendo...
                  </span>
                </div>
              ) : (
                <span className="text-white font-bold text-sm drop-shadow-md">
                  ¡Imagen lista! Haz clic para cambiar
                </span>
              )}
            </div>
          </div>
        ) : (
          <>
            <div className="w-12 h-12 bg-accent-color/10 text-accent-color rounded-full flex items-center justify-center mb-4 text-2xl">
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
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="17 8 12 3 7 8" />
                <line x1="12" y1="3" x2="12" y2="15" />
              </svg>
            </div>
            <p className="text-gray-900 font-bold mb-1">
              {multiple
                ? "Haz clic para seleccionar varias fotos"
                : "Haz clic o arrastra tu foto aquí"}
            </p>
            <p className="text-gray-500 text-xs">
              Soporta JPG, PNG, GIF, WebP (Máx 4MB por archivo)
            </p>
          </>
        )}
      </div>
    </div>
  );
}
