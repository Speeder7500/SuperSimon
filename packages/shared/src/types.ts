export const COLORS = ["red", "blue", "green", "yellow"] as const;

export type TColor = (typeof COLORS)[number];

export type TSequence = TColor[];

export type TGamePhase = "idle" | "showing" | "waiting" | "success" | "gameover";

export interface IGameState {
    phase: TGamePhase;
    sequence: TSequence;
    input: TColor[];
    round: number
}

export type TCheckResult =
    | { status: "partial" }
    | { status: "complete" }
    | { status: "wrong"};