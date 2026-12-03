// import { useRef } from "react";

// import CameraIcon from "@/assets/mycookeep/record/camera.svg?react";
// import tempFoodPhoto from "@/assets/mycookeep/record/temp_photo_large.svg";

// interface RecordImageContentProps {
//   imageSrc?: string;
//   onImageChange: (file: File) => void;
//   editMode?: boolean;
// }

// export default function RecordImageContent({
//   imageSrc,
//   onImageChange,
//   editMode = true,
// }: RecordImageContentProps) {
//   const fileInputRef = useRef<HTMLInputElement>(null);

//   return (
//     <figure className="relative mx-auto h-30 w-40">
//       {editMode && !imageSrc && (
//         <div className="rounded-S bg-gray-80/40 absolute inset-0 z-[100] flex h-30 w-40 items-center justify-center">
//           <p className="typo-caption-strong text-gray-0 text-center">
//             사진을 등록하고 <br />
//             추가 쿠키를 획득해요
//           </p>
//         </div>
//       )}
//       <img
//         src={imageSrc ? imageSrc : tempFoodPhoto}
//         className="rounded-S h-30 w-40 object-cover"
//         alt="레시피 이미지"
//       />
//       {editMode && (
//         <button
//           type="button"
//           onClick={() => fileInputRef.current?.click()}
//           className="bg-gray-0 absolute right-[5.5px] bottom-[5px] z-[100] flex h-[30px] w-[30px] items-center justify-center rounded-full"
//         >
//           <CameraIcon className="text-gray-30 h-6 w-6" />
//         </button>
//       )}
//       <input
//         type="file"
//         accept="image/*"
//         ref={fileInputRef}
//         hidden
//         onChange={e => {
//           const file = e.target.files?.[0];
//           if (file) onImageChange(file);
//           e.target.value = "";
//         }}
//       />
//     </figure>
//   );
// }

import { useState } from "react";

import CameraIcon from "@/assets/mycookeep/record/camera.svg?react";
import tempFoodPhoto from "@/assets/mycookeep/record/temp_photo_large.svg";
import { ImageChangePayload, useImagePicker } from "@/hooks/useImagePicker";

import ImageViewerModal from "./ImageViewerModal";

interface RecordImageContentProps {
  imageSrc?: string; // 크롭된 4:3 이미지 (썸네일 + 전체보기 공용)
  onImageChange: (payload: ImageChangePayload) => void;
  editMode?: boolean;
}

export default function RecordImageContent({
  imageSrc,
  onImageChange,
  editMode = true,
}: RecordImageContentProps) {
  const [isViewerOpen, setIsViewerOpen] = useState(false);
  const { openPicker, picker, isProcessing } = useImagePicker(onImageChange);

  return (
    <>
      <figure className="relative mx-auto aspect-[4/3] w-40">
        {editMode && !imageSrc && (
          <div className="rounded-S bg-gray-80/40 absolute inset-0 z-[100] flex items-center justify-center">
            <p className="typo-caption-strong text-gray-0 text-center">
              사진을 등록하고 <br />
              추가 쿠키를 획득해요
            </p>
          </div>
        )}

        <img
          src={imageSrc || tempFoodPhoto}
          className={`rounded-S h-full w-full object-cover ${imageSrc ? "cursor-zoom-in" : ""}`}
          alt="레시피 이미지"
          onClick={() => imageSrc && setIsViewerOpen(true)}
        />

        {isProcessing && (
          <div className="rounded-S bg-gray-80/40 absolute inset-0 z-[110] flex items-center justify-center">
            <div className="border-gray-0 h-6 w-6 animate-spin rounded-full border-2 border-t-transparent" />
          </div>
        )}

        {editMode && (
          <button
            type="button"
            disabled={isProcessing}
            onClick={openPicker}
            className="bg-gray-0 absolute right-[5.5px] bottom-[5px] z-[100] flex h-[30px] w-[30px] items-center justify-center rounded-full"
          >
            <CameraIcon className="text-gray-30 h-6 w-6" />
          </button>
        )}
      </figure>

      {picker}

      {isViewerOpen && imageSrc && (
        <ImageViewerModal
          src={imageSrc}
          onClose={() => setIsViewerOpen(false)}
        />
      )}
    </>
  );
}
