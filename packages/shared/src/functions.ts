import { COLORS, type TColor } from "./types";

export const pickColor = (arr: readonly TColor[] = COLORS): TColor => {
    return arr[Math.floor(Math.random() * arr.length)]!;
}