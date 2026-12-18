import { COLORS, type TCheckResult, type TColor, type TSequence, type IGameState } from "./types";

export const pickColor = (arr: readonly TColor[] = COLORS): TColor => {
    return arr[Math.floor(Math.random() * arr.length)]!;
}

export const createSequence = (length: number): TSequence => {
    if (length < 0)
        throw new Error("Longueur de séquence invalide");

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

export const checkUserInput = (sequence: TSequence, input: TColor[]): TCheckResult => {
    const hasError = input.some((color, i) => color !== sequence[i]);

    if (hasError) return { status: "wrong" };

    return input.length === sequence.length ? { status: "complete" } : { status: "partial" };
}

export const createInitialState = (): IGameState => {
    return { phase: "idle", sequence: [], input: [], round: 0 };
}

export const startGame = (): IGameState => {
    return { phase: "showing", sequence: createSequence(1), input: [], round: 1 };
}

export const applyInput = (state: IGameState, color: TColor): IGameState => {
    if (state.phase !== "waiting") return state;

    const inputs = [...state.input, color];
    const result = checkUserInput(state.sequence, inputs);

    switch (result.status) {
        case "partial":
            return { ...state, input: inputs };
        case "complete":
            return {
                phase: "showing",
                sequence: addColor(state.sequence),
                input: [],
                round: state.round + 1
            }
        case "wrong":
            return { ...state, input: inputs, phase: "gameover" };
    }
}

export const endShowing = (state: IGameState): IGameState => {
    if (state.phase !== "showing") return state;
    return {...state, phase: "waiting"}
}