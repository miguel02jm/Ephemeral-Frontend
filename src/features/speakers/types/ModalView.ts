import type { Speaker } from "./Speaker";

export type ModalView =
  | { type: "create" }
  | { type: "edit"; speaker: Speaker }
  | { type: "knowledge"; speaker: Speaker }
  | { type: "addSource"; speaker: Speaker }
  | { type: "addText"; speaker: Speaker }
  | { type: "addYoutube"; speaker: Speaker }
  | { type: "addDocument"; speaker: Speaker }
  | { type: "addImage"; speaker: Speaker };
