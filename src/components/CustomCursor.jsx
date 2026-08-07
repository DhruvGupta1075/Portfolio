import { useEffect, useState } from 'react';
import '../styles/CustomCursor.css';

export default function CustomCursor() {
    const [position, setPosition] = useState({ x: -100, y: -100 });
    const [followerPos, setFollowerPos] = useState({ x: -100, y: -100 });
    const [isHovered, setIsHovered] = useState(false);
    const [isClicked, setIsClicked] = useState(false);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        let mouseX = -100;
        let mouseY = -100;
        let followerX = -100;
        let followerY = -100;
        let animationFrameId;

        const onMouseMove = (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            setPosition({ x: mouseX, y: mouseY });
            if (!isVisible) setIsVisible(true);
        };

        const onMouseDown = () => setIsClicked(true);
        const onMouseUp = () => setIsClicked(false);
        const onMouseLeave = () => setIsVisible(false);
        const onMouseEnter = () => setIsVisible(true);

        const loop = () => {
            // Lerp trailing ring physics
            followerX += (mouseX - followerX) * 0.18;
            followerY += (mouseY - followerY) * 0.18;
            setFollowerPos({ x: followerX, y: followerY });

            animationFrameId = requestAnimationFrame(loop);
        };

        window.addEventListener('mousemove', onMouseMove, { passive: true });
        window.addEventListener('mousedown', onMouseDown);
        window.addEventListener('mouseup', onMouseUp);
        document.body.addEventListener('mouseleave', onMouseLeave);
        document.body.addEventListener('mouseenter', onMouseEnter);

        animationFrameId = requestAnimationFrame(loop);

        // Hover detection on interactive elements
        const handleOver = (e) => {
            const target = e.target.closest('a, button, .btn, .film-card, .skill-card, .about-stat, .terminal, input, textarea, [role="button"], .scroll-avatar');
            setIsHovered(!!target);
        };

        window.addEventListener('mouseover', handleOver, { passive: true });

        return () => {
            window.removeEventListener('mousemove', onMouseMove);
            window.removeEventListener('mousedown', onMouseDown);
            window.removeEventListener('mouseup', onMouseUp);
            document.body.removeEventListener('mouseleave', onMouseLeave);
            document.body.removeEventListener('mouseenter', onMouseEnter);
            window.removeEventListener('mouseover', handleOver);
            cancelAnimationFrame(animationFrameId);
        };
    }, [isVisible]);

    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
        return null;
    }

    return (
        <div className={`cursor-container ${isVisible ? 'visible' : ''}`}>
            {/* Core Dot */}
            <div 
                className={`custom-cursor-dot ${isHovered ? 'hover' : ''} ${isClicked ? 'active' : ''}`}
                style={{ transform: `translate3d(${position.x}px, ${position.y}px, 0)` }}
            />
            {/* Trailing Glow Ring */}
            <div 
                className={`custom-cursor-ring ${isHovered ? 'hover' : ''} ${isClicked ? 'active' : ''}`}
                style={{ transform: `translate3d(${followerPos.x}px, ${followerPos.y}px, 0)` }}
            />
        </div>
    );
}
