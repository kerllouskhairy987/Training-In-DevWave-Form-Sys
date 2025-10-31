import { NavLink } from "react-router-dom"
import "./style.module.css"

const Index = () => {
    const dataFromLocaleStorage = JSON.parse(localStorage.getItem("data") || '{}')
    console.log(JSON.stringify(dataFromLocaleStorage))
    return (
        <header>
            <NavLink to="/">LOGO</NavLink>
            <nav>
                <ul>
                    <li><NavLink to="/about">About</NavLink></li>
                    <li><NavLink to="/form">Form</NavLink></li>
                </ul>
            </nav>
        </header>
    )
}

export default Index