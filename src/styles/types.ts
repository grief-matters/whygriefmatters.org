/**
 * Design-system prop types. Components turn these into `data-*` attributes,
 * and their scoped styles map each value to tokens in tokens.css.
 */

/* ---------- Shared ---------- */
export type Prominence = "default" | "muted" | "prominent";

/* ---------- Color ---------- */
export const colorVariants = [
  "neutral",
  "primary",
  "secondary",
  "tertiary",
  "primaryContrast",
] as const;
export type ColorVariant = (typeof colorVariants)[number];
export type SurfaceColorVariant = ColorVariant;
export type LayoutSurfaceVariantKey = 1 | 2 | 3 | 4;
export type OnSurfaceColorVariant =
  | "coolNeutral"
  | "warmNeutral"
  | "primary"
  | "secondary"
  | "tertiary"
  | "primaryContrast";

/* ---------- Spacing ---------- */
/** Steps on the --space-* scale in tokens.css */
export const spaceSettingKeys = [1, 2, 3, 4, 5, 6, 7] as const;
export type SpaceSetting = (typeof spaceSettingKeys)[number];

/* ---------- Typography ---------- */
export const textPresets = [
  "title-1",
  "title-2",
  "title-3",
  "title-4",
  "title-5",
  "body-2",
  "body-small",
  "body-1",
  "subtitle-1",
  "button-1",
  "button-2",
] as const;
export type TextPreset = (typeof textPresets)[number];
export type TextProminence = Exclude<Prominence, "prominent">;
