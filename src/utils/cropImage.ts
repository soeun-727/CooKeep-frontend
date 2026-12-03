import type { Area } from "react-easy-crop";

export const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });

export async function getCroppedFile(
  imageSrc: string,
  area: Area, // 원본 이미지 기준 픽셀 좌표
  fileName = "recipe.jpg",
  maxWidth = 1280, // 결과물 최대 가로(px)
): Promise<File> {
  const img = await loadImage(imageSrc);

  // 크롭 영역의 비율을 그대로 유지하면서 축소
  const scale = Math.min(1, maxWidth / area.width);
  const width = Math.round(area.width * scale);
  const height = Math.round(area.height * scale);

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;

  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas 생성 실패");

  ctx.drawImage(
    img,
    area.x,
    area.y,
    area.width,
    area.height,
    0,
    0,
    width,
    height,
  );

  const blob = await new Promise<Blob>((resolve, reject) =>
    canvas.toBlob(
      b => (b ? resolve(b) : reject(new Error("blob 변환 실패"))),
      "image/jpeg",
      0.9,
    ),
  );

  return new File([blob], fileName.replace(/\.\w+$/, "") + ".jpg", {
    type: "image/jpeg",
  });
}
