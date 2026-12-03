import { uploadImage } from "@/api/image";
import imageCompression from "browser-image-compression";

const MAX_FILE_SIZE = 15 * 1024 * 1024;

const defaultOptions = {
  maxSizeMB: 0.7,
  maxWidthOrHeight: 720,
  useWebWorker: true,
  initialQuality: 0.7,
  alwaysKeepResolution: false,
};

// 레시피 사진용: 전체보기에서 보이므로 해상도를 더 높게
export const RECORD_IMAGE_OPTIONS = {
  ...defaultOptions,
  maxSizeMB: 1.5,
  maxWidthOrHeight: 1600,
  initialQuality: 0.8,
};

export class ImageTooLargeError extends Error {}

/** 압축만 수행 (업로드 X) */
export async function compressImage(
  file: File,
  options: typeof defaultOptions = defaultOptions,
): Promise<File> {
  if (file.size > MAX_FILE_SIZE) {
    throw new ImageTooLargeError(
      "이미지가 너무 큽니다. 해상도를 낮춰서 다시 시도해주세요.",
    );
  }
  const blob = await imageCompression(file, options);
  return new File([blob], file.name, { type: blob.type });
}

/** 기존 사용처 호환용 (다른 화면에서 쓰고 있다면 그대로 동작) */
export async function compressAndUploadImage(file: File): Promise<string> {
  const compressed = await compressImage(file);
  const response = await uploadImage(compressed);
  return response.data.imageUrl;
}