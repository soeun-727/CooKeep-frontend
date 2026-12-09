import { useState } from "react";

import defaultRecipeImage from "@/assets/mycookeep/record/temp_photo_large.svg";
import ImageViewerModal from "@/components/myCookeep/record/ImageViewerModal";

interface RecipeDetailImageCardProps {
  images?: string[];
}

export default function RecipeDetailImageCard({
  images,
}: RecipeDetailImageCardProps) {
  const [isViewerOpen, setIsViewerOpen] = useState(false);

  const imageSrc = images && images.length > 0 ? images[0] : defaultRecipeImage;

  const hasImage = images !== undefined && images.length > 0;

  return (
    <>
      <div className="mx-auto flex w-full flex-col items-center">
        <div className="shadow-search rounded-S h-[120px] w-[160px] overflow-hidden">
          <button
            type="button"
            disabled={!hasImage}
            onClick={() => setIsViewerOpen(true)}
            aria-label="레시피 이미지 전체보기"
            className="block h-full w-full"
          >
            <img
              src={imageSrc}
              alt="레시피 이미지"
              className={`h-full w-full object-cover ${
                hasImage ? "cursor-zoom-in" : ""
              }`}
            />
          </button>
        </div>
      </div>

      {isViewerOpen && hasImage && (
        <ImageViewerModal
          src={imageSrc}
          alt="크롭된 레시피 이미지"
          onClose={() => setIsViewerOpen(false)}
        />
      )}
    </>
  );
}
