import { useRef } from "react";
import { Cropper, CropperRef } from "react-advanced-cropper";
import "react-advanced-cropper/dist/style.css";

import type { CropArea } from "@/api/image";

import { BackHeader } from "@/components/ui/BackHeader";
import Button from "@/components/ui/Button";

const ASPECT = 4 / 3;

interface ImageCropModalProps {
  imageSrc: string;
  onConfirm: (area: CropArea) => void;
  onCancel: () => void;
}

export default function ImageCropModal({
  imageSrc,
  onConfirm,
  onCancel,
}: ImageCropModalProps) {
  const cropperRef = useRef<CropperRef>(null);

  const handleConfirm = () => {
    const coords = cropperRef.current?.getCoordinates();
    if (!coords) return;
    onConfirm({
      x: coords.left,
      y: coords.top,
      width: coords.width,
      height: coords.height,
    });
  };

  return (
    <div className="bg-gray-80 fixed inset-0 z-[300] mx-auto flex max-w-[450px] flex-col justify-between gap-[30px] pt-[env(safe-area-inset-top)]">
      <div className="text-gray-10 [&_path]:!fill-gray-10 px-4">
        <BackHeader title="사진 위치 조정" onBack={onCancel} />
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden bg-gray-100">
        <Cropper
          ref={cropperRef}
          src={imageSrc}
          className="h-full w-full"
          backgroundClassName="cropper-background"
          stencilProps={{
            aspectRatio: ASPECT, // 4:3 고정
            className: "crop-stencil",
            grid: false,
            handlers: {
              eastNorth: true,
              westNorth: true,
              eastSouth: true,
              westSouth: true,
            },
            handlerClassNames: {
              default: "crop-handler",
              eastNorth: "crop-handler--en",
              westNorth: "crop-handler--wn",
              eastSouth: "crop-handler--es",
              westSouth: "crop-handler--ws",
            },
          }}
        />
      </div>

      <div className="flex flex-col items-center pb-[calc(var(--spacing-sab)+16px)]">
        <div className="flex flex-col items-center gap-1 self-stretch px-4 text-center">
          <p className="typo-l-strong text-gray-10 self-stretch">
            사진을 움직여 원하는 부분을 맞춰주세요
          </p>
          <p className="typo-m text-gray-30 self-stretch">
            두 손가락으로 확대할 수 있어요
          </p>
        </div>

        <div className="w-full px-4 pt-6">
          <Button size="L" variant="green" onClick={handleConfirm}>
            사진 적용하기
          </Button>
        </div>
      </div>
    </div>
  );
}
