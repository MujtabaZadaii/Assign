import React, { useState, useEffect } from 'react';
import '../styles/Navbar.css';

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

    // Using dummy links since interaction is disabled except language
    const preventClick = (e) => e.preventDefault();

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="nav-blur-bg"></div>
            <div className="nav-container">
                <a href="#" className="nav-logo" onClick={preventClick}>
                    Mujtaba
                </a>
                <ul className="nav-links">
                    <li><a href="#" className="nav-link" onClick={preventClick}>{t[language].home}</a></li>
                    <li><a href="#" className="nav-link" onClick={preventClick}>{t[language].work}</a></li>
                    <li><a href="#" className="nav-link" onClick={preventClick}>{t[language].contact}</a></li>
                </ul>
                <div className="nav-socials" onClick={toggleLanguage} style={{ cursor: 'pointer' }}>
                    <span className={`lang-opt ${language === 'en' ? 'active-lang' : ''}`}>EN</span>
                    <span className="lang-sep">/</span>
                    <span className={`lang-opt ${language === 'ur' ? 'active-lang' : ''}`}>UR</span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
