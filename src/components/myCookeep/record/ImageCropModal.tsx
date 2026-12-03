import { useLayoutEffect, useRef, useState } from "react";
import Cropper, { Area } from "react-easy-crop";
import BackIcon from "@/assets/back.svg?react";

const ASPECT = 4 / 3;

interface ImageCropModalProps {
  imageSrc: string;
  onConfirm: (area: Area) => void; // File → Area
  onCancel: () => void;
}

export default function ImageCropModal({
  imageSrc,
  onConfirm,
  onCancel,
}: ImageCropModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [cropSize, setCropSize] = useState<{
    width: number;
    height: number;
  } | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [areaPixels, setAreaPixels] = useState<Area | null>(null);

  // 컨테이너 폭의 80%짜리 4:3 박스 (디자인처럼 좌우 여백)
  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const width = Math.round(
        Math.min(el.clientWidth * 0.8, el.clientHeight * 0.9 * ASPECT),
      );
      setCropSize({ width, height: Math.round(width / ASPECT) });
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleConfirm = () => {
    if (!areaPixels) return;
    onConfirm(areaPixels);
  };

  return (
    <div className="bg-gray-80 fixed inset-0 z-[300] mx-auto flex max-w-[450px] flex-col">
      {/* 헤더 */}
      <header className="relative flex h-14 shrink-0 items-center justify-center">
        <button
          type="button"
          onClick={onCancel}
          aria-label="뒤로가기"
          className="text-gray-0 absolute left-4 text-2xl leading-none"
        >
          <BackIcon className="[&_path]:!fill-gray-10 h-5 w-5" />
        </button>
        <h1 className="text-gray-0 text-[14px] font-semibold">
          사진 위치 조정
        </h1>
      </header>

      {/* 크롭 영역 */}
      <div ref={containerRef} className="relative flex-1 overflow-hidden">
        {cropSize && (
          <>
            <Cropper
              image={imageSrc}
              crop={crop}
              zoom={zoom}
              aspect={ASPECT}
              cropSize={cropSize}
              objectFit="cover"
              minZoom={1}
              maxZoom={3}
              showGrid={false}
              onCropChange={setCrop}
              onZoomChange={setZoom}
              onCropComplete={(_, pixels) => setAreaPixels(pixels)}
              style={{
                cropAreaStyle: {
                  border: "2px solid #fff",
                  color: "rgba(32,32,32,0.7)", // 박스 바깥 어둡게
                },
              }}
            />

            {/* 4:3 배지 (크롭 박스와 같은 크기의 오버레이, 터치는 통과) */}
            <div
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              style={{ width: cropSize.width, height: cropSize.height }}
            >
              <span className="bg-gray-0 text-gray-80 absolute top-2 left-2 rounded-full px-3 py-1 text-[12px] font-semibold">
                4:3
              </span>
            </div>
          </>
        )}
      </div>

      {/* 하단 안내 + 버튼 */}
      <div className="shrink-0 px-4 pt-6 pb-8">
        <p className="text-gray-0 text-center text-[14px] font-medium">
          사진을 움직여 원하는 부분을 맞춰주세요
        </p>
        <p className="text-gray-0/60 mt-1 text-center text-[12px]">
          두 손가락으로 확대할 수 있어요
        </p>
        <button
          type="button"
          disabled={!areaPixels}
          onClick={handleConfirm}
          className="bg-green text-gray-0 mt-6 h-[52px] w-full rounded-[10px] font-semibold disabled:opacity-50"
        >
          사진 적용하기
        </button>
      </div>
    </div>
  );
}
