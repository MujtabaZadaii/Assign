import React, { useEffect, useRef } from 'react';
import '../styles/Hero.css';
import { useSoundManager } from '../hooks/useSoundManager';

const Hero = ({ language }) => {

    const videoUrl = "/mixkit-flying-through-the-clouds-over-the-sea-30297-hd-ready.mp4";
    const videoRef = useRef(null);

    useEffect(() => {
        if (videoRef.current) {
            videoRef.current.playbackRate = 0.8;
        }
    }, []);

    const t = {
        en: {
            title: 'Mujtaba Zadaii',
            subtitle: "Crafting digital masterpieces with MongoDB, Express, React, and Node.js. Experience the future of web development.",
            btn1: 'Explore',
            btn2: 'Connect'
        },
        ur: {
            title: 'Mujtaba Zadaii',
            subtitle: "MongoDB, Express, React, aur Node.js ke sath digital shahkaar banana. Web development ke mustaqbil ka tajurba karein.",
            btn1: 'Dekhein',
            btn2: 'Raabta'
        }
    };

    const content = t[language];

    const { playNextSound } = useSoundManager();

    return (
        <section className="hero-section">
            <video
                ref={videoRef}
                className="hero-video-bg"
                autoPlay
                muted
                loop
                playsInline
            >
                <source src={videoUrl} type="video/mp4" />
                Your browser does not support the video tag.
            </video>

            <div className="hero-overlay"></div>

            <div className="hero-content">
                <h1 className="hero-title">
                    <span style={{ display: 'block', fontSize: '0.4em', fontWeight: 300, letterSpacing: '8px', marginBottom: '15px', color: 'rgba(255,255,255,0.7)' }}>
                        {language === 'en' ? 'THE QUINTESSENCE' : 'MERA TAARUF'}
                    </span>
                    <span className="highlight">Mujtaba Zadaii</span>
                </h1>

                <p className="hero-subtitle">
                    {language === 'en'
                        ? "Orchestrating the esoteric convergence of the MERN stack to manifest scalable paradigms of digital efficacy, transcending quotidian web experiences through algorithmic precision and aesthetic sublimity."
                        : "Main Mujtaba hoon, Software Engineer aur Cyber Security Specialist. Cyber defaa (Security) aur software engineering mein meri 'kamaal' maharat aur gehra tajurba, digital duniya mein aapke asason ko mehfooz aur mustahkam banata hai."}
                </p>

                <div className="hero-buttons">
                    <div className="btn-visual btn-primary" onClick={playNextSound}>{content.btn1}</div>
                    <div className="btn-visual btn-outline" onClick={playNextSound}>{content.btn2}</div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
