import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import {
  WeeklyRecipeDetailResponse,
  getWeeklyRecipeDetail,
} from "@/api/cookeeps";
import { useCookeepRecordStore } from "@/stores/useCookeepRecordStore";

import RecipeDetailContentSection from "@/components/cookeeps/recipedetail/RecipeDetailContentSection";
import { RecipeDetailHeader } from "@/components/cookeeps/recipedetail/RecipeDetailHeader";
import RecipeDetailImageCard from "@/components/cookeeps/recipedetail/RecipeDetailImageCard";
import RecipeDetailMemo from "@/components/cookeeps/recipedetail/RecipeDetailMemo";
import RecipeDetailUserMeta from "@/components/cookeeps/recipedetail/RecipeDetailUserMeta";
import RecipeDetailYoutube from "@/components/cookeeps/recipedetail/RecipeDetailYoutubeCard";
import LoadingScreen from "@/components/ui/LoadingScreen";

import { getFeatureLabel } from "@/constants/recipeDifficulty";

export default function RecipeDetailPage() {
  const { id } = useParams<{ id: string }>();
  const updateRecordLike = useCookeepRecordStore(
    state => state.updateRecordLike,
  );
  const updateRecordBookmark = useCookeepRecordStore(
    state => state.updateRecordBookmark,
  );
  const [recipe, setRecipe] = useState<WeeklyRecipeDetailResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const handleLikeToggle = async () => {
    if (!id || !recipe?.canLike) return;

    const prevLiked = recipe.isLiked;
    const prevCount = recipe.likeCount;

    setRecipe(prev =>
      prev
        ? {
            ...prev,
            isLiked: !prev.isLiked,
            likeCount: prev.isLiked ? prev.likeCount - 1 : prev.likeCount + 1,
          }
        : prev,
    );

    try {
      const updatedData = await updateRecordLike(id);

      if (updatedData) {
        setRecipe(prev =>
          prev?.dailyRecipeId === recipe.dailyRecipeId
            ? {
                ...prev,
                isLiked: updatedData.liked,
                likeCount: updatedData.likeCount,
              }
            : prev,
        );
      }
    } catch (error) {
      console.error("좋아요 업데이트 실패:", error);
      setRecipe(prev =>
        prev?.dailyRecipeId === recipe.dailyRecipeId
          ? { ...prev, isLiked: prevLiked, likeCount: prevCount }
          : prev,
      );
    }
  };

  const handleBookmarkToggle = async () => {
    if (!id || !recipe?.canBookmark) return;

    const prevBookmarked = recipe.isBookmarked;

    setRecipe(prev =>
      prev ? { ...prev, isBookmarked: !prev.isBookmarked } : prev,
    );

    try {
      const updatedData = await updateRecordBookmark(id);

      if (updatedData) {
        setRecipe(prev =>
          prev?.dailyRecipeId === recipe.dailyRecipeId
            ? { ...prev, isBookmarked: updatedData.bookmarked }
            : prev,
        );
      }
    } catch (error) {
      console.error("북마크 업데이트 실패:", error);
      setRecipe(prev =>
        prev?.dailyRecipeId === recipe.dailyRecipeId
          ? { ...prev, isBookmarked: prevBookmarked }
          : prev,
      );
    }
  };

  useEffect(() => {
    if (!id) return;

    const controller = new AbortController();
    setIsLoading(true);
    setRecipe(null);

    const fetchFullDetail = async () => {
      try {
        const detail = await getWeeklyRecipeDetail(id, controller.signal);
        if (!controller.signal.aborted) setRecipe(detail);
      } catch (error) {
        if (!controller.signal.aborted) {
          console.error("레시피 상세 조회 실패:", error);
        }
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    fetchFullDetail();
    return () => controller.abort();
  }, [id]);

  if (id && isLoading) {
    return <LoadingScreen />;
  }

  if (!id || !recipe) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 text-center">
        <p role="alert" className="typo-m text-gray-50">
          레시피를 불러오지 못했어요.
        </p>
        <Link to="/cookeeps" className="typo-m-strong text-green-deep">
          쿠킵스로 돌아가기
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen w-full flex-col items-center gap-3 px-4">
      <div className="sticky top-0 w-full">
        <RecipeDetailHeader
          title="레시피 보기"
          isLiked={recipe.isLiked}
          isBookmarked={recipe.isBookmarked}
          canLike={recipe.canLike}
          canBookmark={recipe.canBookmark}
          onLike={handleLikeToggle}
          onBookmark={handleBookmarkToggle}
        />
      </div>

      <div className="flex w-full flex-col items-center gap-3 pb-25">
        <RecipeDetailImageCard
          images={
            recipe.croppedImageUrl
              ? [recipe.croppedImageUrl]
              : recipe.recipeImageUrl
                ? [recipe.recipeImageUrl]
                : []
          }
        />

        <div className="flex w-full flex-col items-start gap-6">
          <RecipeDetailUserMeta
            userName={recipe.nickname}
            category={getFeatureLabel(recipe.feature, recipe.featureName)}
            title={recipe.title}
            usedItems={recipe.content.ingredients.user_ingredients.length}
          />

          <div className="flex w-full flex-col items-start gap-3">
            {recipe.description && (
              <RecipeDetailMemo memo={recipe.description} />
            )}

            <RecipeDetailContentSection
              recipe={{
                ingredients: {
                  user_ingredients: recipe.content.ingredients.user_ingredients,
                  optional_ingredients:
                    recipe.content.ingredients.optional_ingredients,
                  additional_ingredients:
                    recipe.content.ingredients.additional_ingredients,
                },
                steps: recipe.content.steps,
              }}
            />

            <RecipeDetailYoutube
              videos={recipe.content.youtubeReferences}
              tags={recipe.content.youtubeSearchQueries ?? []}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
