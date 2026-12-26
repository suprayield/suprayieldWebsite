import type { Chip } from "../types";

export type Entry = {
  text: string;
  /** Show the consultation call-to-action. */
  cta?: boolean;
  link?: { label: string; href: string };
  chips?: Chip[];
};
