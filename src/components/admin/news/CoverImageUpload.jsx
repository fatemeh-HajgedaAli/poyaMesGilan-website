"use client";

import { useRef, useState } from "react";
import {
  ImagePlus,
  Upload,
  X,
  Image as ImageIcon,
  RefreshCw,
} from "lucide-react";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function CoverImageUpload({ initialImage = "", onChange }) {
  const inputRef = useRef(null);
  const [preview, setPreview] = useState(initialImage);
  const [selectedFile, setSelectedFile] = useState(null);
  const [error, setError] = useState("");
  const [isDragging, setIsDragging] = useState(false);

  function handleFile(file) {
    if (!file) return;

    setError("");

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("فرمت تصویر باید JPG، PNG یا WebP باشد.");
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("حجم تصویر نباید بیشتر از ۵ مگابایت باشد.");
      return;
    }

    const previewUrl = URL.createObjectURL(file);

    setPreview((previous) => {
      if (previous?.startsWith("blob:")) {
        URL.revokeObjectURL(previous);
      }

      return previewUrl;
    });

    setSelectedFile(file);
    onChange?.(file);
  }

  function handleInputChange(event) {
    const file = event.target.files?.[0];

    handleFile(file);

    event.target.value = "";
  }

  function handleDrop(event) {
    event.preventDefault();
    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];

    handleFile(file);
  }

  function removeImage() {
    if (preview?.startsWith("blob:")) {
      URL.revokeObjectURL(preview);
    }

    setPreview("");
    setSelectedFile(null);
    setError("");

    if (inputRef.current) {
      inputRef.current.value = "";
    }

    onChange?.(null);
  }

  function openFilePicker() {
    inputRef.current?.click();
  }

  function formatFileSize(size) {
    return `${(size / (1024 * 1024)).toFixed(2)} MB`;
  }

  return (
    <div className="space-y-4">
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleInputChange}
        className="hidden"
      />

      {preview ? (
        <div className="overflow-hidden rounded-2xl border border-[#eae8e2] bg-[#faf9f6]">
          <div className="relative">
            <img
              src={preview}
              alt="پیش‌نمایش تصویر شاخص خبر"
              className="max-h-[360px] min-h-[180px] w-full object-contain"
            />

            <div className="absolute left-3 top-3 flex gap-2">
              <button
                type="button"
                onClick={openFilePicker}
                aria-label="جایگزینی تصویر"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#555] shadow-md transition hover:bg-[#f2eee5]"
              >
                <RefreshCw size={17} />
              </button>

              <button
                type="button"
                onClick={removeImage}
                aria-label="حذف تصویر"
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-red-500 shadow-md transition hover:bg-red-50"
              >
                <X size={18} />
              </button>
            </div>
          </div>

          {selectedFile && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#eae8e2] px-4 py-3">
              <div className="flex min-w-0 items-center gap-2">
                <ImageIcon size={17} className="shrink-0 text-[#a58b60]" />

                <span className="truncate text-xs text-[#555]">
                  {selectedFile.name}
                </span>
              </div>

              <span className="text-xs text-[#999]" dir="ltr">
                {formatFileSize(selectedFile.size)}
              </span>
            </div>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={openFilePicker}
          onDragOver={(event) => {
            event.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`flex min-h-[230px] w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed px-5 py-8 text-center transition ${
            isDragging
              ? "border-[#a58b60] bg-[#f8f5ef]"
              : "border-[#dedbd2] bg-[#faf9f6] hover:border-[#b59a6b] hover:bg-[#f8f5ef]"
          }`}
        >
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#f0ebe1] text-[#a58b60]">
            <ImagePlus size={29} />
          </div>

          <p className="text-sm font-semibold text-[#45494d]">
            تصویر شاخص خبر را انتخاب کنید
          </p>

          <p className="mt-2 text-xs text-[#999]">
            تصویر را اینجا رها کنید یا برای انتخاب کلیک کنید
          </p>

          <span className="mt-5 flex items-center gap-2 rounded-xl bg-[#3d4246] px-5 py-3 text-xs font-medium text-white">
            <Upload size={15} />
            انتخاب تصویر
          </span>

          <p className="mt-4 text-[11px] text-[#aaa]" dir="ltr">
            JPG / PNG / WebP — Maximum 5 MB
          </p>
        </button>
      )}

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs leading-6 text-red-600"
        >
          {error}
        </p>
      )}
    </div>
  );
}
