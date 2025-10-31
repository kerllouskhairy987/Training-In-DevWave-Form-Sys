import { Outlet } from "react-router-dom"
import Index from "../components/header/Index"

const RootLayout = () => {
    return (
        <div>
            <Index />
            <Outlet />
        </div>
    )
}

export default RootLayout