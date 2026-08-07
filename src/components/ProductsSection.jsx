import { productsData } from '../data/portfolioData';
import '../styles/ProductsSection.css';

function ProductCard({ project, delayClass = '', onMouseMove, onMouseLeave }) {
    const { role, title, description, stack, githubUrl, liveUrl, featured } = project;

    return (
        <div 
            className={`film-card reveal ${delayClass} ${featured ? 'featured-card' : ''}`}
            onMouseMove={onMouseMove}
            onMouseLeave={onMouseLeave}
        >
            <div className="card-top-bar">
                <span className="film-role">{role}</span>
                {featured && <span className="featured-badge">Featured</span>}
            </div>

            <h3 className="card-title">{title}</h3>
            
            <p className="card-description">{description}</p>

            <div className="film-stack">
                {stack.map((tech, index) => (
                    <span key={index}>{tech}</span>
                ))}
            </div>

            <div className="card-actions">
                {githubUrl && (
                    <a 
                        className="film-link" 
                        href={githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        <span>View Repository</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M7 17L17 7M17 7H7M17 7V17"/>
                        </svg>
                    </a>
                )}
                {liveUrl && (
                    <a 
                        className="film-link live-link" 
                        href={liveUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                    >
                        <span>Live Demo</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
                            <polyline points="15 3 21 3 21 9"/>
                            <line x1="10" y1="14" x2="21" y2="3"/>
                        </svg>
                    </a>
                )}
            </div>
        </div>
    );
}

export default function ProductsSection({ onCardMouseMove, onCardMouseLeave }) {
    return (
        <section id="work" className="wrap reveal">
            <div className="section-head">
                <h2>Featured Projects</h2>
                {/* <span className="eyebrow">02 / Work</span> */}
            </div>
            <div className="film-grid">
                {productsData.map((project, index) => (
                    <ProductCard
                        key={project.id}
                        project={project}
                        delayClass={`reveal-delay-${(index % 3) + 1}`}
                        onMouseMove={onCardMouseMove}
                        onMouseLeave={onCardMouseLeave}
                    />
                ))}
            </div>
        </section>
    );
}
