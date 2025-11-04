import {
  IconLetterT,
  IconClipboardText,
  IconPhotoScan,
  IconBrandYoutube,
} from "@tabler/icons-react";

import type { Post } from "../../types/Post";

interface PostCardProps {
  post: Post;
  onClick?: () => void;
  isSelected?: boolean;
}

export default function PostCard({ post, onClick, isSelected }: PostCardProps) {
  const backgroundColors: Record<string, string> = {
    text: "bg-purple-500/20",
    youtube: "bg-red-500/20",
    image: "bg-blue-500/20",
    document: "bg-green-500/20",
  };

  const bgColor = backgroundColors[post.type] || "bg-gray-500/10";

  return (
    <div
      onClick={onClick}
      className={`
        ${bgColor}
        rounded p-6 relative transition-all cursor-pointer
        ${isSelected ? "ring-2 ring-purple-400" : ""}
      `}
    >
      {/* Header */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-400 to-pink-500"></div>
        <div>
          <h3 className="font-semibold font-primary text-text-primary">
            {post.user}
          </h3>
          <p className="text-xs font-primary text-text-tertiary">{post.time}</p>
        </div>

        {post.type === "text" && (
          <div className="ml-auto w-8 h-8 text-text-tertiary">
            <IconLetterT />
          </div>
        )}

        {post.type === "youtube" && (
          <div className="ml-auto w-8 h-8 text-text-tertiary">
            <IconBrandYoutube />
          </div>
        )}

        {post.type === "image" && (
          <div className="ml-auto w-8 h-8 text-text-tertiary">
            <IconPhotoScan />
          </div>
        )}

        {post.type === "document" && (
          <div className="ml-auto w-8 h-8 text-text-tertiary">
            <IconClipboardText />
          </div>
        )}
      </div>

      {/* Content */}
      {post.type === "image" ||
      post.type === "youtube" ||
      post.type === "document" ? (
        <div className="flex gap-6 items-start">
          <div className="relative flex-shrink-0">
            <img
              src={post.image}
              alt="Post content"
              className="w-96 h-56 object-cover rounded-2xl shadow-md"
            />
          </div>
          <p className="text-text-primary font-primary leading-relaxed">
            {post.content}
          </p>
        </div>
      ) : (
        <p className="text-text-primary font-primary">{post.content}</p>
      )}
    </div>
  );
}
