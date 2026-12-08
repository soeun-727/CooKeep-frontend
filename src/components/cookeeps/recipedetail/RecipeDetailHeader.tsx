import { useIngredientStore } from "@/stores/useIngredientStore";

import BackIcon from "@/assets/back.svg?react";
import BookmarkVector from "@/assets/cookeeps/bookmark_vector.svg?react";
import HeartIcon from "@/assets/icons/heart_vector.svg?react";

interface RecipeDetailHeaderProps {
  title: string;
  isLiked: boolean;
  isBookmarked: boolean;
  canLike: boolean;
  canBookmark: boolean;
  onLike: () => void;
  onBookmark: () => void;
  onBack?: () => void;
}

export const RecipeDetailHeader = ({
  title,
  isLiked,
  isBookmarked,
  canLike,
  canBookmark,
  onLike,
  onBookmark,
  onBack,
}: RecipeDetailHeaderProps) => {
  const { viewCategory, setViewCategory } = useIngredientStore();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else if (viewCategory) {
      setViewCategory("");
    } else {
      window.history.back();
    }
  };

  return (
    <section className="bg-background flex h-10 w-full flex-shrink-0 items-center justify-between py-2">
      <button
        type="button"
        onClick={handleBack}
        className="flex h-10 w-10 items-center justify-start"
      >
        <BackIcon className="h-5 w-5" />
      </button>

      <p className="typo-l-strong pointer-events-none absolute inset-x-0 text-center">
        {title}
      </p>

      <div className="flex items-center">
        <button
          type="button"
          aria-label="좋아요"
          aria-pressed={isLiked}
          disabled={!canLike}
          onClick={onLike}
          className="flex aspect-square h-10 w-10 items-center justify-end disabled:opacity-50"
        >
          <HeartIcon
            className={`stroke-gray-10 h-[21px] w-6 fill-current ${
              isLiked ? "text-gray-30" : "text-transparent"
            }`}
          />
        </button>

        <button
          type="button"
          aria-label="북마크"
          aria-pressed={isBookmarked}
          disabled={!canBookmark}
          onClick={onBookmark}
          className="flex aspect-square h-10 w-10 items-center justify-end disabled:opacity-50"
        >
          <BookmarkVector
            className={`text-gray-30 h-[21px] w-[22px] stroke-2 ${
              isBookmarked ? "fill-gray-30" : "fill-none"
            }`}
          />
        </button>
      </div>
    </section>
  );
};
