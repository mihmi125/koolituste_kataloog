import { useContext } from "react"
import { FavoritesContext } from "../../context/FavoritesContext.jsx"
import "./Navigation.css"

function Navbar() {
    const { favorites } = useContext(FavoritesContext)

    return (
        <header>
            <nav id="navbar">
                <div>
                    <h1>Õpikeskkond</h1>
                </div>
                <hr />
                <div>
                    <ul>
                        <li><a href="#home">Avaleht</a></li>
                        <li><a href="#courses">Koolitused</a></li>
                        <li><a href="#contact">Kontakt</a></li>
                        <li className="fav-count">Lemmikkursused: {favorites.length}</li>
                    </ul>
                </div>
                <hr />
            </nav>
            <hr />
        </header>
    );
}

export default Navbar;