
"use client";

import { useEffect, useMemo, useRef } from "react";
import { UploadCloud, X, ImagePlus } from "lucide-react";

interface BaseProps {
  label?: string;
  description?: string;
  minHeight?: string;
  maxFiles?: number;
}

interface SingleImageUploaderProps extends BaseProps {
  multiple?: false;
  value: File | null;
  onChange: (file: File | null) => void;
}

interface MultipleImageUploaderProps extends BaseProps {
  multiple: true;
  value: File[];
  onChange: (files: File[]) => void;
}

type ImageUploaderProps =
  | SingleImageUploaderProps
  | MultipleImageUploaderProps;

const ALLOWED_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
];

export function ImageUploader(props: ImageUploaderProps) {
  const {
    label = "Изображение",
    description = "PNG, JPG или WEBP",
    minHeight = "min-h-[320px]",
    maxFiles = 10,
  } = props;

  const multiple = props.multiple === true;

  const inputRef = useRef<HTMLInputElement>(null);

  const files = useMemo<File[]>(
    () =>
      props.multiple
        ? props.value
        : props.value
          ? [props.value]
          : [],
    [props.value, props.multiple]
  );

  const previews = useMemo(
    () => files.map((file) => URL.createObjectURL(file)),
    [files]
  );

  useEffect(() => {
    return () => {
      previews.forEach((url) => URL.revokeObjectURL(url));
    };
  }, [previews]);

  const handleChange = (selectedFiles: FileList | null) => {
    if (!selectedFiles) return;

    const validFiles = Array.from(selectedFiles).filter((file) => {
      if (!ALLOWED_TYPES.includes(file.type)) {
        alert(`${file.name}: неподдерживаемый формат`);
        return false;
      }

      return true;
    });

    if (multiple && props.multiple) {
      const remaining = maxFiles - props.value.length;

      if (remaining <= 0) {
        alert(`Можно загрузить максимум ${maxFiles} изображений`);
        return;
      }

      const nextFiles = validFiles.slice(0, remaining);

      if (validFiles.length > remaining) {
        alert(`Можно добавить ещё ${remaining} изображений`);
      }

      props.onChange([...props.value, ...nextFiles]);
    } else if (!multiple && !props.multiple) {
      const file = validFiles[0];

      if (file) {
        props.onChange(file);
      }
    }

    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const removeImage = (index: number) => {
    if (multiple && props.multiple) {
      props.onChange(
        props.value.filter((_, i) => i !== index)
      );
    } else if (!multiple && !props.multiple) {
      props.onChange(null);
    }
  };

  const canAddMore = multiple
    ? files.length < maxFiles
    : files.length === 0;

  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <label className="text-sm font-semibold text-gray-800">
          {label}
        </label>

        {multiple && (
          <span className="text-xs text-gray-400">
            {files.length}/{maxFiles}
          </span>
        )}
      </div>

      <input
        ref={inputRef}
        type="file"
        accept={ALLOWED_TYPES.join(",")}
        multiple={multiple}
        className="hidden"
        onChange={(e) => handleChange(e.target.files)}
      />

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {files.map((file, index) => (
          <div
            key={`${file.name}-${file.lastModified}-${index}`}
            className={`relative group aspect-square rounded-xl border border-gray-200 bg-gray-50 overflow-hidden ${
              !multiple ? minHeight : ""
            }`}
          >
            <img
              src={previews[index]}
              alt={`Изображение ${index + 1}`}
              className="w-full h-full object-contain p-2"
            />

            {multiple && index === 0 && (
              <span className="absolute bottom-2 left-2 text-xs font-medium bg-white/90 rounded-md px-2 py-1">
                Главное
              </span>
            )}

            <button
              type="button"
              onClick={() => removeImage(index)}
              className="absolute top-2 right-2 p-2 rounded-full bg-white border border-gray-200 text-gray-700 shadow-sm hover:bg-gray-100 transition"
              aria-label="Удалить изображение"
            >
              <X size={16} />
            </button>
          </div>
        ))}

        {canAddMore && (
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className={`group w-full ${
              !multiple ? minHeight : "aspect-square"
            } rounded-xl border-2 border-dashed border-gray-300 hover:border-gray-500 bg-gray-50 hover:bg-gray-100 transition flex flex-col items-center justify-center text-center p-4`}
          >
            <div className="p-4 rounded-xl bg-white border border-gray-200 mb-3">
              {multiple ? (
                <ImagePlus className="w-7 h-7 text-gray-500" />
              ) : (
                <UploadCloud className="w-8 h-8 text-gray-500" />
              )}
            </div>

            <span className="text-sm font-semibold text-gray-800">
              {multiple ? "Добавить фото" : "Загрузить изображение"}
            </span>

            <span className="text-xs text-gray-400 mt-2">
              {description}
            </span>
          </button>
        )}
      </div>

      {multiple && (
        <p className="text-xs text-gray-400">
          Первое изображение будет использоваться как обложка товара
        </p>
      )}
    </div>
  );
}
