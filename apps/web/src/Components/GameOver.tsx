import { Link, Navigate, useLocation } from "react-router-dom"

export const GameOver = (props: any) => {
    const location = useLocation();
    const round = location.state?.round;

    if (round === undefined) return <Navigate to="/" replace />;
    return (<>
        <p>GameOver !</p>
        <p>Score : {round - 1}</p>
        <Link to="/game" state={{ autoStart: true }}><button>Replay</button></Link>
        <Link to="/"><button>Go to home</button></Link>
    </>)
}