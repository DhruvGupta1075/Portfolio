import '../styles/Navbar.css';

export default function Navbar() {
    return (
        <header>
            <nav className="nav">
                <a href="#top" className="logo">
                    DHRUV GUPTA
                </a>
                <ul className="nav-links" id="navLinks">
                    <li><a href="#about">About</a></li>
                    <li><a href="#work">Work</a></li>
                    <li><a href="#skills">Skills</a></li>
                    <li><a href="#experience">Experience</a></li>
                    <li><a href="#certificates">Certificates</a></li>
                    <li><a href="#contact">Contact</a></li>
                </ul>
                <div className="nav-actions">
                    <a 
                        className="icon-btn" 
                        href="https://github.com/DhruvGupta1075" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        aria-label="GitHub profile"
                    >
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                            <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.5 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.46-1.2-1.11-1.52-1.11-1.52-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.31.1-2.73 0 0 .84-.28 2.75 1.05a9.3 9.3 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.42.2 2.47.1 2.73.64.72 1.03 1.63 1.03 2.75 0 3.94-2.35 4.8-4.58 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.47-.01 2.81 0 .28.18.61.69.5A10.26 10.26 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" fill="currentColor" />
                        </svg>
                    </a>
                    <a 
                        className="btn nav-resume-btn" 
                        href="./Dhruv_Gupta_Resume.pdf" 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        Resume ↗
                    </a>
                </div>
                <button 
                    className="menu-toggle" 
                    id="menuToggle" 
                    aria-label="Toggle menu" 
                    aria-expanded="false"
                >
                    <span></span><span></span><span></span>
                </button>
            </nav>
        </header>
    );
}
