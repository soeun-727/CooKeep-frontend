import api from "./axios";

export interface CropArea {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface ImageUploadResponse {
  status: string;
  timestamp: string;
  data: {
    imageUrl: string;
    croppedImageUrl?: string | null;
  };
}

export const uploadImage = async (
  file: File,
  crop?: CropArea,
): Promise<ImageUploadResponse> => {
  const formData = new FormData();
  formData.append("image", file, file.name);

  const res = await api.post<ImageUploadResponse>("/api/images", formData, {
    params: {
      folder: "RECIPE_IMAGES",
      // 4개를 모두 보내야 서버가 크롭본을 만들어줌
      ...(crop && {
        cropX: Math.round(crop.x),
        cropY: Math.round(crop.y),
        cropWidth: Math.round(crop.width),
        cropHeight: Math.round(crop.height),
      }),
    },
  });

  return res.data;
};

/** [DELETE] 이미지 삭제 API */
export const deleteImage = async (imageUrl: string) => {
  const res = await api.delete(
    `/api/images?imageUrl=${encodeURIComponent(imageUrl)}`,
  );
  return res.data;
};
