import "@/components/recipe/main/recipe.css";

interface FloatingNoticeProps {
  text: string;
  className?: string;
}

export default function FloatingNotice({
  text,
  className = "",
}: FloatingNoticeProps) {
  return <div className={`floating-notice ${className}`}>{text}</div>;
}
