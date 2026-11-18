import "./Navigation.css"

function Navbar() {
    return (
        <header id="home">
            <nav id="navbar">
                <div>
                    <h1>Õpikeskkond</h1>
                </div>
                <div>
                    <ul>
                        <li>
                            <a href="#home">Avaleht</a>
                        </li>
                        <li>
                            <a href="#courses">Koolitused</a>
                        </li>
                        <li>
                            <a href="#contact">Kontact</a>
                        </li>
                    </ul>
                </div>
            </nav>
            <hr />
        </header>
    );
}

export default Navbar;