import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Post } from "../types/Post";

interface PostState {
  posts: Post[];
  selectedPost: Post | null;
  setSelectedPost: (post: Post) => void;
  setPosts: (allPosts: Post[]) => void;
}

export const usePostStore = create<PostState>()(
  persist(
    (set) => ({
      posts: [],
      selectedPost: null,

      setSelectedPost: (postToSelect) => set({ selectedPost: postToSelect }),
      setPosts: (allPosts) => set({ posts: allPosts }),
    }),

    {
      name: "post-storage",
      partialize: (state) => ({
        posts: state.posts,
      }),
    }
  )
);
