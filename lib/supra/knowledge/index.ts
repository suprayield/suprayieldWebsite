import { brand } from "./brand";
import { buying } from "./buying";
import { valueAdd } from "./value-add";
import type { Entry } from "./types";

export const KNOWLEDGE: Record<string, Entry> = { ...brand, ...buying, ...valueAdd };
export { fallback } from "./fallback";
export type { Entry } from "./types";
