import { useTranslation } from "react-i18next";
import ButtonRippleEffect from "../shadcn-studio/button/ButtonRippleEffect";
import type { Post } from "../../types/Post";

interface CommentsCardProps {
  post: Post;
}

export default function CommentsCard({ post }: CommentsCardProps) {
  const { t } = useTranslation();
  if (post.comments.length === 0) return null;

  const backgroundColors: Record<string, string> = {
    text: "bg-purple-500/20",
    youtube: "bg-red-500/20",
    image: "bg-blue-500/20",
    document: "bg-green-500/20",
  };

  const bgColor = backgroundColors[post.type] || "bg-gray-500/10";

  return (
    <div
      className={`
        ${bgColor}
        rounded p-6 relative transition-all
      `}
    >
      <h1 className="text-4xl text-text-primary font-secondary uppercase mb-4">
        {t("comments")}
      </h1>

      <div className="space-y-4 mb-4">
        {post.comments.map((comment) => (
          <div
            key={comment.id}
            className="flex items-center gap-3 bg-bg-secondary p-2 rounded"
          >
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-500"></div>
            <div className="flex-1">
              <h4 className="font-semibold text-sm font-primary text-text-primary">
                {comment.user}
              </h4>
              <p className="text-sm text-text-tertiary">{comment.time}</p>
            </div>
            <div className="flex items-center gap-2 bg-zinc-900/50 px-3 py-1 rounded-full">
              <div className="w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
                <div className="w-2 h-2 bg-white rounded-full"></div>
              </div>
              <div className="flex gap-0.5">
                {[...Array(15)].map((_, i) => (
                  <div
                    key={i}
                    className="w-0.5 h-3 bg-zinc-600 rounded-full"
                  ></div>
                ))}
              </div>
            </div>
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500 to-pink-500"></div>
          </div>
        ))}
      </div>

      <ButtonRippleEffect
        text={t("generate_podcast")}
        className="bg-primary text-xl text-text-secondary font-bold p-3 rounded w-full"
      />
    </div>
  );
}
