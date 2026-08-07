import { skillCategories } from '../data/portfolioData';
import '../styles/SkillsSection.css';

function SkillCard({ category, index }) {
    const { label, skills } = category;

    return (
        <div className={`cast-block cast-block-step-${index + 1} reveal`}>
            <div className="cast-label">
                <span className="step-num">0{index + 1}.</span> {label}
            </div>
            <ul>
                {skills.map((skill, idx) => (
                    <li 
                        key={idx} 
                        style={{ '--item-index': idx }}
                    >
                        {skill.name}
                        {skill.detail && <span>{skill.detail}</span>}
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default function SkillsSection() {
    return (
        <section id="skills" className="wrap reveal">
            <div className="section-head">
                <h2>Tech Stack</h2>
                {/* <span className="eyebrow">03 / Skills</span> */}
            </div>
            <div className="cast-grid">
                {skillCategories.map((category, index) => (
                    <SkillCard 
                        key={category.id} 
                        category={category} 
                        index={index}
                    />
                ))}
            </div>
        </section>
    );
}
