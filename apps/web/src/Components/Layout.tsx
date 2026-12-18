import { Link } from "react-router-dom"

export const Layout = (props: any) => {
    return (<>
        <nav>
            <div>
                <ul>
                    <li>
                        <Link to="/">Home</Link>
                    </li>
                    <li>
                        <Link to="/game">Play</Link>
                    </li>
                </ul>
            </div>
        </nav>
        <main>
            {props.children}
        </main>
        <footer>
            <p>footer</p>
        </footer>
    </>)
}