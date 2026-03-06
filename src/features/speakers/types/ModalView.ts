import type { Speaker } from "./Speaker";

export type ModalView =
  | { type: "create" }
  | { type: "edit"; speaker: Speaker };
