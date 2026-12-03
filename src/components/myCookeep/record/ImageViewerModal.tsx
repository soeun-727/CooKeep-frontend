import { useEffect } from "react";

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
    document.body.style.overflow = "hidden"; // 뒤 스크롤 방지

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-[300] flex items-center justify-center bg-black/90"
      onClick={onClose}
    >
      <button
        type="button"
        aria-label="닫기"
        onClick={onClose}
        className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-2xl leading-none text-white"
      >
        ✕
      </button>
      <img
        src={src}
        alt={alt}
        className="max-h-full max-w-full object-contain"
        onClick={e => e.stopPropagation()}
      />
    </div>
  );
}