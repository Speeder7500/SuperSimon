import { Link } from "react-router-dom"

export const Notfound = (props: any) => {
    return (<>
        <p>404 Not found</p>
        <p>The requested page is not available</p>
        <Link to="/">
            <button>Back to home</button>
        </Link>
    </>)
}