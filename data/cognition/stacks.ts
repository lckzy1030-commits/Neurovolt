import type { CognitionStack } from "./types";
import { afterAndrogen, onAndrogenCover, onTrenCover } from "./rosters/androgen-cover";
import { deadlineDay } from "./rosters/deadline-day";
import { dopamineReset } from "./rosters/dopamine-reset";
import { flowState } from "./rosters/flow-state";
import { looseLips } from "./rosters/loose-lips";
import { mitoFloor } from "./rosters/mito-floor";
import { nightShift } from "./rosters/night-shift";
import { quietMind } from "./rosters/quiet-mind";
import { socialRoom } from "./rosters/social-room";
import { studyTime } from "./rosters/study-time";
import { thinkQuick } from "./rosters/think-quick";
import { wordRetrieval } from "./rosters/word-retrieval";

export const COGNITION_STACKS: CognitionStack[] = [
  studyTime,
  looseLips,
  thinkQuick,
  wordRetrieval,
  dopamineReset,
  onAndrogenCover,
  onTrenCover,
  afterAndrogen,
  quietMind,
  nightShift,
  deadlineDay,
  socialRoom,
  flowState,
  mitoFloor,
];

export function getCognitionStack(slug: string) {
  return COGNITION_STACKS.find((s) => s.slug === slug);
}
