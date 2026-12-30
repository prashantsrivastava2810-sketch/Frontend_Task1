
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">

            <h2 className="nav-logo">
                Prashant<span>.</span>
            </h2>

            <div className="nav-links">

                <a href="#home">Home</a>

                <a href="#about">About</a>

                <a href="#contact">Contact</a>

            </div>

            <a
                href="/Prashant-Srivastava-Resume.pdf"
                download
                className="download-btn"
            >
                Download CV ↓
            </a>

        </nav>
    );
}

export default Navbar;
