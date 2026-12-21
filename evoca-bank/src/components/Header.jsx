
import { Link, NavLink } from "react-router-dom";
import "./Header.css";

function Header() {
    return (
        <header className="header">
            <div className="header-container">
                <Link to="/" className="logo">
                    evoca<span>bank</span>
                </Link>

                <nav className="navigation">
                    <NavLink to="/">Գլխավոր</NavLink>
                    <NavLink to="/about">Մեր մասին</NavLink>
                    <NavLink to="/news">Նորություններ</NavLink>
                </nav>

                <a href="https://www.evoca.am/hy" className="header-button">
                    Evoca Bank
                </a>
            </div>
        </header>
    );
}

export default Header;
