import { useEffect, useState } from "react"
import { type TColor, type IGameState, COLORS } from "@monorepo/shared/types"
import { applyInput, createInitialState, endShowing, startGame } from "@monorepo/shared/functions"

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const Game = () => {
    const [state, setState] = useState<IGameState>(createInitialState);
    const [lit, setLit] = useState<TColor | null>(null);

    useEffect(() => {
        if (state.phase !== "showing") return;
        let cancelled = false;

        (async () => {
            await sleep(500);
            for (const color of state.sequence) {
                if (cancelled) return;
                setLit(color);
                await sleep(600);
                setLit(null);
                await sleep(250);
            }
            if (!cancelled) setState(endShowing);
        })();

        return () => { cancelled = true; };
    }, [state.phase, state.sequence]);

    return (<>
        <p>Manche {state.round}</p>

        {state.phase === "gameover" && <p>Perdu ! Score : {state.round - 1} </p>}

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, width: 240 }}>
            {COLORS.map((color) => (
                <button
                    key={color}
                    disabled={state.phase !== "waiting"}
                    onClick={() => setState((s) => applyInput(s, color))}
                    style={{
                        height: 110,
                        background: color,
                        opacity: lit === null || lit === color ? 1 : 0.35,
                        filter: lit === color ? "brightness(1.6)" : undefined,
                    }}
                />
            ))}
        </div>

        {(state.phase === "idle" || state.phase === "gameover") && (
            <button onClick={() => setState(startGame())}>Jouer</button>
        )}
    </>)
}