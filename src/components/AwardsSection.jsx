import { certificatesData, achievementsData, schoolingData } from '../data/portfolioData';
import '../styles/AwardsSection.css';

function AwardCard({ title, subtitle, link }) {
    return (
        <div className="list-item">
            <div className="t">
                {link ? (
                    <a href={link} target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'none' }}>
                        {title} <span style={{ fontSize: '12px', color: 'var(--crimson)' }}>↗</span>
                    </a>
                ) : (
                    title
                )}
            </div>
            <div className="s">{subtitle}</div>
        </div>
    );
}

export default function AwardsSection() {
    return (
        <section id="certificates" className="wrap reveal">
            <div className="section-head" id="awards">
                <h2>CERTIFICATES & ACHIEVEMENTS</h2>
            </div>
            <div className="split">
                <div className="reveal reveal-left">
                    <div className="cast-label" style={{ 
                        fontFamily: 'var(--mono)', 
                        fontSize: '11px', 
                        letterSpacing: '.12em', 
                        textTransform: 'uppercase', 
                        color: 'var(--crimson)', 
                        marginBottom: '16px' 
                    }}>
                        Certificates &amp; Recognition
                    </div>
                    {certificatesData.map((item, idx) => (
                        <AwardCard key={idx} title={item.title} subtitle={item.subtitle} link={item.link} />
                    ))}
                </div>
                <div className="reveal reveal-right">
                    <div className="cast-label" style={{ 
                        fontFamily: 'var(--mono)', 
                        fontSize: '11px', 
                        letterSpacing: '.12em', 
                        textTransform: 'uppercase', 
                        color: 'var(--crimson)', 
                        marginBottom: '16px' 
                    }}>
                        Schooling &amp; Academics
                    </div>
                    {schoolingData.map((item, idx) => (
                        <AwardCard key={idx} title={item.title} subtitle={item.subtitle} />
                    ))}
                </div>
            </div>
        </section>
    );
}
