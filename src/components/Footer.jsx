import '../styles/Footer.css';

export default function Footer() {
    return (
        <footer id="contact">
            <div className="wrap reveal">
                <div className="footer-cta">
                    {/* <span className="eyebrow">06 / Contact · Now Booking</span> */}
                    <h2>Let's build<br />something.</h2>
                    <a 
                        href="mailto:dhruvgupta1075@gmail.com" 
                        className="btn primary" 
                        style={{ fontSize: '14px', padding: '16px 32px' }}
                    >
                        Email Me ↗
                    </a>
                </div>
                <div className="footer-links">
                    <span>© {new Date().getFullYear()} Dhruv Gupta</span>
                    <div className="footer-social">
                        <a href="https://github.com/DhruvGupta1075" target="_blank" rel="noopener noreferrer">GitHub</a>
                        <a href="https://linkedin.com/in/dhruvgupta1075" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
