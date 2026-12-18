import { Link } from "react-router-dom"

export const GameOver = (props: any) => {
    return (<>
        <p>GameOver !</p>
        <p>Score : {props.round}</p>
        <Link to="game"><button>Replay</button></Link>
        <Link to="/"><button>Go to home</button></Link>
    </>)
}