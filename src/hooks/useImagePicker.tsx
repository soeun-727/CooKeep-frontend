import { useRef, useState } from "react";
import type { Area } from "react-easy-crop";

import type { CropArea } from "@/api/image";
import ImageCropModal from "@/components/myCookeep/record/ImageCropModal";

import { getCroppedFile, loadImage } from "@/utils/cropImage";
import {
  compressImage,
  ImageTooLargeError,
  RECORD_IMAGE_OPTIONS,
} from "@/utils/imageUpload";

export interface ImageChangePayload {
  file: File; // 압축된 원본 (서버에 올릴 파일)
  crop: CropArea; // 크롭 좌표 (이 파일 기준 픽셀)
  previewUrl: string; // 크롭된 4:3 미리보기 (blob)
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

  const handleConfirm = async (area: Area) => {
    if (!cropSource) return;
    try {
      // 반올림 때문에 이미지 범위를 넘지 않도록 보정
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
      URL.revokeObjectURL(cropSource.url); // 원본 미리보기는 더 안 쓰니 해제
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
        <ImageCropModal
          imageSrc={cropSource.url}
          onCancel={handleCancel}
          onConfirm={handleConfirm}
        />
      )}
    </>
  );

  return { openPicker: () => inputRef.current?.click(), picker, isProcessing };
}
