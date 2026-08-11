import { statsData } from '../data/portfolioData';
import '../styles/AboutSection.css';

function AboutStatCard({ num, cap }) {
    return (
        <div className="about-stat">
            <div className="num">{num}</div>
            <div className="cap">{cap}</div>
        </div>
    );
}

export default function AboutSection() {
    return (
        <section id="about" className="wrap reveal">
            <div className="section-head">
                <h2>About Me</h2>
                {/* <span className="eyebrow">01 / About</span> */}
            </div>
            <div className="about-grid">
                <div className="about-stats-col reveal reveal-left">
                    {statsData.map((stat, idx) => (
                        <AboutStatCard key={idx} num={stat.num} cap={stat.cap} />
                    ))}
                </div>
                <div className="about-copy reveal reveal-right">
                    <p>I'm a B.E. Computer Science Engineering student at Chitkara University, Punjab, building web platforms that go beyond the tutorial stack — real authentication, real payments, real deployments.</p>
                    <p>Outside coursework, I split time between Java data structures &amp; algorithms and shipping side projects — most recently interning as a Full Stack Web Development Intern at Elevance Skills, where I built a Q&amp;A developer platform end to end.</p>
                </div>
            </div>
        </section>
    );
}
