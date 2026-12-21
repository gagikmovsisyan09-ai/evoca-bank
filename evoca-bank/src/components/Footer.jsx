
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div>
                    <h2>evoca<span>bank</span></h2>
                    <p>Բանկային ծառայություններ նոր մակարդակով։</p>
                </div>

                <div className="footer-links">
                    <Link to="/">Գլխավոր</Link>
                    <Link to="/about">Մեր մասին</Link>
                    <Link to="/news">Նորություններ</Link>
                </div>

                <p>© 2026 Evoca Bank</p>
            </div>
        </footer>
    );
}

export default Footer;
