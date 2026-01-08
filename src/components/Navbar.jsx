import React, { useState, useEffect } from 'react';
import '../styles/Navbar.css';
import { useSoundManager } from '../hooks/useSoundManager';

const Navbar = ({ language, setLanguage }) => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleLanguage = () => {
        setLanguage(prev => prev === 'en' ? 'ur' : 'en');
    };

    const t = {
        en: { home: 'Home', work: 'Work', contact: 'Contact' },
        ur: { home: 'Ghar', work: 'Kaam', contact: 'Raabta' }
    };

    const { playNextSound } = useSoundManager();

    // Using dummy links since interaction is disabled except language
    const handleNavClick = (e) => {
        e.preventDefault();
        playNextSound();
    };

    const handleLanguageClick = () => {
        playNextSound();
        toggleLanguage();
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-blur-bg"></div>
            <div className="nav-container">
                <a href="#" className="nav-logo" onClick={handleNavClick}>
                    Mujtaba
                </a>
                <ul className="nav-links">
                    <li><a href="#" className="nav-link" onClick={handleNavClick}>{t[language].home}</a></li>
                    <li><a href="#" className="nav-link" onClick={handleNavClick}>{t[language].work}</a></li>
                    <li><a href="#" className="nav-link" onClick={handleNavClick}>{t[language].contact}</a></li>
                </ul>
                <div className="nav-socials" onClick={handleLanguageClick} style={{ cursor: 'pointer' }}>
                    <span className={`lang-opt ${language === 'en' ? 'active-lang' : ''}`}>EN</span>
                    <span className="lang-sep">/</span>
                    <span className={`lang-opt ${language === 'ur' ? 'active-lang' : ''}`}>UR</span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
