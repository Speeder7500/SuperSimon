export const COLORS = ["red", "blue", "green", "yellow", "purple", "orange", "pink", "cyan"] as const;

export const TIME = [600, 450, 200, 150] as const;

export const COLORS_BY_DIFFICULTY: Record<TGamedifficulty, readonly TColor[]> = {
    easy: ["red", "blue", "green", "yellow"],
    medium: ["red", "blue", "green", "yellow", "purple"],
    hard: ["red", "blue", "green", "yellow", "purple", "orange"],
    impossible: COLORS,
}

export const SPEED_BY_DIFFICULTY: Record<TGamedifficulty, ISpeed> = {
    easy: { flash: 600, gap: 400 },
    medium: { flash: 600, gap: 300 },
    hard: { flash: 400, gap: 200 },
    impossible: { flash: 250, gap: 120 },
};

export type TColor = (typeof COLORS)[number];

export type TSequence = TColor[];

export type TGamePhase = "idle" | "showing" | "waiting" | "success" | "gameover";

export type TGamedifficulty = "easy" | "medium" | "hard" | "impossible";

export type TCheckResult =
    | { status: "partial" }
    | { status: "complete" }
    | { status: "wrong" };

export interface IGameState {
    phase: TGamePhase;
    sequence: TSequence;
    input: TColor[];
    difficulty: TGamedifficulty;
    round: number;
}

export interface ISpeed {
    flash: number;
    gap: number;
}