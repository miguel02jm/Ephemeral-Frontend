export interface Comment {
  id: number;
  user: string;
  time: string;
}

interface PostBase {
  id: number;
  user: string;
  time: string;
  content: string;
  comments: Comment[];
}

interface TextPost extends PostBase {
  type: "text";
}

interface ImagePost extends PostBase {
  type: "image";
  image: string;
}

interface YoutubePost extends PostBase {
  type: "youtube";
  image: string;
}

interface DocumentPost extends PostBase {
  type: "document";
  image: string;
}

export type Post = TextPost | ImagePost | YoutubePost | DocumentPost;
