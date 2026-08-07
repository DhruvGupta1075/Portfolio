import { useEffect } from 'react';
import '../styles/global.css';
import heroImg from '../assets/hero.png';
import CustomCursor from './CustomCursor';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import AboutSection from './AboutSection';
import ProductsSection from './ProductsSection';
import SkillsSection from './SkillsSection';
import ExperienceSection from './ExperienceSection';
import AwardsSection from './AwardsSection';
import Footer from './Footer';

export default function Component() {
    // Scroll to top on page refresh / reload
    useEffect(() => {
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);

        const handleBeforeUnload = () => {
            window.scrollTo(0, 0);
        };
        window.addEventListener('beforeunload', handleBeforeUnload);
        return () => window.removeEventListener('beforeunload', handleBeforeUnload);
    }, []);

    // Ambient Mouse Spotlight Tracking
    useEffect(() => {
        const handleMouseMove = (e) => {
            document.documentElement.style.setProperty('--mouse-x', `${e.clientX}px`);
            document.documentElement.style.setProperty('--mouse-y', `${e.clientY}px`);
        };
        window.addEventListener('mousemove', handleMouseMove, { passive: true });
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // Mobile Nav Toggle
    useEffect(() => {
        const menuToggle = document.getElementById('menuToggle');
        const navLinks = document.getElementById('navLinks');
        if (menuToggle && navLinks) {
            const handleToggle = () => {
                const open = navLinks.classList.toggle('open');
                menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
            };
            menuToggle.addEventListener('click', handleToggle);

            const handleLinkClick = () => {
                navLinks.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
            };
            const links = navLinks.querySelectorAll('a');
            links.forEach(a => a.addEventListener('click', handleLinkClick));

            return () => {
                menuToggle.removeEventListener('click', handleToggle);
                links.forEach(a => a.removeEventListener('click', handleLinkClick));
            };
        }
    }, []);

    // Scroll Progress Line & Active Nav Link Highlight
    useEffect(() => {
        const progressBar = document.getElementById('scrollProgressBar');
        const sections = document.querySelectorAll('section[id], main[id], footer[id]');
        const navItems = document.querySelectorAll('.nav-links a');

        const handleScroll = () => {
            const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            if (progressBar) {
                progressBar.style.width = `${scrolled}%`;
            }

            let currentSection = '';
            sections.forEach(section => {
                const sectionTop = section.offsetTop - 130;
                const sectionHeight = section.offsetHeight;
                if (winScroll >= sectionTop && winScroll < sectionTop + sectionHeight) {
                    currentSection = section.getAttribute('id');
                }
            });

            navItems.forEach(item => {
                item.classList.remove('active');
                if (currentSection && item.getAttribute('href') === `#${currentSection}`) {
                    item.classList.add('active');
                }
            });
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // IntersectionObserver Scroll Reveal Animations
    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    // 3D Tilt Effect on Interactive Cards
    const handleCardMouseMove = (e) => {
        const card = e.currentTarget;
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = (centerY - y) / 16;
        const rotateY = (x - centerX) / 16;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    };

    const handleCardMouseLeave = (e) => {
        const card = e.currentTarget;
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    };

    return (
        <div className="portfolio-app">
            {/* Custom Glowing Cursor */}
            <CustomCursor />

            {/* Background Grid Pattern */}
            <div className="bg-grid-pattern"></div>

            {/* Top Scroll Progress Bar */}
            <div className="scroll-progress-container">
                <div className="scroll-progress-bar" id="scrollProgressBar">
                    <div className="scroll-avatar" title="Dhruv Gupta">
                        <img 
                            src={heroImg} 
                            alt="Avatar" 
                            onError={(e) => { e.target.style.display = 'none'; }} 
                        />
                        <span className="scroll-avatar-fallback">DG</span>
                    </div>
                </div>
            </div>

            {/* Navigation Header Component */}
            <Navbar />

            <main id="top">
                {/* Hero Section Component */}
                <HeroSection 
                    onCardMouseMove={handleCardMouseMove} 
                    onCardMouseLeave={handleCardMouseLeave} 
                />

                {/* About / Origin Section Component */}
                <AboutSection />

                {/* Products / Featured Projects Section Component */}
                <ProductsSection 
                    onCardMouseMove={handleCardMouseMove} 
                    onCardMouseLeave={handleCardMouseLeave} 
                />

                {/* Skills Component */}
                <SkillsSection />

                {/* Experience Component */}
                <ExperienceSection />

                {/* Awards & Recognition Component */}
                <AwardsSection />
            </main>

            {/* Footer Component */}
            <Footer />
        </div>
    );
}