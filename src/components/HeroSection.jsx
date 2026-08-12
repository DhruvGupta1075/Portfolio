import { useEffect, useState } from 'react';
import { snippets } from '../data/portfolioData';
import '../styles/HeroSection.css';

function TerminalCard({ onMouseMove, onMouseLeave }) {
    const [snippetIndex, setSnippetIndex] = useState(0);
    const [typedText, setTypedText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentSnippet = snippets[snippetIndex];
        const fullText = `const ${currentSnippet.key} = {\n${currentSnippet.lines.join('\n')}\n};`;

        let timer;
        if (!isDeleting && typedText.length < fullText.length) {
            timer = setTimeout(() => {
                setTypedText(fullText.substring(0, typedText.length + 1));
            }, 35);
        } else if (!isDeleting && typedText.length === fullText.length) {
            timer = setTimeout(() => {
                setIsDeleting(true);
            }, 3200);
        } else if (isDeleting && typedText.length > 0) {
            timer = setTimeout(() => {
                setTypedText(fullText.substring(0, typedText.length - 1));
            }, 18);
        } else if (isDeleting && typedText.length === 0) {
            timer = setTimeout(() => {
                setIsDeleting(false);
                setSnippetIndex((prev) => (prev + 1) % snippets.length);
            }, 0);
        }

        return () => clearTimeout(timer);
    }, [typedText, isDeleting, snippetIndex]);

    return (
        <div 
            className="terminal reveal reveal-delay-2" 
            onMouseMove={onMouseMove} 
            onMouseLeave={onMouseLeave}
        >
            <div className="terminal-bar">
                <div className="terminal-dots">
                    <span></span><span></span><span></span>
                </div>
                <span className="terminal-title">~/dhruv gupta</span>
            </div>
            <div className="terminal-body">
                <pre>{typedText}<span className="cursor"></span></pre>
            </div>
        </div>
    );
}

export default function HeroSection({ onCardMouseMove, onCardMouseLeave }) {
    return (
        <section className="hero wrap">
            <div className="hero-tags reveal">
                <div className="tag-pills">
                    <span className="pill">Full Stack</span>
                    <span className="pill">Java · DSA</span>
                    {/* <span className="pill">Linux</span> */}
                </div>
                <div className="eyebrow">
                    Status: <span className="accent">Open to work</span> · B.E. CSE, 2024–2028
                </div>
            </div>

            <div className="cast-row reveal reveal-delay-1">
                <span>Python</span>
                <span>Java</span>
                <span>JavaScript / TypeScript</span>
                <span>C / C++</span>
                <span>SQL</span>
            </div>

            <div className="hero-stage">
                <svg className="radar" viewBox="0 0 560 560" aria-hidden="true">
                    <defs>
                        <linearGradient id="radarGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" stopColor="#e31937" stopOpacity="0.9" />
                            <stop offset="100%" stopColor="#e31937" stopOpacity="0.0" />
                        </linearGradient>
                    </defs>
                    <circle className="radar-pulse-1" cx="280" cy="280" r="100"></circle>
                    <circle className="radar-pulse-2" cx="280" cy="280" r="100"></circle>
                    <circle className="fill" cx="280" cy="280" r="200"></circle>
                    <circle className="crosshair" cx="280" cy="280" r="255"></circle>
                    <circle className="crosshair" cx="280" cy="280" r="230"></circle>
                    <line className="crosshair" x1="280" y1="10" x2="280" y2="550"></line>
                    <line className="crosshair" x1="10" y1="280" x2="550" y2="280"></line>
                    <line className="radar-sweep-line" x1="280" y1="280" x2="530" y2="280"></line>
                </svg>

                <div>
                    <h1 className="name-stack reveal reveal-scale">
                        <span className="line solid">DHRUV</span>
                        <span className="line outline">GUPTA</span>
                    </h1>

                    <TerminalCard 
                        onMouseMove={onCardMouseMove} 
                        onMouseLeave={onCardMouseLeave} 
                    />
                </div>
            </div>

            <div className="hero-foot reveal reveal-delay-3">
                <div className="synopsis">
                    <span className="label">The Synopsis</span>
                    <p>Computer Science undergrad at Chitkara University who builds full-stack products end to end — auth, payments, and all the parts in between — and ships them.</p>
                </div>

                <div className="hero-cta">
                    <a href="#work" className="btn primary">View Work ↗</a>
                    <a 
                        href="./Dhruv_Gupta_Resume.pdf" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="btn"
                    >
                        Resume ↗
                    </a>
                    <a href="#contact" className="btn">Get in Touch</a>
                </div>

                <svg className="badge" viewBox="0 0 100 100" aria-hidden="true">
                    <circle className="ring" cx="50" cy="50" r="46"></circle>
                    <path id="badgePath" d="M 50,50 m -34,0 a 34,34 0 1,1 68,0 a 34,34 0 1,1 -68,0" fill="none"></path>
                    <text className="badge-text">
                        <textPath href="#badgePath" startOffset="0%">OPEN SOURCE · SHIPPING CODE · </textPath>
                    </text>
                    <text className="badge-mark" x="50" y="58" textAnchor="middle">&lt;/&gt;</text>
                </svg>
            </div>
        </section>
    );
}
