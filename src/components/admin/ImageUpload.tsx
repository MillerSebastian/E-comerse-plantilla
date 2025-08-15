import React, { useState, useRef } from "react";
import { uploadProductImage, validateImageFile } from "../../lib/storage";
import { showImageNotification } from "../../lib/notifications";

interface ImageUploadProps {
  productId: string;
  currentImage?: string;
  onImageUploaded: (imageUrl: string) => void;
  onError: (error: string) => void;
}

const ImageUpload: React.FC<ImageUploadProps> = ({
  productId,
  currentImage,
  onImageUploaded,
  onError,
}) => {
  const [isUploading, setIsUploading] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = async (file: File) => {
    // Validar archivo
    const validation = validateImageFile(file);
    if (!validation.valid) {
      showImageNotification.invalidFile(validation.error!);
      onError(validation.error!);
      return;
    }

    // Crear preview
    const reader = new FileReader();
    reader.onload = (e) => {
      setPreviewUrl(e.target?.result as string);
    };
    reader.readAsDataURL(file);

    // Subir archivo
    setIsUploading(true);
    try {
      const result = await uploadProductImage(file, productId);

      if (result.success && result.url) {
        onImageUploaded(result.url);
        showImageNotification.uploaded();
      } else {
        showImageNotification.uploadError(result.error || "Error desconocido");
        onError(result.error || "Error al subir imagen");
      }
    } catch (error) {
      console.error("❌ Error en handleFileSelect:", error);
      showImageNotification.uploadError("Error inesperado al subir imagen");
      onError("Error inesperado al subir imagen");
    } finally {
      setIsUploading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const file = e.dataTransfer.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  const displayImage = previewUrl || currentImage;

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-700">
        Imagen del Producto
      </label>

      {/* Área de subida */}
      <div
        className={`relative border-2 border-dashed rounded-lg p-6 text-center cursor-pointer transition-colors ${
          dragActive
            ? "border-amber-500 bg-amber-50"
            : "border-gray-300 hover:border-amber-400"
        } ${isUploading ? "opacity-50 pointer-events-none" : ""}`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="hidden"
          disabled={isUploading}
        />

        {isUploading ? (
          <div className="space-y-2">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-amber-600 mx-auto"></div>
            <p className="text-sm text-gray-600">Subiendo imagen...</p>
          </div>
        ) : displayImage ? (
          <div className="space-y-2">
            <img
              src={displayImage}
              alt="Preview"
              className="mx-auto max-h-32 max-w-full rounded-lg object-cover"
            />
            <p className="text-sm text-gray-600">
              {previewUrl
                ? "Vista previa - Click para cambiar"
                : "Imagen actual"}
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            <i className="bx bx-image-add text-4xl text-gray-400 mx-auto"></i>
            <p className="text-sm text-gray-600">
              Arrastra una imagen aquí o click para seleccionar
            </p>
            <p className="text-xs text-gray-500">
              JPG, PNG, WEBP, GIF - Máximo 5MB
            </p>
          </div>
        )}
      </div>

      {/* Información adicional */}
      <div className="text-xs text-gray-500 space-y-1">
        <p>• Formatos soportados: JPG, PNG, WEBP, GIF</p>
        <p>• Tamaño máximo: 5MB</p>
        <p>• La imagen se guardará en el storage de Supabase</p>
      </div>
    </div>
  );
};

export default ImageUpload;
