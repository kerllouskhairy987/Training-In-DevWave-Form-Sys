import { Link, useLocation } from "react-router-dom"

const PageNotFound = () => {
    const { pathname } = useLocation()

    return (
        <div className="page-not-found">
            <h2>Page Not Found</h2>
            <p>404</p>
            <p>OOps something went wrong, please try again</p>

            <div>
                <Link to={"/"} reloadDocument>Home</Link>
                <Link to={pathname} reloadDocument>Refresh</Link>
            </div>
        </div>
    )
}

export default PageNotFound