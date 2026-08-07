import { experienceData } from '../data/portfolioData';
import '../styles/ExperienceSection.css';

function ExperienceCard({ item, revealClass = '' }) {
    const { date, role, organization, description } = item;

    return (
        <div className={`credit-row reveal ${revealClass}`}>
            <div className="credit-date">{date}</div>
            <div>
                <div className="credit-role">
                    {role} <span className="org">— {organization}</span>
                </div>
                <div className="credit-body">
                    <p>{description}</p>
                </div>
            </div>
        </div>
    );
}

export default function ExperienceSection() {
    return (
        <section id="experience" className="wrap reveal">
            <div className="section-head">
                <h2>EDUCATION & EXPERIENCE</h2>
                {/* <span className="eyebrow">04 / EDUCATION & EXPERIENCE</span> */}
            </div>

            {experienceData.map((item, index) => (
                <ExperienceCard 
                    key={item.id} 
                    item={item} 
                    revealClass={index % 2 === 0 ? 'reveal-left' : 'reveal-right'} 
                />
            ))}
        </section>
    );
}
