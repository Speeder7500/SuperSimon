import { COLORS, type TCheckResult, type TColor, type TSequence } from "./types";

export const pickColor = (arr: readonly TColor[] = COLORS): TColor => {
    return arr[Math.floor(Math.random() * arr.length)]!;
}

export const createSequence = (length: number): TSequence => {
    let sequence: TSequence = [];
    for (let i: number = 0; i < length; i++) {
        sequence.push(pickColor());
    }

    return sequence;
}

export const addColor = (sequence: TSequence): TSequence => {
    const newColor: TColor = pickColor();
    return [...sequence, newColor]
}

export const checkUserInput = (input: TColor[], sequence: TSequence): TCheckResult => {
    const hasError = input.some((color, i) => color !== sequence[i]);

    if (hasError) return "error";

    return input.length === sequence.length ? "complete" : "uncompleted";
}