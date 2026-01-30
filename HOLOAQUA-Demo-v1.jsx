import React, { useState, useEffect, useRef } from 'react';

// Styles CSS intégrés
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Exo+2:wght@300;400;500;600&display=swap');
  
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }
  
  :root {
    --cyan: #00BFFF;
    --aqua: #00FFFF;
    --navy: #001F3F;
    --white: #FFFFFF;
    --deep-blue: #000B1A;
    --glow-cyan: 0 0 20px rgba(0, 191, 255, 0.5), 0 0 40px rgba(0, 191, 255, 0.3);
  }
  
  body {
    font-family: 'Exo 2', sans-serif;
    background: var(--deep-blue);
    overflow: hidden;
  }
  
  .app-container {
    width: 100%;
    max-width: 430px;
    height: 100vh;
    max-height: 932px;
    margin: 0 auto;
    background: linear-gradient(180deg, #000B1A 0%, #001F3F 50%, #003366 100%);
    position: relative;
    overflow: hidden;
  }
  
  /* Particules d'eau flottantes */
  .water-particles {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 1;
  }
  
  .particle {
    position: absolute;
    width: 4px;
    height: 4px;
    background: radial-gradient(circle, var(--aqua) 0%, transparent 70%);
    border-radius: 50%;
    animation: float-up 8s infinite ease-in-out;
    opacity: 0.6;
  }
  
  @keyframes float-up {
    0%, 100% { transform: translateY(100vh) rotate(0deg); opacity: 0; }
    10% { opacity: 0.6; }
    90% { opacity: 0.6; }
    100% { transform: translateY(-20vh) rotate(360deg); opacity: 0; }
  }
  
  /* Lignes holographiques */
  .holo-lines {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    z-index: 2;
    overflow: hidden;
  }
  
  .holo-line {
    position: absolute;
    width: 200%;
    height: 1px;
    background: linear-gradient(90deg, transparent, var(--cyan), transparent);
    animation: scan-line 4s infinite linear;
    opacity: 0.3;
  }
  
  @keyframes scan-line {
    0% { transform: translateX(-50%) translateY(0); }
    100% { transform: translateX(-50%) translateY(100vh); }
  }
  
  /* Header */
  .header {
    position: relative;
    z-index: 10;
    padding: 20px;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
  
  .logo-container {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  
  .logo-img {
    width: 40px;
    height: 40px;
    object-fit: contain;
  }
  
  .app-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 1.4rem;
    font-weight: 700;
    background: linear-gradient(135deg, var(--cyan), var(--aqua));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    text-shadow: var(--glow-cyan);
    letter-spacing: 2px;
  }
  
  .menu-btn {
    width: 44px;
    height: 44px;
    background: rgba(0, 191, 255, 0.1);
    border: 1px solid rgba(0, 255, 255, 0.3);
    border-radius: 12px;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .menu-btn:hover {
    background: rgba(0, 191, 255, 0.2);
    box-shadow: var(--glow-cyan);
  }
  
  .menu-line {
    width: 20px;
    height: 2px;
    background: var(--cyan);
    border-radius: 2px;
  }
  
  /* Écran d'accueil */
  .splash-screen {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, #000B1A 0%, #001F3F 100%);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    z-index: 100;
    animation: fade-out 0.5s ease forwards;
    animation-delay: 3s;
  }
  
  .splash-screen.visible {
    animation: none;
  }
  
  @keyframes fade-out {
    to { opacity: 0; pointer-events: none; }
  }
  
  .splash-logo {
    width: 120px;
    height: 120px;
    margin-bottom: 30px;
    animation: pulse-glow 2s infinite ease-in-out;
  }
  
  @keyframes pulse-glow {
    0%, 100% { filter: drop-shadow(0 0 20px rgba(0, 191, 255, 0.5)); transform: scale(1); }
    50% { filter: drop-shadow(0 0 40px rgba(0, 255, 255, 0.8)); transform: scale(1.05); }
  }
  
  .splash-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 2.5rem;
    font-weight: 900;
    background: linear-gradient(135deg, var(--white), var(--cyan), var(--aqua));
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    margin-bottom: 10px;
    animation: text-shimmer 3s infinite linear;
    background-size: 200% auto;
  }
  
  @keyframes text-shimmer {
    to { background-position: 200% center; }
  }
  
  .splash-subtitle {
    font-size: 1rem;
    color: var(--cyan);
    letter-spacing: 4px;
    text-transform: uppercase;
    opacity: 0.8;
  }
  
  .loading-bar {
    width: 200px;
    height: 3px;
    background: rgba(0, 191, 255, 0.2);
    border-radius: 3px;
    margin-top: 40px;
    overflow: hidden;
  }
  
  .loading-progress {
    width: 0%;
    height: 100%;
    background: linear-gradient(90deg, var(--cyan), var(--aqua));
    border-radius: 3px;
    animation: load 2.5s ease-out forwards;
  }
  
  @keyframes load {
    to { width: 100%; }
  }
  
  /* Navigation principale */
  .main-content {
    position: relative;
    z-index: 10;
    padding: 0 20px;
    height: calc(100vh - 180px);
    overflow-y: auto;
  }
  
  /* Scanner AR */
  .ar-scanner {
    position: relative;
    width: 100%;
    height: 300px;
    background: linear-gradient(180deg, rgba(0, 31, 63, 0.8), rgba(0, 11, 26, 0.9));
    border-radius: 24px;
    border: 1px solid rgba(0, 255, 255, 0.2);
    overflow: hidden;
    margin-bottom: 20px;
  }
  
  .scanner-overlay {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  
  .scanner-corners {
    position: absolute;
    top: 20px;
    left: 20px;
    right: 20px;
    bottom: 20px;
  }
  
  .corner {
    position: absolute;
    width: 30px;
    height: 30px;
    border-color: var(--cyan);
    border-style: solid;
    border-width: 0;
  }
  
  .corner.tl { top: 0; left: 0; border-top-width: 3px; border-left-width: 3px; border-radius: 8px 0 0 0; }
  .corner.tr { top: 0; right: 0; border-top-width: 3px; border-right-width: 3px; border-radius: 0 8px 0 0; }
  .corner.bl { bottom: 0; left: 0; border-bottom-width: 3px; border-left-width: 3px; border-radius: 0 0 0 8px; }
  .corner.br { bottom: 0; right: 0; border-bottom-width: 3px; border-right-width: 3px; border-radius: 0 0 8px 0; }
  
  .scan-line-anim {
    position: absolute;
    width: calc(100% - 60px);
    height: 2px;
    background: linear-gradient(90deg, transparent, var(--aqua), transparent);
    box-shadow: 0 0 20px var(--aqua);
    animation: scan 2s infinite ease-in-out;
  }
  
  @keyframes scan {
    0%, 100% { top: 30px; }
    50% { top: calc(100% - 30px); }
  }
  
  .scanner-text {
    font-family: 'Orbitron', sans-serif;
    font-size: 0.9rem;
    color: var(--cyan);
    text-align: center;
    margin-top: 20px;
  }
  
  .scanner-icon {
    width: 80px;
    height: 80px;
    border: 3px solid var(--cyan);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    animation: pulse 2s infinite;
  }
  
  @keyframes pulse {
    0%, 100% { transform: scale(1); opacity: 1; }
    50% { transform: scale(1.1); opacity: 0.7; }
  }
  
  /* Hologramme 3D animé */
  .hologram-preview {
    position: absolute;
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: center;
    perspective: 1000px;
  }
  
  .hologram-creature {
    font-size: 100px;
    animation: float-creature 3s infinite ease-in-out, rotate-holo 10s infinite linear;
    filter: drop-shadow(0 0 30px var(--cyan));
    transform-style: preserve-3d;
  }
  
  @keyframes float-creature {
    0%, 100% { transform: translateY(0) rotateY(0deg); }
    50% { transform: translateY(-20px) rotateY(10deg); }
  }
  
  @keyframes rotate-holo {
    from { transform: rotateY(0deg); }
    to { transform: rotateY(360deg); }
  }
  
  /* Galerie d'animations */
  .section-title {
    font-family: 'Orbitron', sans-serif;
    font-size: 1.1rem;
    color: var(--white);
    margin-bottom: 15px;
    display: flex;
    align-items: center;
    gap: 10px;
  }
  
  .section-title::before {
    content: '';
    width: 4px;
    height: 20px;
    background: linear-gradient(180deg, var(--cyan), var(--aqua));
    border-radius: 2px;
  }
  
  .gallery-scroll {
    display: flex;
    gap: 15px;
    overflow-x: auto;
    padding-bottom: 15px;
    margin-bottom: 20px;
    scrollbar-width: none;
  }
  
  .gallery-scroll::-webkit-scrollbar {
    display: none;
  }
  
  .gallery-item {
    flex-shrink: 0;
    width: 140px;
    height: 180px;
    background: linear-gradient(180deg, rgba(0, 191, 255, 0.1), rgba(0, 31, 63, 0.8));
    border-radius: 20px;
    border: 1px solid rgba(0, 255, 255, 0.2);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
    overflow: hidden;
  }
  
  .gallery-item:hover, .gallery-item.active {
    border-color: var(--cyan);
    box-shadow: 0 0 30px rgba(0, 191, 255, 0.3);
    transform: translateY(-5px);
  }
  
  .gallery-item.active::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: linear-gradient(180deg, transparent, rgba(0, 255, 255, 0.1));
  }
  
  .gallery-icon {
    font-size: 50px;
    margin-bottom: 10px;
    filter: drop-shadow(0 0 10px var(--cyan));
  }
  
  .gallery-name {
    font-size: 0.85rem;
    color: var(--white);
    font-weight: 500;
  }
  
  .gallery-category {
    font-size: 0.7rem;
    color: var(--cyan);
    opacity: 0.7;
    margin-top: 4px;
  }
  
  /* Boutons de contrôle */
  .controls {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 15px;
    margin-bottom: 20px;
  }
  
  .control-btn {
    background: linear-gradient(135deg, rgba(0, 191, 255, 0.15), rgba(0, 31, 63, 0.8));
    border: 1px solid rgba(0, 255, 255, 0.3);
    border-radius: 16px;
    padding: 20px 15px;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 10px;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .control-btn:hover {
    background: linear-gradient(135deg, rgba(0, 191, 255, 0.25), rgba(0, 31, 63, 0.9));
    box-shadow: var(--glow-cyan);
    transform: scale(1.02);
  }
  
  .control-icon {
    font-size: 28px;
  }
  
  .control-label {
    font-size: 0.85rem;
    color: var(--white);
    font-weight: 500;
  }
  
  /* Mode AR actif */
  .ar-active-overlay {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(circle at center, transparent 30%, rgba(0, 11, 26, 0.9) 100%);
    z-index: 50;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
  }
  
  .ar-creature-display {
    font-size: 200px;
    animation: float-big 4s infinite ease-in-out;
    filter: drop-shadow(0 0 60px var(--cyan));
  }
  
  @keyframes float-big {
    0%, 100% { transform: translateY(0) scale(1); }
    50% { transform: translateY(-30px) scale(1.05); }
  }
  
  .ar-info-panel {
    position: absolute;
    bottom: 100px;
    left: 20px;
    right: 20px;
    background: rgba(0, 31, 63, 0.9);
    border: 1px solid rgba(0, 255, 255, 0.3);
    border-radius: 20px;
    padding: 20px;
    backdrop-filter: blur(10px);
  }
  
  .ar-creature-name {
    font-family: 'Orbitron', sans-serif;
    font-size: 1.5rem;
    color: var(--white);
    margin-bottom: 5px;
  }
  
  .ar-creature-desc {
    font-size: 0.9rem;
    color: var(--cyan);
    opacity: 0.8;
    line-height: 1.5;
  }
  
  .close-ar-btn {
    position: absolute;
    top: 60px;
    right: 20px;
    width: 50px;
    height: 50px;
    background: rgba(0, 31, 63, 0.8);
    border: 2px solid var(--cyan);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 24px;
    color: var(--white);
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .close-ar-btn:hover {
    background: var(--cyan);
    color: var(--navy);
  }
  
  /* Navigation du bas */
  .bottom-nav {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 80px;
    background: linear-gradient(180deg, transparent, rgba(0, 11, 26, 0.95));
    display: flex;
    justify-content: space-around;
    align-items: center;
    padding: 0 20px;
    z-index: 20;
  }
  
  .nav-item {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 5px;
    cursor: pointer;
    transition: all 0.3s ease;
    opacity: 0.6;
  }
  
  .nav-item.active {
    opacity: 1;
  }
  
  .nav-item:hover {
    opacity: 1;
    transform: translateY(-3px);
  }
  
  .nav-icon {
    font-size: 24px;
  }
  
  .nav-label {
    font-size: 0.7rem;
    color: var(--cyan);
    font-weight: 500;
  }
  
  /* Bouton AR principal */
  .ar-main-btn {
    width: 70px;
    height: 70px;
    background: linear-gradient(135deg, var(--cyan), var(--aqua));
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-top: -30px;
    box-shadow: 0 0 30px rgba(0, 255, 255, 0.5);
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .ar-main-btn:hover {
    transform: scale(1.1);
    box-shadow: 0 0 50px rgba(0, 255, 255, 0.7);
  }
  
  .ar-main-icon {
    font-size: 32px;
  }
  
  /* Status bar */
  .status-bar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 10px 20px;
    background: rgba(0, 11, 26, 0.5);
  }
  
  .status-item {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.75rem;
    color: var(--cyan);
  }
  
  /* Animations d'eau */
  .water-effect {
    position: absolute;
    bottom: 0;
    left: 0;
    width: 100%;
    height: 200px;
    background: linear-gradient(180deg, transparent, rgba(0, 191, 255, 0.05));
    pointer-events: none;
  }
  
  .wave {
    position: absolute;
    bottom: 80px;
    left: -50%;
    width: 200%;
    height: 100px;
    background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1200 120' preserveAspectRatio='none'%3E%3Cpath d='M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z' fill='rgba(0, 191, 255, 0.1)'/%3E%3C/svg%3E") repeat-x;
    animation: wave 8s infinite linear;
    opacity: 0.5;
  }
  
  @keyframes wave {
    from { transform: translateX(0); }
    to { transform: translateX(50%); }
  }
`;

// Données des créatures holographiques
const holoCreatures = [
  { id: 1, name: 'Dauphin', icon: '🐬', category: 'Océan', desc: 'Dauphin gracieux nageant au-dessus de votre piscine' },
  { id: 2, name: 'Requin', icon: '🦈', category: 'Océan', desc: 'Requin majestueux en 3D haute définition' },
  { id: 3, name: 'Méduse', icon: '🪼', category: 'Océan', desc: 'Méduse lumineuse avec effets bioluminescents' },
  { id: 4, name: 'Baleine', icon: '🐋', category: 'Océan', desc: 'Baleine à bosse en taille réelle' },
  { id: 5, name: 'Tortue', icon: '🐢', category: 'Nature', desc: 'Tortue de mer paisible' },
  { id: 6, name: 'Galaxie', icon: '🌌', category: 'Espace', desc: 'Nébuleuse stellaire immersive' },
  { id: 7, name: 'Dragon', icon: '🐉', category: 'Fantasy', desc: 'Dragon aquatique mythique' },
  { id: 8, name: 'Sirène', icon: '🧜‍♀️', category: 'Fantasy', desc: 'Sirène enchantée' },
];

export default function HoloAquaApp() {
  const [showSplash, setShowSplash] = useState(true);
  const [selectedCreature, setSelectedCreature] = useState(holoCreatures[0]);
  const [arMode, setArMode] = useState(false);
  const [activeNav, setActiveNav] = useState('home');
  
  useEffect(() => {
    const timer = setTimeout(() => setShowSplash(false), 3500);
    return () => clearTimeout(timer);
  }, []);
  
  // Générer particules
  const particles = Array.from({ length: 30 }, (_, i) => ({
    id: i,
    left: `${Math.random() * 100}%`,
    delay: `${Math.random() * 8}s`,
    size: `${3 + Math.random() * 4}px`,
  }));

  return (
    <>
      <style>{styles}</style>
      <div className="app-container">
        {/* Particules d'eau */}
        <div className="water-particles">
          {particles.map(p => (
            <div
              key={p.id}
              className="particle"
              style={{
                left: p.left,
                animationDelay: p.delay,
                width: p.size,
                height: p.size,
              }}
            />
          ))}
        </div>
        
        {/* Lignes holographiques */}
        <div className="holo-lines">
          {[0, 1, 2].map(i => (
            <div
              key={i}
              className="holo-line"
              style={{ animationDelay: `${i * 1.3}s` }}
            />
          ))}
        </div>
        
        {/* Effet d'eau en bas */}
        <div className="water-effect">
          <div className="wave" />
        </div>
        
        {/* Écran de démarrage */}
        {showSplash && (
          <div className={`splash-screen ${showSplash ? 'visible' : ''}`}>
            <div className="splash-logo">
              <svg viewBox="0 0 100 100" fill="none">
                <circle cx="50" cy="50" r="45" stroke="url(#grad)" strokeWidth="2" fill="none" />
                <path d="M30 50 Q50 20 70 50 Q50 80 30 50" fill="url(#grad)" opacity="0.3" />
                <path d="M25 45 Q50 15 75 45" stroke="url(#grad)" strokeWidth="3" fill="none" />
                <path d="M25 55 Q50 85 75 55" stroke="url(#grad)" strokeWidth="3" fill="none" />
                <circle cx="50" cy="50" r="8" fill="url(#grad)" />
                <defs>
                  <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#00BFFF" />
                    <stop offset="100%" stopColor="#00FFFF" />
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <h1 className="splash-title">HOLOAQUA</h1>
            <p className="splash-subtitle">Piscine Holographique</p>
            <div className="loading-bar">
              <div className="loading-progress" />
            </div>
          </div>
        )}
        
        {/* Header */}
        <div className="header">
          <div className="logo-container">
            <svg width="40" height="40" viewBox="0 0 100 100" fill="none">
              <circle cx="50" cy="50" r="45" stroke="url(#gradH)" strokeWidth="2" fill="none" />
              <path d="M30 50 Q50 25 70 50 Q50 75 30 50" fill="url(#gradH)" opacity="0.5" />
              <defs>
                <linearGradient id="gradH" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00BFFF" />
                  <stop offset="100%" stopColor="#00FFFF" />
                </linearGradient>
              </defs>
            </svg>
            <span className="app-title">HOLOAQUA</span>
          </div>
          <button className="menu-btn">
            <div className="menu-line" />
            <div className="menu-line" />
            <div className="menu-line" />
          </button>
        </div>
        
        {/* Contenu principal */}
        <div className="main-content">
          {/* Scanner AR */}
          <div className="ar-scanner">
            <div className="scanner-corners">
              <div className="corner tl" />
              <div className="corner tr" />
              <div className="corner bl" />
              <div className="corner br" />
            </div>
            <div className="scan-line-anim" />
            <div className="hologram-preview">
              <div className="hologram-creature">{selectedCreature.icon}</div>
            </div>
            <div className="scanner-overlay">
              <p className="scanner-text" style={{ marginTop: 'auto', marginBottom: '15px' }}>
                Pointez vers votre piscine
              </p>
            </div>
          </div>
          
          {/* Galerie */}
          <h2 className="section-title">Animations Holographiques</h2>
          <div className="gallery-scroll">
            {holoCreatures.map(creature => (
              <div
                key={creature.id}
                className={`gallery-item ${selectedCreature.id === creature.id ? 'active' : ''}`}
                onClick={() => setSelectedCreature(creature)}
              >
                <span className="gallery-icon">{creature.icon}</span>
                <span className="gallery-name">{creature.name}</span>
                <span className="gallery-category">{creature.category}</span>
              </div>
            ))}
          </div>
          
          {/* Contrôles */}
          <div className="controls">
            <button className="control-btn" onClick={() => setArMode(true)}>
              <span className="control-icon">📷</span>
              <span className="control-label">Lancer AR</span>
            </button>
            <button className="control-btn">
              <span className="control-icon">🎨</span>
              <span className="control-label">Personnaliser</span>
            </button>
            <button className="control-btn">
              <span className="control-icon">📤</span>
              <span className="control-label">Partager</span>
            </button>
            <button className="control-btn">
              <span className="control-icon">⚙️</span>
              <span className="control-label">Paramètres</span>
            </button>
          </div>
          
          {/* Stats */}
          <div className="status-bar">
            <div className="status-item">
              <span>🎬</span>
              <span>50+ animations</span>
            </div>
            <div className="status-item">
              <span>⚡</span>
              <span>60 FPS</span>
            </div>
            <div className="status-item">
              <span>🔋</span>
              <span>Mode éco</span>
            </div>
          </div>
        </div>
        
        {/* Mode AR actif */}
        {arMode && (
          <div className="ar-active-overlay">
            <button className="close-ar-btn" onClick={() => setArMode(false)}>✕</button>
            <div className="ar-creature-display">{selectedCreature.icon}</div>
            <div className="ar-info-panel">
              <h3 className="ar-creature-name">{selectedCreature.name}</h3>
              <p className="ar-creature-desc">{selectedCreature.desc}</p>
            </div>
          </div>
        )}
        
        {/* Navigation du bas */}
        <div className="bottom-nav">
          <div 
            className={`nav-item ${activeNav === 'home' ? 'active' : ''}`}
            onClick={() => setActiveNav('home')}
          >
            <span className="nav-icon">🏠</span>
            <span className="nav-label">Accueil</span>
          </div>
          <div 
            className={`nav-item ${activeNav === 'gallery' ? 'active' : ''}`}
            onClick={() => setActiveNav('gallery')}
          >
            <span className="nav-icon">🎭</span>
            <span className="nav-label">Galerie</span>
          </div>
          <div className="ar-main-btn" onClick={() => setArMode(true)}>
            <span className="ar-main-icon">📱</span>
          </div>
          <div 
            className={`nav-item ${activeNav === 'social' ? 'active' : ''}`}
            onClick={() => setActiveNav('social')}
          >
            <span className="nav-icon">📤</span>
            <span className="nav-label">Social</span>
          </div>
          <div 
            className={`nav-item ${activeNav === 'profile' ? 'active' : ''}`}
            onClick={() => setActiveNav('profile')}
          >
            <span className="nav-icon">👤</span>
            <span className="nav-label">Profil</span>
          </div>
        </div>
      </div>
    </>
  );
}
