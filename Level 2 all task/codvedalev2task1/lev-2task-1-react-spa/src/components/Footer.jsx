import "../styles/Footer.css";

function Footer() {
    return (
        <footer className="footer">

            <div className="footer-content">

                <h2>TechNova</h2>

                <p>
                    Empowering businesses through modern web development.
                </p>

                <div className="footer-links">

                    <a href="/">Home</a>

                    <a href="/about">About</a>

                    <a href="/contact">Contact</a>

                </div>

                <p className="copyright">
                    © 2026 TechNova. All Rights Reserved.
                </p>

            </div>

        </footer>
    );
}

export default Footer;