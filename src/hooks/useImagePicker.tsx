import { lazy, Suspense, useRef, useState } from "react";

import type { CropArea } from "@/api/image";

import { getCroppedFile, loadImage } from "@/utils/cropImage";
import {
  compressImage,
  ImageTooLargeError,
  RECORD_IMAGE_OPTIONS,
} from "@/utils/imageUpload";

const ImageCropModal = lazy(
  () => import("@/components/myCookeep/record/ImageCropModal"),
);

export interface ImageChangePayload {
  file: File;
  crop: CropArea;
  previewUrl: string;
}

export function useImagePicker(
  onPicked: (payload: ImageChangePayload) => void,
) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [cropSource, setCropSource] = useState<{
    file: File;
    url: string;
  } | null>(null);

  const handleFile = async (file: File) => {
    setIsProcessing(true);
    try {
      const compressed = await compressImage(file, RECORD_IMAGE_OPTIONS);
      setCropSource({ file: compressed, url: URL.createObjectURL(compressed) });
    } catch (err) {
      alert(
        err instanceof ImageTooLargeError
          ? err.message
          : "사진을 불러오지 못했어요. 다시 시도해주세요.",
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleConfirm = async (area: CropArea) => {
    if (!cropSource) return;
    try {
      const img = await loadImage(cropSource.url);
      const x = Math.max(0, Math.round(area.x));
      const y = Math.max(0, Math.round(area.y));
      const crop: CropArea = {
        x,
        y,
        width: Math.min(Math.round(area.width), img.naturalWidth - x),
        height: Math.min(Math.round(area.height), img.naturalHeight - y),
      };

      const preview = await getCroppedFile(
        cropSource.url,
        crop,
        cropSource.file.name,
      );
      onPicked({
        file: cropSource.file,
        crop,
        previewUrl: URL.createObjectURL(preview),
      });
      URL.revokeObjectURL(cropSource.url);
      setCropSource(null);
    } catch {
      alert("사진을 처리하지 못했어요. 다시 시도해주세요.");
    }
  };

  const handleCancel = () => {
    if (cropSource) URL.revokeObjectURL(cropSource.url);
    setCropSource(null);
  };

  const picker = (
    <>
      <input
        type="file"
        accept="image/*"
        ref={inputRef}
        hidden
        onChange={e => {
          const file = e.target.files?.[0];
          e.target.value = "";
          if (file) handleFile(file);
        }}
      />
      {cropSource && (
        <Suspense fallback={null}>
          <ImageCropModal
            imageSrc={cropSource.url}
            onCancel={handleCancel}
            onConfirm={handleConfirm}
          />
        </Suspense>
      )}
    </>
  );

  return { openPicker: () => inputRef.current?.click(), picker, isProcessing };
}
