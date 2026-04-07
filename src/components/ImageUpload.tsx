import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Upload, X, Image as ImageIcon, CheckCircle2 } from "lucide-react";

interface ImageUploadProps {
  onImageSelect: (file: File | null) => void;
  selectedImage: File | null;
}

export default function ImageUpload({ onImageSelect, selectedImage }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (file.type.startsWith("image/")) {
      onImageSelect(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewUrl(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const onDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const onDragLeave = () => {
    setIsDragging(false);
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const clearImage = () => {
    onImageSelect(null);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div
        onDragOver={onDragOver}
        onDragLeave={onDragLeave}
        onDrop={onDrop}
        className={`relative group cursor-pointer transition-all duration-300 rounded-3xl border-2 border-dashed 
          ${isDragging ? "border-black bg-gray-50 scale-[1.02]" : "border-gray-200 hover:border-gray-300 bg-white"}
          ${selectedImage ? "border-solid border-gray-100" : ""}
        `}
        onClick={() => !selectedImage && fileInputRef.current?.click()}
      >
        <input
          type="file"
          ref={fileInputRef}
          onChange={onFileChange}
          accept="image/*"
          className="hidden"
        />

        <div className="p-8 sm:p-12 text-center">
          <AnimatePresence mode="wait">
            {!selectedImage ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex flex-col items-center gap-4"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center group-hover:bg-gray-100 transition-colors">
                  <Upload className="w-8 h-8 text-gray-400" />
                </div>
                <div>
                  <p className="text-lg font-semibold text-gray-900">Drop your image here</p>
                  <p className="text-sm text-gray-500 mt-1">or click to browse from your computer</p>
                </div>
                <div className="flex gap-2 mt-2">
                  <span className="px-3 py-1 bg-gray-100 text-[10px] font-bold uppercase tracking-wider text-gray-500 rounded-full">JPG</span>
                  <span className="px-3 py-1 bg-gray-100 text-[10px] font-bold uppercase tracking-wider text-gray-500 rounded-full">PNG</span>
                  <span className="px-3 py-1 bg-gray-100 text-[10px] font-bold uppercase tracking-wider text-gray-500 rounded-full">WEBP</span>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="preview"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative"
              >
                <div className="relative aspect-video rounded-2xl overflow-hidden bg-gray-50 border border-gray-100">
                  {previewUrl && (
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-full h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      clearImage();
                    }}
                    className="absolute top-4 right-4 p-2 bg-black/50 hover:bg-black text-white rounded-full backdrop-blur-md transition-all"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-6 flex items-center justify-center gap-2 text-green-600">
                  <CheckCircle2 className="w-5 h-5" />
                  <span className="font-medium">{selectedImage.name}</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
