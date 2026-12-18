import { useEffect, useState } from "react"
import { type TColor, type IGameState, COLORS_BY_DIFFICULTY, SPEED_BY_DIFFICULTY } from "@monorepo/shared/types"
import { applyInput, createInitialState, endShowing, startGame } from "@monorepo/shared/functions"
import { useLocation, useNavigate } from "react-router-dom";

const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

export const Game = () => {
    const location = useLocation();
    const autoStart = location.state?.autoStart === true;
    const [state, setState] = useState<IGameState>(() => autoStart ? startGame() : createInitialState());
    const [lit, setLit] = useState<TColor | null>(null);
    const [pressed, setPressed] = useState<TColor | null>(null);
    const navigate = useNavigate();

    const active = lit ?? pressed;

    useEffect(() => {
        if (state.phase !== "showing") return;
        let cancelled = false;

        const { flash, gap } = SPEED_BY_DIFFICULTY[state.difficulty];

        (async () => {
            await sleep(500);
            for (const color of state.sequence) {
                if (cancelled) return;
                setLit(color);
                await sleep(flash);
                setLit(null);
                await sleep(gap);
            }
            if (!cancelled) setState(endShowing);
        })();

        return () => { cancelled = true; };
    }, [state.phase, state.sequence]);

    const handleClick = async (color: TColor) => {
        setState((s) => applyInput(s, color));
        setPressed(color);
        await sleep(250);
        setPressed(null);
    }

    useEffect(() => {
        if (state.phase === "gameover")
            navigate("/gameover", { state: { round: state.round } });
    }, [state.phase])

    return (<>
        <p>Manche : {state.round}</p>
        <p>Difficulté : {state.difficulty}</p>

        {(state.phase === "idle" || state.phase === "gameover") ? (
            <button onClick={() => setState(startGame())}>Play !</button>
        ) : (
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8, width: 240 }}>
                {COLORS_BY_DIFFICULTY[state.difficulty].map((color) => (
                    <button
                        key={color}
                        disabled={state.phase !== "waiting"}
                        onClick={() => handleClick(color)}
                        style={{
                            height: 110,
                            background: color,
                            opacity: active === null || active === color ? 1 : 0.35,
                            filter: active === color ? "brightness(1.6)" : undefined,
                            transform: active === color ? "scale(1.05)" : undefined,
                            transition: "all 0.1s",
                        }}
                    />
                ))}
            </div>)}
    </>)
}