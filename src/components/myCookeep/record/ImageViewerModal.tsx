import { useEffect } from "react";

import CloseIcon from "@/assets/icons/x.svg?react";

interface ImageViewerModalProps {
  src: string;
  alt?: string;
  onClose: () => void;
}

export default function ImageViewerModal({
  src,
  alt = "레시피 이미지",
  onClose,
}: ImageViewerModalProps) {
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[300] mx-auto flex max-w-[450px] flex-col bg-gray-100 pt-[env(safe-area-inset-top)]"
      onClick={onClose}
    >
      <header className="flex h-10 shrink-0 items-center justify-start px-4">
        <button
          type="button"
          aria-label="닫기"
          onClick={e => {
            e.stopPropagation();
            onClose();
          }}
          className="flex h-10 w-10 items-center justify-start"
        >
          <CloseIcon className="text-gray-10 h-6 w-6" />
        </button>
      </header>

      <div className="flex min-h-0 flex-1 items-center justify-center">
        <img
          src={src}
          alt={alt}
          className="max-h-full w-full object-contain"
          onClick={e => e.stopPropagation()}
        />
      </div>
    </div>
  );
}
