import { achievementsData, schoolingData } from '../data/portfolioData';
import '../styles/AwardsSection.css';

function AwardCard({ title, subtitle }) {
    return (
        <div className="list-item">
            <div className="t">{title}</div>
            <div className="s">{subtitle}</div>
        </div>
    );
}

export default function AwardsSection() {
    return (
        <section id="awards" className="wrap reveal">
            <div className="section-head">
                <h2>ACADEMICS & ACHIEVEMENTS</h2>
                {/* <span className="eyebrow">05 / Recognition</span> */}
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
                        Achievements
                    </div>
                    {achievementsData.map((item, idx) => (
                        <AwardCard key={idx} title={item.title} subtitle={item.subtitle} />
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
                        Schooling
                    </div>
                    {schoolingData.map((item, idx) => (
                        <AwardCard key={idx} title={item.title} subtitle={item.subtitle} />
                    ))}
                </div>
            </div>
        </section>
    );
}
