import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import {
  IconFlame,
  IconBrandSafari,
  IconUsersGroup,
  IconAdjustments,
} from "@tabler/icons-react";
import ButtonRippleEffect from "@/components/shadcn-studio/button/ButtonRippleEffect";
import PostCard from "../components/cards/PostCard";
import CommentsCard from "../components/cards/CommentsCard";
import { usePostStore } from "../stores/postStore";
import { posts as mockPosts } from "../data/posts";

export default function SocialFeed() {
  const { t } = useTranslation();

  const posts = usePostStore((state) => state.posts);
  const selectedPost = usePostStore((state) => state.selectedPost);
  const setPosts = usePostStore((state) => state.setPosts);
  const setSelectedPost = usePostStore((state) => state.setSelectedPost);

  useEffect(() => {
    if (posts.length === 0) {
      setPosts(mockPosts);
    }
  }, [posts, setPosts]);

  return (
    <div className="min-h-screen bg-bg-primary p-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Feed */}
        <div className="lg:col-span-2 space-y-6">
          {/* Navigation (sin cambios) */}
          <div className="flex items-center gap-4 mb-8">
            <ButtonRippleEffect icon={<IconFlame />} text={t("popular")} />
            <ButtonRippleEffect
              icon={<IconBrandSafari />}
              text={t("discover")}
            />
            <ButtonRippleEffect icon={<IconUsersGroup />} text={t("friends")} />
            <ButtonRippleEffect
              icon={<IconAdjustments></IconAdjustments>}
              className="ml-auto"
            />
          </div>

          {/* Posts */}
          {/* 4. Itera sobre los 'posts' DEL STORE */}
          {posts.map((post) => (
            <PostCard
              key={post.id}
              post={post}
              // 5. Pasa la acción 'setSelectedPost' como prop 'onClick'
              onClick={() => setSelectedPost(post)}
              // 6. (Opcional) Pasa una prop para saber si está seleccionado
              isSelected={selectedPost?.id === post.id}
            />
          ))}
        </div>

        {/* Right Column - Comments */}
        <div className="space-y-6">
          {/* 7. LÓGICA DE COMENTARIOS CAMBIADA */}
          {selectedPost ? (
            // Si hay un post seleccionado, muestra SUS comentarios
            <CommentsCard key={selectedPost.id} post={selectedPost} />
          ) : (
            // Si no, muestra un placeholder
            <div className="text-center text-zinc-500 p-8">
              <p>{t("Click on a post to see comments")}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
