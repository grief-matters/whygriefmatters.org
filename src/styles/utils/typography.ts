import type { TextPreset, TextProminence } from "../types";

export { textPresets, type TextPreset, type TextProminence } from "../types";

/**
 * @deprecated Tailwind class maps, removed when Tailwind is removed.
 * Import types from "@styles/types" instead.
 */

interface TextPresetDefinition {
  fontFamily: string;
  fontSize: string;
  fontWeight: string;
}
export type TextProminenceMap = Record<TextProminence, string>;

/**
 * Maps
 */

export const textPresetMap: Record<TextPreset, TextPresetDefinition> = {
  "title-1": {
    fontFamily: "font-serif",
    fontSize: "text-4xl",
    fontWeight: "font-bold",
  },
  "title-2": {
    fontFamily: "font-serif",
    fontSize: "text-3xl",
    fontWeight: "font-bold",
  },
  "title-3": {
    fontFamily: "font-serif",
    fontSize: "text-2xl",
    fontWeight: "font-bold",
  },
  "title-4": {
    fontFamily: "font-serif",
    fontSize: "text-xl",
    fontWeight: "font-bold",
  },
  "title-5": {
    fontFamily: "font-serif",
    fontSize: "text-lg",
    fontWeight: "font-bold",
  },
  "body-2": {
    fontFamily: "font-serif",
    fontSize: "text-lg",
    fontWeight: "font-normal",
  },
  "body-1": {
    fontFamily: "font-serif",
    fontSize: "text-base",
    fontWeight: "font-normal",
  },
  "body-small": {
    fontFamily: "font-serif",
    fontSize: "text-sm",
    fontWeight: "font-normal",
  },
  "subtitle-1": {
    fontFamily: "font-sans-b",
    fontSize: "text-sm",
    fontWeight: "font-normal",
  },
  "button-1": {
    fontFamily: "font-sans-a",
    fontSize: "text-base",
    fontWeight: "font-bold",
  },
  "button-2": {
    fontFamily: "font-serif",
    fontSize: "text-base",
    fontWeight: "font-bold",
  },
};

export const textPresetClassMap: Record<TextPreset, string> =
  Object.fromEntries(
    Object.entries(textPresetMap).map(
      ([key, { fontFamily, fontSize, fontWeight }]) => [
        key,
        `${fontFamily} ${fontWeight} ${fontSize}`,
      ],
    ),
  ) as Record<TextPreset, string>;
