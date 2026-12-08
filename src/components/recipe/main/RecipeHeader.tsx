import { useState } from "react";
import { useMatch, useNavigate, useParams } from "react-router-dom";

import { useRecipeFlowStore } from "@/stores/useRecipeFlowStore";
import { useRecipeStore } from "@/stores/useRecipeStore";

import BackIcon from "@/assets/back.svg?react";
import HeartIcon from "@/assets/icons/heart_vector.svg?react";
import MenuIcon from "@/assets/recipe/main/menu.svg?react";

import Sidebar from "../sidebar/SideBar";

interface RecipeHeaderProps {
  title?: string;
}

export default function RecipeHeader({ title }: RecipeHeaderProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { sessionId: paramSessionId } = useParams();
  const generatedResultMatch = useMatch("/recipe/result");
  const { sessionId: flowSessionId } = useRecipeFlowStore();
  const { pinned, toggleLike } = useRecipeStore();
  const navigate = useNavigate();
  const currentSessionId = paramSessionId
    ? Number(paramSessionId)
    : generatedResultMatch
      ? flowSessionId
      : null;
  const isLiked = pinned.some(p => p.sessionId === currentSessionId);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  const handleToggleLike = async () => {
    if (currentSessionId) {
      await toggleLike(currentSessionId);
    }
  };

  return (
    <>
      <header className="relative flex w-full max-w-[450px] items-center justify-between py-2">
        {title && (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <h1 className="typo-l-strong text-gray-80 whitespace-nowrap">
              {title}
            </h1>
          </div>
        )}

        {/* 왼쪽: 뒤로가기 버튼 */}
        <button
          onClick={() => navigate("/recipe")}
          disabled={!currentSessionId}
          className={`z-10 flex h-10 w-10 items-center justify-start ${
            currentSessionId ? "visible cursor-pointer" : "invisible"
          }`}
        >
          <BackIcon width={21} height={20} />
        </button>

        {/* 오른쪽: 좋아요 & 메뉴 버튼 */}
        <div className="flex">
          {currentSessionId && (
            <button
              onClick={handleToggleLike}
              className="z-10 flex h-10 w-10 cursor-pointer items-center justify-end"
            >
              <HeartIcon
                width={24}
                height={21}
                className={`stroke-gray-10 fill-current ${
                  isLiked ? "text-gray-30" : "text-transparent"
                }`}
              />
            </button>
          )}
          <button
            onClick={toggleSidebar}
            className="z-10 flex h-10 w-10 cursor-pointer items-center justify-end"
          >
            <MenuIcon width={22} height={22} />
          </button>
        </div>
      </header>

      {/* 사이드바 */}
      <Sidebar
        currentSessionId={currentSessionId}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />
    </>
  );
}
