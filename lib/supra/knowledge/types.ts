import type { Chip } from "../types";

export type Entry = {
  text: string;
  /** Show the consultation call-to-action. */
  cta?: boolean;
  /** Add the visitor's location, budget and property type, so they can see they were remembered. */
  recap?: boolean;
  link?: { label: string; href: string };
  chips?: Chip[];
};
