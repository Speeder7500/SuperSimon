import { afterEach, describe, expect, it, vi } from "vitest";
import { COLORS, type IGameState } from "./types";
import {
    addColor, applyInput, checkUserInput, createInitialState,
    createSequence, pickColor, startGame,
} from "./functions";

const A = COLORS[0]!;
const B = COLORS[1]!;

afterEach(() => {
    vi.restoreAllMocks(); // remet le vrai Math.random après chaque test
});

describe("pickColor", () => {
    it("renvoie toujours une couleur valide", () => {
        for (let i = 0; i < 100; i++) {
            expect(COLORS).toContain(pickColor());
        }
    });

    it("choisit selon Math.random", () => {
        vi.spyOn(Math, "random").mockReturnValue(0);
        expect(pickColor()).toBe(COLORS[0]);

        vi.spyOn(Math, "random").mockReturnValue(0.999);
        expect(pickColor()).toBe(COLORS[COLORS.length - 1]);
    });
});

describe("createSequence", () => {
    it("génère la longueur demandée", () => {
        expect(createSequence(5)).toHaveLength(5);
        expect(createSequence(0)).toEqual([]);
    });

    it("refuse une longueur négative", () => {
        expect(() => createSequence(-1)).toThrow("Longueur de séquence invalide");
    });
});

describe("addColor", () => {
    it("ajoute une couleur sans modifier l'original", () => {
        const seq = [A];
        const next = addColor(seq);
        expect(next).toHaveLength(2);
        expect(next[0]).toBe(A);
        expect(seq).toHaveLength(1);
    });
});

describe("checkUserInput", () => {
    it("partial si correct mais incomplet", () => {
        expect(checkUserInput([A, B], [A])).toEqual({ status: "partial" });
    });

    it("complete si la séquence est reproduite", () => {
        expect(checkUserInput([A, B], [A, B])).toEqual({ status: "complete" });
    });

    it("wrong si une couleur est fausse", () => {
        expect(checkUserInput([A, B], [A, A])).toEqual({ status: "wrong" });
    });

    it("wrong si le joueur saisit trop de couleurs", () => {
        expect(checkUserInput([A], [A, A])).toEqual({ status: "wrong" });
    });
});

describe("applyInput", () => {
    const waiting = (): IGameState => ({
        phase: "waiting", sequence: [A, B], input: [], round: 2, difficulty: "easy"
    });

    it("ignore les clics hors phase waiting", () => {
        const state = startGame(); // phase "showing"
        expect(applyInput(state, A)).toBe(state);
    });

    it("enregistre une bonne saisie partielle", () => {
        const next = applyInput(waiting(), A);
        expect(next.phase).toBe("waiting");
        expect(next.input).toEqual([A]);
    });

    it("passe à la manche suivante quand la séquence est complète", () => {
        const afterFirst = applyInput(waiting(), A);
        const next = applyInput(afterFirst, B);
        expect(next.phase).toBe("showing");
        expect(next.sequence).toHaveLength(3);
        expect(next.input).toEqual([]);
        expect(next.round).toBe(3);
    });

    it("termine la partie sur une erreur", () => {
        expect(applyInput(waiting(), B).phase).toBe("gameover");
    });

    it("ne modifie pas l'état d'origine", () => {
        const state = waiting();
        applyInput(state, A);
        expect(state.input).toEqual([]);
        expect(state.round).toBe(2);
    });
});

describe("états de départ", () => {
    it("createInitialState", () => {
        expect(createInitialState()).toEqual({ phase: "idle", sequence: [], input: [], round: 0, difficulty: "easy"});
    });

    it("startGame démarre à la manche 1 avec une couleur", () => {
        const state = startGame();
        expect(state.phase).toBe("showing");
        expect(state.sequence).toHaveLength(1);
        expect(state.round).toBe(1);
    });
});