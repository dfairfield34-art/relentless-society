import React, { useState } from 'react';
import { ShoppingBag, ChevronRight, ChevronDown, Instagram, Twitter, Youtube, Check } from 'lucide-react';

// ============================================
// THE RELENTLESS SOCIETY™ - WITH ANIMATED PLACEHOLDERS
// Domain: relentlessbrands.store
// ============================================

const colors = {
  bg: {
    primary: '#0A0A0A',
    secondary: '#0F0F0F',
    tertiary: '#141414',
    surface: '#1A1A1A',
    elevated: '#1F1F1F',
  },
  text: {
    primary: '#FAFAFA',
    secondary: '#A3A3A3',
    tertiary: '#737373',
    muted: '#525252',
  },
  border: {
    subtle: 'rgba(255,255,255,0.06)',
    default: 'rgba(255,255,255,0.10)',
    strong: 'rgba(255,255,255,0.16)',
  },
  gold: '#C9A962',
  goldLight: '#D4B978',
  goldDark: '#A68B4B',
  accent: '#38BDF8',
  accentMuted: '#0EA5E9',
};

// Product Data
const products = {
  athletics: [
    { id: 1, name: 'RELENTLESS ATHLETICS TEE', series: 'SIGNATURE', price: 48, image: null, placeholderType: 'athletics-runner', category: 'tops', description: 'Gold runner icon front left chest. Full back print with motion lines and lightning bolt accent.', brand: 'athletics' },
    { id: 2, name: 'RELENTLESS ATHLETICS HOODIE', series: 'SHIELD', price: 85, image: null, placeholderType: 'athletics-shield', category: 'outerwear', description: 'Heavyweight cotton blend. Shield crest back print with runner emblem.', brand: 'athletics' },
    { id: 3, name: 'RELENTLESS ATHLETICS TEE', series: 'BLACKOUT', price: 52, image: null, placeholderType: 'athletics-blackout', category: 'tops', description: 'Tonal black-on-black RLNTLS back print. Stealth runner icon.', brand: 'athletics' },
    { id: 4, name: 'RELENTLESS ATHLETICS TEE', series: 'BOLT', price: 48, image: null, placeholderType: 'athletics-bolt', category: 'tops', description: 'Lightning bolt chest hit. Arched "RELENTLESS ATHLETICS" back.', brand: 'athletics' },
    { id: 5, name: 'RELENTLESS ATHLETICS CREWNECK', series: 'SIGNATURE', price: 72, image: null, placeholderType: 'athletics-runner', category: 'outerwear', description: 'French terry construction. RA monogram chest. Motion crest back.', brand: 'athletics' },
    { id: 6, name: 'RELENTLESS ATHLETICS SHORTS', series: 'TRAINING', price: 55, image: null, placeholderType: 'athletics-bolt', category: 'bottoms', description: '7-inch inseam. Runner icon left leg. Built for explosive movement.', brand: 'athletics' },
  ],
  iron: [
    { id: 101, name: 'RELENTLESS IRON TEE', series: 'BARBELL CLUB', price: 48, image: null, placeholderType: 'iron-barbell', category: 'tops', description: 'Barbell crest front. "IRON SHARPENS IRON" back print. Built for the platform.', brand: 'iron' },
    { id: 102, name: 'RELENTLESS IRON HOODIE', series: 'HEAVYWEIGHT', price: 88, image: null, placeholderType: 'iron-plates', category: 'outerwear', description: 'Extra heavyweight fleece. Oversized fit for big lifters. Stacked plates back graphic.', brand: 'iron' },
    { id: 103, name: 'RELENTLESS IRON TEE', series: 'FORGE', price: 45, image: null, placeholderType: 'iron-forge', category: 'tops', description: 'Anvil and hammer chest logo. "FORGED IN IRON" tagline. Premium cotton.', brand: 'iron' },
    { id: 104, name: 'RELENTLESS IRON STRINGER', series: 'LIFT', price: 38, image: null, placeholderType: 'iron-barbell', category: 'tops', description: 'Deep cut armholes. Minimal branding. Let your physique do the talking.', brand: 'iron' },
    { id: 105, name: 'RELENTLESS IRON JOGGERS', series: 'PLATFORM', price: 72, image: null, placeholderType: 'iron-plates', category: 'bottoms', description: 'Tapered fit. Reinforced knees. Chalk-resistant fabric.', brand: 'iron' },
    { id: 106, name: 'RELENTLESS IRON BELT', series: 'FOUNDATION', price: 95, image: null, placeholderType: 'iron-barbell', category: 'accessories', description: '10mm leather. Competition approved. Built for PRs.', brand: 'iron' },
  ],
  rlntls: [
    { id: 7, name: 'RLNTLS GRIP TOWEL', series: 'GAMEDAY', price: 28, image: null, placeholderType: 'rlntls', category: 'towels', description: 'Max-absorb fabric. Silicone grip print. Helmet clip ready.', brand: 'rlntls' },
    { id: 8, name: 'RLNTLS MOUTHGUARD', series: 'CUSTOM FIT', price: 35, image: null, placeholderType: 'rlntls', category: 'mouthguards', description: 'Heat-moldable. Secure fit. Breathe easy, hit hard.', brand: 'rlntls' },
    { id: 9, name: 'RLNTLS ARM SLEEVE', series: 'PRO COMPRESSION', price: 32, image: null, placeholderType: 'rlntls', category: 'accessories', description: 'Graduated compression. UV protection. Clean aesthetic.', brand: 'rlntls' },
    { id: 10, name: 'RLNTLS SKULL CAP', series: 'GAMEDAY', price: 26, image: null, placeholderType: 'rlntls', category: 'accessories', description: 'Moisture-wicking. Low-profile fit. Under-helmet ready.', brand: 'rlntls' },
  ],
  faith: [
    { id: 11, name: 'FAITH OVER FEAR TEE', series: 'REVIVAL', price: 45, image: null, placeholderType: 'faith-cross', category: 'tees', description: 'Signature gold cross design. "FAITH OVER FEAR" front.', brand: 'faith' },
    { id: 12, name: 'RELENTLESS FAITH TEE', series: 'WINGED CROSS', price: 48, image: null, placeholderType: 'faith-wings', category: 'tees', description: 'Winged cross chest logo. Full back crest with EST. 2024.', brand: 'faith' },
    { id: 13, name: 'RELENTLESS FAITH HOODIE', series: 'ARMOR OF GOD', price: 78, image: null, placeholderType: 'faith-wings', category: 'hoodies', description: 'Heavyweight. Winged cross left chest. Large back crest.', brand: 'faith' },
    { id: 14, name: 'FAITH OVER FEAR TEE', series: 'SCRIPTURE', price: 42, image: null, placeholderType: 'faith-cross', category: 'tees', description: 'Stacked typography. Gold line accents.', brand: 'faith' },
    { id: 15, name: 'REVIVAL TEE', series: 'SCRIPT', price: 40, image: null, placeholderType: 'faith-revival', category: 'tees', description: 'Elegant script "Revival" back print. Minimal chest branding.', brand: 'faith' },
    { id: 16, name: 'RELENTLESS FAITH CREWNECK', series: 'BADGE', price: 68, image: null, placeholderType: 'faith-badge', category: 'crewnecks', description: 'Circular badge design. Gold embroidered details.', brand: 'faith' },
  ],
  young: [
    { id: 17, name: 'Y&R ESSENTIAL TEE', series: 'CORE', price: 42, image: null, placeholderType: 'young', category: 'tees', description: 'Premium cotton. Clean Y&R chest logo.', brand: 'young' },
    { id: 18, name: 'Y&R PREMIUM HOODIE', series: 'LUXE', price: 98, image: null, placeholderType: 'young-luxe', category: 'hoodies', description: 'Heavyweight French terry. Oversized fit.', brand: 'young' },
    { id: 19, name: 'Y&R TRACK PANTS', series: 'MOVEMENT', price: 75, image: null, placeholderType: 'young', category: 'bottoms', description: 'Tapered leg. Side stripe detail.', brand: 'young' },
    { id: 20, name: 'Y&R STRUCTURED CAP', series: 'SIGNATURE', price: 48, image: null, placeholderType: 'young', category: 'accessories', description: 'Embroidered logo. Adjustable strap.', brand: 'young' },
  ]
};

const brandConfig = {
  athletics: {
    name: 'RELENTLESS ATHLETICS',
    shortName: 'ATHLETICS',
    tagline: 'THE WORK',
    subtitle: 'TRAINING GEAR',
    description: 'Training apparel for athletes who define themselves by what they overcome.',
    longDescription: 'For the strength athlete, the functional competitor, the individual who shows up when no one is watching.',
    font: '"Oswald", sans-serif',
    categories: ['all', 'tops', 'bottoms', 'outerwear'],
    cta: 'SHOP ATHLETICS',
  },
  iron: {
    name: 'RELENTLESS IRON',
    shortName: 'IRON',
    tagline: 'THE FORGE',
    subtitle: 'STRENGTH APPAREL',
    description: 'Built for the barbell. Powerlifting. Strongman. Iron sports.',
    longDescription: 'For those who worship at the altar of iron. Heavy weight. No shortcuts. Just strength.',
    font: '"Oswald", sans-serif',
    categories: ['all', 'tops', 'bottoms', 'outerwear', 'accessories'],
    cta: 'SHOP IRON',
  },
  rlntls: {
    name: 'RLNTLS',
    shortName: 'RLNTLS',
    tagline: 'THE GAME',
    subtitle: 'COMPETITION GEAR',
    description: 'Football performance essentials. No logos, no fluff—just gear that works.',
    longDescription: 'For the player who knows their equipment is an advantage.',
    font: '"Barlow Condensed", sans-serif',
    categories: ['all', 'towels', 'mouthguards', 'accessories'],
    cta: 'SHOP RLNTLS',
  },
  faith: {
    name: 'RELENTLESS FAITH',
    shortName: 'FAITH',
    tagline: 'THE FOUNDATION',
    subtitle: 'FAITH-DRIVEN APPAREL',
    description: 'Christ-centered apparel. Wear your testimony. Gold on black.',
    longDescription: 'For those who lead with faith, stand on scripture, and live with eternal purpose.',
    font: '"Oswald", sans-serif',
    categories: ['all', 'tees', 'hoodies', 'crewnecks'],
    cta: 'SHOP FAITH',
  },
  young: {
    name: 'YOUNG & RELENTLESS',
    shortName: 'Y&R',
    tagline: 'THE FUTURE',
    subtitle: 'LUXURY STREETWEAR',
    description: 'Premium streetwear for the next generation.',
    longDescription: 'For the young and hungry. Those who refuse to wait their turn.',
    font: '"Oswald", sans-serif',
    categories: ['all', 'tees', 'hoodies', 'bottoms', 'accessories'],
    cta: 'SHOP Y&R',
  }
};

// ============================================
// ANIMATED PRODUCT PLACEHOLDER COMPONENT
// ============================================
function AnimatedPlaceholder({ type, size = 'medium' }) {
  const heights = { small: '200px', medium: '320px', large: '100%' };
  
  const renderPlaceholder = () => {
    switch(type) {
      case 'athletics-runner':
        return <AthleticsRunnerPlaceholder />;
      case 'athletics-shield':
        return <AthleticsShieldPlaceholder />;
      case 'athletics-blackout':
        return <AthleticsBlackoutPlaceholder />;
      case 'athletics-bolt':
        return <AthleticsBoltPlaceholder />;
      case 'iron-barbell':
        return <IronBarbellPlaceholder />;
      case 'iron-plates':
        return <IronPlatesPlaceholder />;
      case 'iron-forge':
        return <IronForgePlaceholder />;
      case 'faith-cross':
        return <FaithCrossPlaceholder />;
      case 'faith-wings':
        return <FaithWingsPlaceholder />;
      case 'faith-revival':
        return <FaithRevivalPlaceholder />;
      case 'faith-badge':
        return <FaithBadgePlaceholder />;
      case 'rlntls':
        return <RlntlsPlaceholder />;
      case 'young':
      case 'young-luxe':
        return <YoungPlaceholder luxe={type === 'young-luxe'} />;
      default:
        return <DefaultPlaceholder />;
    }
  };

  return (
    <div style={{
      height: heights[size],
      background: `linear-gradient(180deg, ${colors.bg.tertiary} 0%, ${colors.bg.surface} 100%)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      {renderPlaceholder()}
    </div>
  );
}

// ATHLETICS - Runner with motion lines
function AthleticsRunnerPlaceholder() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes runnerPulse {
          0%, 100% { opacity: 0.9; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.02); }
        }
        @keyframes motionLines {
          0% { transform: translateX(0); opacity: 0; }
          20% { opacity: 0.6; }
          100% { transform: translateX(-60px); opacity: 0; }
        }
        @keyframes boltFlash {
          0%, 100% { opacity: 0.7; }
          50% { opacity: 1; filter: drop-shadow(0 0 8px ${colors.accent}); }
        }
        @keyframes energyRing {
          0% { transform: scale(0.8); opacity: 0.4; }
          50% { transform: scale(1.1); opacity: 0.1; }
          100% { transform: scale(0.8); opacity: 0.4; }
        }
      `}</style>
      
      {/* Energy rings */}
      <div style={{
        position: 'absolute',
        width: '200px',
        height: '200px',
        border: `2px solid ${colors.gold}`,
        borderRadius: '50%',
        opacity: 0.1,
        animation: 'energyRing 3s ease-in-out infinite',
      }} />
      <div style={{
        position: 'absolute',
        width: '160px',
        height: '160px',
        border: `1px solid ${colors.gold}`,
        borderRadius: '50%',
        opacity: 0.15,
        animation: 'energyRing 3s ease-in-out infinite 0.5s',
      }} />
      
      {/* Motion lines */}
      {[...Array(5)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: '30%',
          top: `${35 + i * 8}%`,
          width: '40px',
          height: '2px',
          background: `linear-gradient(90deg, ${colors.gold} 0%, transparent 100%)`,
          animation: `motionLines 1.5s ease-out infinite ${i * 0.15}s`,
        }} />
      ))}
      
      {/* Runner SVG */}
      <svg viewBox="0 0 80 80" style={{ 
        width: '100px', 
        height: '100px', 
        animation: 'runnerPulse 2s ease-in-out infinite',
        filter: `drop-shadow(0 0 20px ${colors.gold}40)`,
      }}>
        <circle cx="52" cy="14" r="8" fill={colors.gold} />
        <path 
          d="M30 24 L42 36 L36 52 L28 72 M42 36 L58 44 L72 38 M42 36 L50 58 L60 72" 
          stroke={colors.gold}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      
      {/* Lightning bolt */}
      <svg viewBox="0 0 24 24" style={{
        position: 'absolute',
        right: '28%',
        bottom: '30%',
        width: '32px',
        height: '32px',
        animation: 'boltFlash 1.5s ease-in-out infinite',
      }}>
        <path 
          d="M13 2L4 14h7l-2 8 11-12h-7l2-8z" 
          fill={colors.accent}
        />
      </svg>
    </div>
  );
}

// ATHLETICS - Shield variant
function AthleticsShieldPlaceholder() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes shieldGlow {
          0%, 100% { filter: drop-shadow(0 0 15px ${colors.gold}30); }
          50% { filter: drop-shadow(0 0 30px ${colors.gold}50); }
        }
        @keyframes shieldPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.03); }
        }
      `}</style>
      
      <svg viewBox="0 0 100 120" style={{ 
        width: '120px', 
        height: '140px',
        animation: 'shieldGlow 2.5s ease-in-out infinite, shieldPulse 3s ease-in-out infinite',
      }}>
        {/* Shield outline */}
        <path 
          d="M50 5 L90 20 L90 60 Q90 95 50 115 Q10 95 10 60 L10 20 Z" 
          fill="none"
          stroke={colors.gold}
          strokeWidth="3"
        />
        {/* Inner shield */}
        <path 
          d="M50 15 L80 27 L80 58 Q80 85 50 102 Q20 85 20 58 L20 27 Z" 
          fill={`${colors.gold}15`}
        />
        {/* Runner inside shield */}
        <circle cx="55" cy="35" r="6" fill={colors.gold} />
        <path 
          d="M38 42 L48 52 L44 64 L38 78 M48 52 L60 58 L70 54 M48 52 L54 68 L62 78" 
          stroke={colors.gold}
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />
        {/* Bolt */}
        <path d="M68 70 L64 76 L67 76 L63 82" stroke={colors.accent} strokeWidth="2.5" strokeLinecap="round" fill="none" />
      </svg>
    </div>
  );
}

// ATHLETICS - Blackout (subtle tonal)
function AthleticsBlackoutPlaceholder() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes blackoutReveal {
          0%, 100% { opacity: 0.15; }
          50% { opacity: 0.25; }
        }
        @keyframes subtlePulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.01); }
        }
      `}</style>
      
      <div style={{
        fontFamily: '"Barlow Condensed", sans-serif',
        fontSize: '48px',
        fontWeight: '700',
        letterSpacing: '8px',
        color: colors.text.muted,
        opacity: 0.2,
        animation: 'blackoutReveal 4s ease-in-out infinite, subtlePulse 3s ease-in-out infinite',
        textShadow: `0 0 40px ${colors.bg.primary}`,
      }}>
        RLNTLS
      </div>
      
      {/* Subtle runner outline */}
      <svg viewBox="0 0 80 80" style={{ 
        position: 'absolute',
        width: '60px', 
        height: '60px',
        opacity: 0.1,
        top: '20%',
        left: '20%',
      }}>
        <circle cx="52" cy="14" r="8" fill={colors.text.muted} />
        <path 
          d="M30 24 L42 36 L36 52 L28 72 M42 36 L58 44 L72 38 M42 36 L50 58 L60 72" 
          stroke={colors.text.muted}
          strokeWidth="5"
          strokeLinecap="round"
          fill="none"
        />
      </svg>
    </div>
  );
}

// ATHLETICS - Bolt variant
function AthleticsBoltPlaceholder() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes boltStrike {
          0%, 90%, 100% { opacity: 0.8; transform: scale(1); }
          95% { opacity: 1; transform: scale(1.1); filter: drop-shadow(0 0 20px ${colors.gold}); }
        }
        @keyframes electricArc {
          0% { stroke-dashoffset: 100; opacity: 0; }
          50% { opacity: 0.6; }
          100% { stroke-dashoffset: 0; opacity: 0; }
        }
      `}</style>
      
      {/* Electric arcs */}
      <svg style={{ position: 'absolute', width: '100%', height: '100%', overflow: 'visible' }}>
        {[...Array(3)].map((_, i) => (
          <path
            key={i}
            d={`M${30 + i * 20},${40 + i * 10} Q${50 + i * 10},${30} ${70 - i * 5},${50 + i * 15}`}
            stroke={colors.gold}
            strokeWidth="1"
            fill="none"
            strokeDasharray="100"
            style={{ animation: `electricArc 2s ease-out infinite ${i * 0.4}s` }}
          />
        ))}
      </svg>
      
      {/* Main bolt */}
      <svg viewBox="0 0 50 70" style={{
        width: '80px',
        height: '110px',
        animation: 'boltStrike 3s ease-in-out infinite',
      }}>
        <path 
          d="M30 0 L10 30 L22 30 L8 70 L45 25 L28 25 L42 0 Z" 
          fill={colors.gold}
        />
      </svg>
      
      {/* Secondary accent bolt */}
      <svg viewBox="0 0 24 24" style={{
        position: 'absolute',
        right: '25%',
        top: '25%',
        width: '24px',
        height: '24px',
        opacity: 0.6,
      }}>
        <path d="M13 2L4 14h7l-2 8 11-12h-7l2-8z" fill={colors.accent} />
      </svg>
    </div>
  );
}

// IRON - Barbell with weight animation
function IronBarbellPlaceholder() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes barbellLift {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        @keyframes ironGlow {
          0%, 100% { filter: drop-shadow(0 0 10px ${colors.gold}20); }
          50% { filter: drop-shadow(0 0 25px ${colors.gold}40); }
        }
        @keyframes plateShine {
          0% { opacity: 0.3; }
          50% { opacity: 0.6; }
          100% { opacity: 0.3; }
        }
      `}</style>
      
      {/* Background texture lines */}
      {[...Array(5)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          width: '100%',
          height: '1px',
          background: `linear-gradient(90deg, transparent, ${colors.gold}10, transparent)`,
          top: `${20 + i * 15}%`,
          animation: `plateShine 3s ease-in-out infinite ${i * 0.2}s`,
        }} />
      ))}
      
      {/* Barbell SVG */}
      <svg viewBox="0 0 200 60" style={{
        width: '180px',
        height: '55px',
        animation: 'barbellLift 2s ease-in-out infinite, ironGlow 3s ease-in-out infinite',
      }}>
        {/* Bar */}
        <rect x="20" y="27" width="160" height="6" fill={colors.text.muted} rx="3" />
        
        {/* Left plates */}
        <rect x="8" y="12" width="12" height="36" fill={colors.gold} rx="2" />
        <rect x="22" y="16" width="8" height="28" fill={colors.goldDark} rx="1" />
        <rect x="32" y="20" width="6" height="20" fill={colors.gold} opacity="0.8" rx="1" />
        
        {/* Right plates */}
        <rect x="180" y="12" width="12" height="36" fill={colors.gold} rx="2" />
        <rect x="170" y="16" width="8" height="28" fill={colors.goldDark} rx="1" />
        <rect x="162" y="20" width="6" height="20" fill={colors.gold} opacity="0.8" rx="1" />
        
        {/* Collars */}
        <rect x="40" y="24" width="8" height="12" fill={colors.text.secondary} rx="1" />
        <rect x="152" y="24" width="8" height="12" fill={colors.text.secondary} rx="1" />
      </svg>
      
      {/* Text below */}
      <div style={{
        position: 'absolute',
        bottom: '20%',
        fontFamily: '"Oswald", sans-serif',
        fontSize: '11px',
        letterSpacing: '4px',
        color: colors.gold,
        opacity: 0.7,
      }}>
        IRON SHARPENS IRON
      </div>
    </div>
  );
}

// IRON - Stacked plates
function IronPlatesPlaceholder() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes plateStack {
          0%, 100% { transform: translateY(0) scale(1); }
          50% { transform: translateY(-3px) scale(1.02); }
        }
        @keyframes plateGlow {
          0%, 100% { box-shadow: 0 0 20px ${colors.gold}20; }
          50% { box-shadow: 0 0 40px ${colors.gold}40; }
        }
        @keyframes weightNumber {
          0%, 100% { opacity: 0.5; }
          50% { opacity: 0.8; }
        }
      `}</style>
      
      {/* Stacked plates */}
      <div style={{ position: 'relative', animation: 'plateStack 3s ease-in-out infinite' }}>
        {[45, 35, 25].map((weight, i) => (
          <div key={i} style={{
            width: `${90 - i * 15}px`,
            height: `${90 - i * 15}px`,
            borderRadius: '50%',
            border: `4px solid ${colors.gold}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            backgroundColor: i === 0 ? `${colors.gold}15` : 'transparent',
            animation: `plateGlow 3s ease-in-out infinite ${i * 0.3}s`,
          }}>
            {i === 0 && (
              <span style={{
                fontFamily: '"Oswald", sans-serif',
                fontSize: '24px',
                fontWeight: '700',
                color: colors.gold,
                animation: 'weightNumber 3s ease-in-out infinite',
              }}>
                {weight}
              </span>
            )}
          </div>
        ))}
        
        {/* Center hole */}
        <div style={{
          width: '20px',
          height: '20px',
          borderRadius: '50%',
          backgroundColor: colors.bg.tertiary,
          border: `2px solid ${colors.text.muted}`,
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
        }} />
      </div>
      
      <div style={{
        position: 'absolute',
        bottom: '18%',
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9px',
        letterSpacing: '2px',
        color: colors.text.muted,
      }}>
        HEAVY WEIGHT
      </div>
    </div>
  );
}

// IRON - Forge/Anvil
function IronForgePlaceholder() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes hammerStrike {
          0%, 70%, 100% { transform: rotate(-20deg) translateY(0); }
          80% { transform: rotate(0deg) translateY(10px); }
        }
        @keyframes sparkFly {
          0% { transform: translate(0, 0) scale(1); opacity: 1; }
          100% { transform: translate(var(--tx), var(--ty)) scale(0); opacity: 0; }
        }
        @keyframes anvilGlow {
          0%, 100% { filter: drop-shadow(0 0 10px ${colors.gold}20); }
          80% { filter: drop-shadow(0 0 30px ${colors.gold}50); }
        }
        @keyframes forgeHeat {
          0%, 100% { opacity: 0.3; }
          80% { opacity: 0.8; }
        }
      `}</style>
      
      {/* Sparks */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: '4px',
            height: '4px',
            backgroundColor: colors.gold,
            borderRadius: '50%',
            top: '45%',
            left: '50%',
            '--tx': `${(Math.random() - 0.5) * 80}px`,
            '--ty': `${-Math.random() * 60 - 20}px`,
            animation: `sparkFly 1s ease-out infinite ${0.8 + i * 0.1}s`,
          }}
        />
      ))}
      
      {/* Heat glow */}
      <div style={{
        position: 'absolute',
        width: '60px',
        height: '30px',
        background: `radial-gradient(ellipse, ${colors.gold}40 0%, transparent 70%)`,
        top: '42%',
        animation: 'forgeHeat 1s ease-in-out infinite',
      }} />
      
      {/* Anvil */}
      <svg viewBox="0 0 100 70" style={{
        width: '100px',
        height: '70px',
        animation: 'anvilGlow 1s ease-in-out infinite',
      }}>
        {/* Anvil body */}
        <path 
          d="M20 35 L15 65 L85 65 L80 35 L70 35 L70 25 L75 25 L75 20 L25 20 L25 25 L30 25 L30 35 Z" 
          fill={colors.text.muted}
        />
        {/* Anvil horn */}
        <path d="M75 22 L95 28 L95 32 L75 26 Z" fill={colors.text.muted} />
        {/* Hot metal on top */}
        <rect x="35" y="15" width="30" height="5" fill={colors.gold} rx="1" style={{ animation: 'forgeHeat 1s ease-in-out infinite' }} />
      </svg>
      
      {/* Hammer */}
      <svg viewBox="0 0 60 80" style={{
        position: 'absolute',
        width: '50px',
        height: '65px',
        top: '15%',
        left: '55%',
        transformOrigin: 'bottom left',
        animation: 'hammerStrike 1s ease-in-out infinite',
      }}>
        {/* Handle */}
        <rect x="25" y="25" width="6" height="55" fill={colors.goldDark} rx="2" />
        {/* Head */}
        <rect x="10" y="10" width="36" height="20" fill={colors.gold} rx="3" />
      </svg>
      
      <div style={{
        position: 'absolute',
        bottom: '12%',
        fontFamily: '"Oswald", sans-serif',
        fontSize: '11px',
        letterSpacing: '4px',
        color: colors.gold,
        opacity: 0.7,
      }}>
        FORGED IN IRON
      </div>
    </div>
  );
}

// FAITH - Cross with divine light
function FaithCrossPlaceholder() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes divineGlow {
          0%, 100% { filter: drop-shadow(0 0 20px ${colors.gold}40); }
          50% { filter: drop-shadow(0 0 40px ${colors.gold}60); }
        }
        @keyframes raysRotate {
          0% { transform: rotate(0deg); opacity: 0.1; }
          50% { opacity: 0.2; }
          100% { transform: rotate(360deg); opacity: 0.1; }
        }
        @keyframes crossFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
      `}</style>
      
      {/* Divine rays */}
      <div style={{
        position: 'absolute',
        width: '200px',
        height: '200px',
        background: `conic-gradient(from 0deg, transparent, ${colors.gold}10, transparent, ${colors.gold}10, transparent, ${colors.gold}10, transparent, ${colors.gold}10, transparent)`,
        animation: 'raysRotate 20s linear infinite',
      }} />
      
      {/* Cross */}
      <svg viewBox="0 0 60 80" style={{
        width: '70px',
        height: '95px',
        animation: 'divineGlow 3s ease-in-out infinite, crossFloat 4s ease-in-out infinite',
      }}>
        <rect x="24" y="0" width="12" height="80" fill={colors.gold} rx="2" />
        <rect x="8" y="18" width="44" height="12" fill={colors.gold} rx="2" />
      </svg>
      
      {/* Text below */}
      <div style={{
        position: 'absolute',
        bottom: '18%',
        fontFamily: '"Oswald", sans-serif',
        fontSize: '12px',
        letterSpacing: '4px',
        color: colors.gold,
        opacity: 0.7,
      }}>
        FAITH OVER FEAR
      </div>
    </div>
  );
}

// FAITH - Winged cross
function FaithWingsPlaceholder() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes wingFlap {
          0%, 100% { transform: scaleX(1); }
          50% { transform: scaleX(1.05); }
        }
        @keyframes holyGlow {
          0%, 100% { filter: drop-shadow(0 0 15px ${colors.gold}30); }
          50% { filter: drop-shadow(0 0 30px ${colors.gold}50); }
        }
      `}</style>
      
      <svg viewBox="0 0 140 80" style={{
        width: '180px',
        height: '100px',
        animation: 'holyGlow 2.5s ease-in-out infinite',
      }}>
        {/* Left wing */}
        <g style={{ animation: 'wingFlap 2s ease-in-out infinite', transformOrigin: '70px 40px' }}>
          <path 
            d="M65 40 Q40 35 20 45 Q30 40 25 30 Q35 38 40 25 Q45 35 50 22 Q52 35 60 30 Q58 38 65 40" 
            fill={colors.gold}
            opacity="0.9"
          />
        </g>
        {/* Right wing */}
        <g style={{ animation: 'wingFlap 2s ease-in-out infinite', transformOrigin: '70px 40px' }}>
          <path 
            d="M75 40 Q100 35 120 45 Q110 40 115 30 Q105 38 100 25 Q95 35 90 22 Q88 35 80 30 Q82 38 75 40" 
            fill={colors.gold}
            opacity="0.9"
          />
        </g>
        {/* Cross center */}
        <rect x="66" y="15" width="8" height="50" fill={colors.gold} rx="1" />
        <rect x="55" y="25" width="30" height="8" fill={colors.gold} rx="1" />
      </svg>
      
      <div style={{
        position: 'absolute',
        bottom: '15%',
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '10px',
        letterSpacing: '3px',
        color: colors.gold,
        opacity: 0.6,
      }}>
        EST. 2024
      </div>
    </div>
  );
}

// FAITH - Revival script
function FaithRevivalPlaceholder() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes scriptReveal {
          0%, 100% { opacity: 0.7; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.02); }
        }
        @keyframes underlineGrow {
          0%, 100% { transform: scaleX(0.8); opacity: 0.5; }
          50% { transform: scaleX(1); opacity: 0.8; }
        }
      `}</style>
      
      <div style={{
        fontFamily: 'Georgia, serif',
        fontSize: '42px',
        fontStyle: 'italic',
        color: colors.gold,
        animation: 'scriptReveal 3s ease-in-out infinite',
        textShadow: `0 0 30px ${colors.gold}30`,
      }}>
        Revival
      </div>
      
      {/* Decorative underline */}
      <div style={{
        position: 'absolute',
        bottom: '38%',
        width: '120px',
        height: '2px',
        background: `linear-gradient(90deg, transparent, ${colors.gold}, transparent)`,
        animation: 'underlineGrow 3s ease-in-out infinite',
      }} />
    </div>
  );
}

// FAITH - Badge/circular
function FaithBadgePlaceholder() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes badgeRotate {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @keyframes badgePulse {
          0%, 100% { transform: scale(1); opacity: 0.9; }
          50% { transform: scale(1.02); opacity: 1; }
        }
      `}</style>
      
      <svg viewBox="0 0 120 120" style={{
        width: '140px',
        height: '140px',
        animation: 'badgePulse 3s ease-in-out infinite',
      }}>
        {/* Outer ring */}
        <circle cx="60" cy="60" r="55" fill="none" stroke={colors.gold} strokeWidth="2" />
        <circle cx="60" cy="60" r="48" fill="none" stroke={colors.gold} strokeWidth="1" opacity="0.5" />
        
        {/* Text path */}
        <defs>
          <path id="textCircle" d="M60,60 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
        </defs>
        <text fill={colors.gold} fontSize="8" fontFamily="Oswald" letterSpacing="3">
          <textPath href="#textCircle">RELENTLESS FAITH • EST 2024 •</textPath>
        </text>
        
        {/* Center cross */}
        <rect x="56" y="35" width="8" height="50" fill={colors.gold} rx="1" />
        <rect x="42" y="48" width="36" height="8" fill={colors.gold} rx="1" />
      </svg>
    </div>
  );
}

// RLNTLS - Clean, minimal
function RlntlsPlaceholder() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes rlntlsFade {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.6; }
        }
        @keyframes lineSlide {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
      `}</style>
      
      {/* Sliding line accent */}
      <div style={{
        position: 'absolute',
        top: '30%',
        width: '100%',
        height: '1px',
        overflow: 'hidden',
      }}>
        <div style={{
          width: '50%',
          height: '100%',
          background: `linear-gradient(90deg, transparent, ${colors.text.muted}, transparent)`,
          animation: 'lineSlide 3s ease-in-out infinite',
        }} />
      </div>
      
      <div style={{
        fontFamily: '"Barlow Condensed", sans-serif',
        fontSize: '36px',
        fontWeight: '700',
        letterSpacing: '6px',
        color: colors.text.secondary,
        animation: 'rlntlsFade 3s ease-in-out infinite',
      }}>
        RLNTLS
      </div>
      
      <div style={{
        position: 'absolute',
        bottom: '30%',
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9px',
        letterSpacing: '2px',
        color: colors.text.muted,
        opacity: 0.5,
      }}>
        GAME READY
      </div>
    </div>
  );
}

// Y&R - Premium/luxe feel
function YoungPlaceholder({ luxe }) {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <style>{`
        @keyframes luxeShimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        @keyframes yrFloat {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-3px); }
        }
      `}</style>
      
      <div style={{
        fontFamily: '"Oswald", sans-serif',
        fontSize: '48px',
        fontWeight: '700',
        letterSpacing: '4px',
        background: luxe 
          ? `linear-gradient(90deg, ${colors.gold}, ${colors.goldLight}, ${colors.gold}, ${colors.goldLight}, ${colors.gold})`
          : colors.gold,
        backgroundSize: '200% auto',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        animation: luxe ? 'luxeShimmer 3s linear infinite, yrFloat 3s ease-in-out infinite' : 'yrFloat 3s ease-in-out infinite',
      }}>
        Y&R
      </div>
      
      <div style={{
        position: 'absolute',
        bottom: '25%',
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9px',
        letterSpacing: '3px',
        color: colors.text.muted,
      }}>
        {luxe ? 'LUXE COLLECTION' : 'YOUNG & RELENTLESS'}
      </div>
    </div>
  );
}

// Default placeholder
function DefaultPlaceholder() {
  return (
    <div style={{
      fontFamily: '"Oswald", sans-serif',
      fontSize: '14px',
      letterSpacing: '3px',
      color: colors.text.muted,
    }}>
      RELENTLESS SOCIETY
    </div>
  );
}

// ============================================
// MAIN APP
// ============================================
export default function RelentlessSocietyApp() {
  const [currentPage, setCurrentPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCollection, setActiveCollection] = useState('all');
  const [activeBrand, setActiveBrand] = useState('athletics');

  const addToCart = (product) => setCart([...cart, product]);

  const navigateTo = (page, product = null, brand = null) => {
    setCurrentPage(page);
    setSelectedProduct(product);
    if (brand) setActiveBrand(brand);
    setActiveCollection('all');
    window.scrollTo(0, 0);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: colors.bg.primary, color: colors.text.primary, fontFamily: '"Inter", -apple-system, sans-serif' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Barlow+Condensed:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&display=swap');
        
        * { margin: 0; padding: 0; box-sizing: border-box; }
        ::selection { background: ${colors.gold}; color: ${colors.bg.primary}; }
        
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <Navigation cart={cart} navigateTo={navigateTo} currentPage={currentPage} activeBrand={activeBrand} />

      {currentPage === 'home' && <HomePage navigateTo={navigateTo} />}
      {currentPage === 'collection' && (
        <CollectionPage 
          brand={activeBrand}
          products={products[activeBrand]}
          config={brandConfig[activeBrand]}
          navigateTo={navigateTo}
          activeCollection={activeCollection}
          setActiveCollection={setActiveCollection}
        />
      )}
      {currentPage === 'product' && selectedProduct && (
        <ProductPage product={selectedProduct} config={brandConfig[selectedProduct.brand]} addToCart={addToCart} navigateTo={navigateTo} />
      )}
      {currentPage === 'story' && <StoryPage navigateTo={navigateTo} />}

      <Footer navigateTo={navigateTo} />
    </div>
  );
}

// ============================================
// NAVIGATION
// ============================================
function Navigation({ cart, navigateTo, currentPage, activeBrand }) {
  const [activeDropdown, setActiveDropdown] = useState(null);

  return (
    <nav style={{
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      zIndex: 1000,
      backgroundColor: 'rgba(10, 10, 10, 0.98)',
      backdropFilter: 'blur(12px)',
      borderBottom: `1px solid ${colors.border.subtle}`,
    }}>
      <div style={{
        backgroundColor: colors.gold,
        padding: '10px 20px',
        textAlign: 'center',
        fontFamily: '"JetBrains Mono", monospace',
        fontSize: '11px',
        fontWeight: '500',
        letterSpacing: '1px',
        textTransform: 'uppercase',
        color: colors.bg.primary,
      }}>
        Free Shipping on Orders $75+ — Welcome to the Society
      </div>

      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '20px 48px',
        maxWidth: '1600px',
        margin: '0 auto',
      }}>
        <div onClick={() => navigateTo('home')} style={{ cursor: 'pointer' }}>
          <div style={{ fontFamily: '"Oswald", sans-serif', fontSize: '24px', fontWeight: '700', letterSpacing: '4px', lineHeight: 1, color: colors.text.primary }}>
            RELENTLESS
          </div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', letterSpacing: '3px', color: colors.gold, marginTop: '4px' }}>
            SOCIETY™
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          {Object.entries(brandConfig).map(([key, config]) => (
            <div 
              key={key}
              style={{ position: 'relative' }}
              onMouseEnter={() => setActiveDropdown(key)}
              onMouseLeave={() => setActiveDropdown(null)}
            >
              <div 
                onClick={() => navigateTo('collection', null, key)}
                style={{
                  fontFamily: '"Barlow Condensed", sans-serif',
                  fontSize: '13px',
                  fontWeight: '600',
                  letterSpacing: '1px',
                  cursor: 'pointer',
                  color: (currentPage === 'collection' && activeBrand === key) ? colors.text.primary : colors.text.secondary,
                  paddingBottom: '6px',
                  borderBottom: (currentPage === 'collection' && activeBrand === key) ? `2px solid ${colors.gold}` : '2px solid transparent',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                {config.shortName}
                <ChevronDown size={14} style={{ opacity: 0.5 }} />
              </div>
              
              {activeDropdown === key && (
                <div style={{
                  position: 'absolute',
                  top: '100%',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: colors.bg.elevated,
                  border: `1px solid ${colors.border.default}`,
                  borderTop: `2px solid ${colors.gold}`,
                  padding: '8px 0',
                  minWidth: '180px',
                  marginTop: '14px',
                }}>
                  {config.categories.map((cat, i) => (
                    <div
                      key={i}
                      onClick={() => navigateTo('collection', null, key)}
                      style={{
                        padding: '12px 20px',
                        fontFamily: '"Inter", sans-serif',
                        fontSize: '13px',
                        cursor: 'pointer',
                        color: colors.text.secondary,
                        textTransform: 'capitalize',
                      }}
                      onMouseEnter={(e) => { e.target.style.backgroundColor = colors.bg.surface; e.target.style.color = colors.text.primary; }}
                      onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = colors.text.secondary; }}
                    >
                      {cat === 'all' ? `All ${config.shortName}` : cat}
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div 
            onClick={() => navigateTo('story')}
            style={{
              fontFamily: '"Barlow Condensed", sans-serif',
              fontSize: '13px',
              fontWeight: '600',
              letterSpacing: '1px',
              cursor: 'pointer',
              color: currentPage === 'story' ? colors.text.primary : colors.text.secondary,
              paddingBottom: '6px',
              borderBottom: currentPage === 'story' ? `2px solid ${colors.gold}` : '2px solid transparent',
            }}
          >
            THE SOCIETY
          </div>
        </div>

        <div style={{ position: 'relative', cursor: 'pointer' }}>
          <ShoppingBag size={22} color={colors.text.secondary} />
          {cart.length > 0 && (
            <div style={{
              position: 'absolute',
              top: -6,
              right: -6,
              backgroundColor: colors.gold,
              color: colors.bg.primary,
              fontSize: '10px',
              fontWeight: '700',
              width: '18px',
              height: '18px',
              borderRadius: '50%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              {cart.length}
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

// ============================================
// HOMEPAGE
// ============================================
function HomePage({ navigateTo }) {
  return (
    <div style={{ paddingTop: '105px' }}>
      <section style={{
        minHeight: 'calc(100vh - 105px)',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: colors.bg.primary,
      }}>
        <div style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '80px 24px',
        }}>
          <div style={{ animation: 'fadeInUp 0.6s ease' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', letterSpacing: '4px', color: colors.gold, marginBottom: '24px', fontWeight: '500' }}>
              WELCOME TO
            </div>
            <h1 style={{ fontFamily: '"Oswald", sans-serif', fontSize: 'clamp(56px, 12vw, 140px)', fontWeight: '700', letterSpacing: '6px', lineHeight: 0.85, color: colors.text.primary }}>
              THE RELENTLESS
            </h1>
            <h1 style={{ fontFamily: '"Oswald", sans-serif', fontSize: 'clamp(56px, 12vw, 140px)', fontWeight: '700', letterSpacing: '6px', lineHeight: 0.85, WebkitTextStroke: `1.5px ${colors.gold}`, WebkitTextFillColor: 'transparent', marginTop: '8px' }}>
              SOCIETY
            </h1>
          </div>

          <div style={{ animation: 'fadeInUp 0.6s ease 0.15s both', marginTop: '48px' }}>
            <p style={{ fontFamily: '"Oswald", sans-serif', fontSize: 'clamp(14px, 2vw, 18px)', fontWeight: '500', letterSpacing: '6px', color: colors.text.secondary }}>
              FOUR PILLARS. ONE STANDARD.
            </p>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', borderTop: `1px solid ${colors.border.subtle}` }}>
          {Object.entries(brandConfig).map(([key, config], index) => (
            <PillarCard key={key} config={config} onClick={() => navigateTo('collection', null, key)} index={index} isLast={index === 3} />
          ))}
        </div>
      </section>

      <section style={{ padding: '80px 48px', backgroundColor: colors.bg.secondary, borderTop: `1px solid ${colors.border.subtle}` }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ marginBottom: '48px' }}>
            <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', letterSpacing: '3px', color: colors.gold, marginBottom: '12px', fontWeight: '500' }}>
              SOCIETY PICKS
            </div>
            <h2 style={{ fontFamily: '"Oswald", sans-serif', fontSize: '32px', fontWeight: '600', letterSpacing: '1px', color: colors.text.primary }}>
              NEW ARRIVALS
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '2px', backgroundColor: colors.border.subtle }}>
            {[products.athletics[0], products.rlntls[0], products.faith[0], products.young[0]].map((product) => (
              <ProductCard key={product.id} product={product} config={brandConfig[product.brand]} onClick={() => navigateTo('product', product)} />
            ))}
          </div>
        </div>
      </section>

      <section style={{ padding: '100px 48px', textAlign: 'center', backgroundColor: colors.bg.primary, borderTop: `1px solid ${colors.border.subtle}` }}>
        <div style={{ maxWidth: '680px', margin: '0 auto' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', letterSpacing: '3px', color: colors.gold, marginBottom: '24px', fontWeight: '500' }}>
            THE STANDARD
          </div>
          <h2 style={{ fontFamily: '"Oswald", sans-serif', fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: '600', letterSpacing: '2px', marginBottom: '32px', lineHeight: 1, color: colors.text.primary }}>
            EARNED, NOT GIVEN.
          </h2>
          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '16px', color: colors.text.secondary, lineHeight: 1.8 }}>
            The Relentless Society is a collective of individuals who understand that greatness is built in the hours nobody sees.
          </p>
        </div>
      </section>

      <section style={{ padding: '80px 48px', backgroundColor: colors.bg.secondary, textAlign: 'center', borderTop: `1px solid ${colors.border.subtle}` }}>
        <div style={{ maxWidth: '440px', margin: '0 auto' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', letterSpacing: '3px', color: colors.gold, marginBottom: '16px', fontWeight: '500' }}>
            MEMBERSHIP
          </div>
          <h3 style={{ fontFamily: '"Oswald", sans-serif', fontSize: '28px', fontWeight: '600', letterSpacing: '2px', marginBottom: '12px', color: colors.text.primary }}>
            JOIN THE SOCIETY
          </h3>
          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '14px', color: colors.text.tertiary, marginBottom: '28px' }}>
            Early access. Exclusive drops. No spam.
          </p>
          <div style={{ display: 'flex' }}>
            <input type="email" placeholder="Email address" style={{ flex: 1, padding: '16px 20px', fontFamily: '"Inter", sans-serif', fontSize: '14px', border: `1px solid ${colors.border.default}`, borderRight: 'none', backgroundColor: colors.bg.primary, color: colors.text.primary, outline: 'none' }} />
            <button style={{ padding: '16px 24px', fontFamily: '"Barlow Condensed", sans-serif', fontSize: '13px', fontWeight: '600', letterSpacing: '1px', backgroundColor: colors.gold, border: `1px solid ${colors.gold}`, color: colors.bg.primary, cursor: 'pointer' }}>
              JOIN
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function PillarCard({ config, onClick, index, isLast }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: colors.bg.primary,
        padding: '48px 32px',
        cursor: 'pointer',
        position: 'relative',
        borderRight: isLast ? 'none' : `1px solid ${colors.border.subtle}`,
        transition: 'background-color 0.2s ease',
        ...(hovered && { backgroundColor: colors.bg.secondary }),
      }}
    >
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '2px', backgroundColor: colors.gold, transform: hovered ? 'scaleX(1)' : 'scaleX(0)', transition: 'transform 0.3s ease' }} />
      <div style={{ fontFamily: config.font, fontSize: config.shortName === 'RLNTLS' ? '22px' : '18px', fontWeight: '700', letterSpacing: config.shortName === 'RLNTLS' ? '3px' : '1px', marginBottom: '6px', color: colors.text.primary }}>{config.name}</div>
      <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', letterSpacing: '2px', color: colors.text.muted, marginBottom: '16px' }}>{config.subtitle}</div>
      <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '13px', color: colors.text.tertiary, marginBottom: '24px', lineHeight: 1.5, maxWidth: '220px' }}>{config.description}</p>
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', fontFamily: '"Barlow Condensed", sans-serif', fontSize: '13px', fontWeight: '600', letterSpacing: '1px', color: colors.gold }}>
        {config.cta}
        <ChevronRight size={16} style={{ transform: hovered ? 'translateX(4px)' : 'translateX(0)', transition: 'transform 0.2s ease' }} />
      </div>
    </div>
  );
}

// ============================================
// PRODUCT CARD
// ============================================
function ProductCard({ product, config, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        backgroundColor: colors.bg.primary,
        cursor: 'pointer',
        transition: 'background-color 0.2s ease',
        ...(hovered && { backgroundColor: colors.bg.secondary }),
      }}
    >
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        {product.image ? (
          <img src={product.image} alt={product.name} style={{ width: '100%', height: '320px', objectFit: 'cover' }} />
        ) : (
          <AnimatedPlaceholder type={product.placeholderType} size="medium" />
        )}
        
        <div style={{ position: 'absolute', top: '16px', left: '16px', fontFamily: '"JetBrains Mono", monospace', fontSize: '9px', letterSpacing: '1px', color: colors.text.muted, fontWeight: '500' }}>
          {config.shortName}
        </div>
        
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '14px', backgroundColor: colors.gold, transform: hovered ? 'translateY(0)' : 'translateY(100%)', transition: 'transform 0.25s ease' }}>
          <div style={{ fontFamily: '"Barlow Condensed", sans-serif', fontSize: '12px', fontWeight: '600', letterSpacing: '1px', textAlign: 'center', color: colors.bg.primary }}>
            QUICK VIEW
          </div>
        </div>
      </div>

      <div style={{ padding: '20px' }}>
        <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', letterSpacing: '1px', color: colors.gold, marginBottom: '8px', fontWeight: '500' }}>{product.series}</div>
        <h3 style={{ fontFamily: '"Barlow Condensed", sans-serif', fontSize: '14px', fontWeight: '600', letterSpacing: '0.5px', marginBottom: '12px', lineHeight: 1.3, color: colors.text.primary }}>{product.name}</h3>
        <div style={{ fontFamily: '"Oswald", sans-serif', fontSize: '18px', fontWeight: '500', color: colors.text.primary }}>${product.price}</div>
      </div>
    </div>
  );
}

// ============================================
// COLLECTION PAGE
// ============================================
function CollectionPage({ brand, products, config, navigateTo, activeCollection, setActiveCollection }) {
  const filteredProducts = activeCollection === 'all' ? products : products.filter(p => p.category === activeCollection);

  return (
    <div style={{ paddingTop: '105px' }}>
      <section style={{ padding: '80px 48px', backgroundColor: colors.bg.primary, borderBottom: `1px solid ${colors.border.subtle}` }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', letterSpacing: '2px', color: colors.gold, marginBottom: '16px', fontWeight: '500' }}>{config.subtitle}</div>
          <h1 style={{ fontFamily: config.font, fontSize: 'clamp(48px, 8vw, 72px)', fontWeight: '700', letterSpacing: brand === 'rlntls' ? '6px' : '2px', marginBottom: '16px', color: colors.text.primary }}>{config.name}</h1>
          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '15px', color: colors.text.tertiary, maxWidth: '480px' }}>{config.description}</p>
        </div>
      </section>

      <section style={{ padding: '20px 48px', backgroundColor: colors.bg.secondary, borderBottom: `1px solid ${colors.border.subtle}`, position: 'sticky', top: '105px', zIndex: 100 }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', gap: '32px' }}>
          {config.categories.map(cat => (
            <button key={cat} onClick={() => setActiveCollection(cat)} style={{ fontFamily: '"Barlow Condensed", sans-serif', fontSize: '13px', fontWeight: '600', letterSpacing: '1px', textTransform: 'uppercase', background: 'none', border: 'none', color: activeCollection === cat ? colors.text.primary : colors.text.muted, cursor: 'pointer', paddingBottom: '4px', borderBottom: activeCollection === cat ? `2px solid ${colors.gold}` : '2px solid transparent' }}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      <section style={{ padding: '48px', backgroundColor: colors.bg.primary }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2px', backgroundColor: colors.border.subtle }}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} config={config} onClick={() => navigateTo('product', product)} />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================
// PRODUCT PAGE
// ============================================
function ProductPage({ product, config, addToCart, navigateTo }) {
  const [selectedSize, setSelectedSize] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const sizes = ['mouthguards', 'accessories', 'towels'].includes(product.category) ? ['ONE SIZE'] : ['S', 'M', 'L', 'XL', 'XXL'];

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addToCart({ ...product, size: selectedSize, quantity });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div style={{ paddingTop: '105px' }}>
      <div style={{ padding: '20px 48px', backgroundColor: colors.bg.primary, borderBottom: `1px solid ${colors.border.subtle}` }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', letterSpacing: '1px', color: colors.text.muted, display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ cursor: 'pointer' }} onClick={() => navigateTo('home')}>Home</span>
            <ChevronRight size={12} />
            <span style={{ cursor: 'pointer' }} onClick={() => navigateTo('collection', null, product.brand)}>{config.shortName}</span>
            <ChevronRight size={12} />
            <span style={{ color: colors.text.secondary }}>{product.series}</span>
          </div>
        </div>
      </div>

      <section style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', minHeight: 'calc(100vh - 165px)' }}>
        <div style={{ position: 'sticky', top: '105px', height: 'calc(100vh - 105px)' }}>
          {product.image ? (
            <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          ) : (
            <AnimatedPlaceholder type={product.placeholderType} size="large" />
          )}
        </div>

        <div style={{ padding: '64px', backgroundColor: colors.bg.primary }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', letterSpacing: '2px', color: colors.gold, marginBottom: '12px', fontWeight: '500' }}>{product.series}</div>
          <h1 style={{ fontFamily: config.font, fontSize: '26px', fontWeight: '700', letterSpacing: '1px', marginBottom: '20px', lineHeight: 1.2, color: colors.text.primary }}>{product.name}</h1>
          <div style={{ fontFamily: '"Oswald", sans-serif', fontSize: '28px', fontWeight: '500', marginBottom: '32px', color: colors.text.primary }}>${product.price}</div>
          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '15px', color: colors.text.secondary, lineHeight: 1.7, marginBottom: '40px', maxWidth: '400px' }}>{product.description}</p>

          <div style={{ marginBottom: '32px' }}>
            <div style={{ fontFamily: '"Barlow Condensed", sans-serif', fontSize: '13px', fontWeight: '600', letterSpacing: '1px', marginBottom: '16px', color: colors.text.secondary }}>
              SIZE {selectedSize && <span style={{ color: colors.text.muted }}>— {selectedSize}</span>}
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {sizes.map(size => (
                <button key={size} onClick={() => setSelectedSize(size)} style={{ minWidth: size === 'ONE SIZE' ? 'auto' : '48px', height: '48px', padding: size === 'ONE SIZE' ? '0 20px' : '0', fontFamily: '"Barlow Condensed", sans-serif', fontSize: '14px', fontWeight: '600', backgroundColor: selectedSize === size ? colors.gold : 'transparent', color: selectedSize === size ? colors.bg.primary : colors.text.secondary, border: `1px solid ${selectedSize === size ? colors.gold : colors.border.strong}`, cursor: 'pointer' }}>
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div style={{ marginBottom: '32px' }}>
            <div style={{ fontFamily: '"Barlow Condensed", sans-serif', fontSize: '13px', fontWeight: '600', letterSpacing: '1px', marginBottom: '16px', color: colors.text.secondary }}>QUANTITY</div>
            <div style={{ display: 'inline-flex', border: `1px solid ${colors.border.strong}` }}>
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} style={{ width: '48px', height: '48px', backgroundColor: 'transparent', border: 'none', color: colors.text.secondary, fontSize: '18px', cursor: 'pointer' }}>−</button>
              <div style={{ width: '56px', height: '48px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: '"Oswald", sans-serif', fontSize: '16px', borderLeft: `1px solid ${colors.border.strong}`, borderRight: `1px solid ${colors.border.strong}`, color: colors.text.primary }}>{quantity}</div>
              <button onClick={() => setQuantity(quantity + 1)} style={{ width: '48px', height: '48px', backgroundColor: 'transparent', border: 'none', color: colors.text.secondary, fontSize: '18px', cursor: 'pointer' }}>+</button>
            </div>
          </div>

          <button onClick={handleAddToCart} disabled={!selectedSize} style={{ width: '100%', maxWidth: '340px', padding: '18px', fontFamily: '"Barlow Condensed", sans-serif', fontSize: '14px', fontWeight: '700', letterSpacing: '2px', backgroundColor: added ? '#16A34A' : (selectedSize ? colors.gold : colors.bg.tertiary), border: 'none', color: added || selectedSize ? colors.bg.primary : colors.text.muted, cursor: selectedSize ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px' }}>
            {added ? <><Check size={18} /> ADDED</> : <><ShoppingBag size={18} /> ADD TO CART</>}
          </button>

          <div style={{ marginTop: '32px', padding: '14px 18px', backgroundColor: colors.bg.secondary, border: `1px solid ${colors.border.default}`, display: 'inline-flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '6px', height: '6px', backgroundColor: colors.gold, borderRadius: '50%' }} />
            <span style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', letterSpacing: '1px', color: colors.text.muted, fontWeight: '500' }}>SOCIETY CERTIFIED</span>
          </div>

          <div style={{ marginTop: '48px', paddingTop: '32px', borderTop: `1px solid ${colors.border.subtle}` }}>
            <div style={{ fontFamily: '"Barlow Condensed", sans-serif', fontSize: '13px', fontWeight: '600', letterSpacing: '1px', marginBottom: '20px', color: colors.text.secondary }}>FEATURES</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {['Premium materials', 'Engineered for performance', 'Built to last', 'Free returns — 30 days'].map((feature, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '12px', fontFamily: '"Inter", sans-serif', fontSize: '14px', color: colors.text.tertiary }}>
                  <Check size={16} color={colors.gold} />{feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================
// STORY PAGE
// ============================================
function StoryPage({ navigateTo }) {
  return (
    <div style={{ paddingTop: '105px' }}>
      <section style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', padding: '80px 48px', backgroundColor: colors.bg.primary }}>
        <div style={{ maxWidth: '800px' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', letterSpacing: '3px', color: colors.gold, marginBottom: '24px', fontWeight: '500' }}>EST. 2024</div>
          <h1 style={{ fontFamily: '"Oswald", sans-serif', fontSize: 'clamp(56px, 12vw, 100px)', fontWeight: '700', letterSpacing: '4px', lineHeight: 0.9, color: colors.text.primary }}>THE RELENTLESS</h1>
          <h1 style={{ fontFamily: '"Oswald", sans-serif', fontSize: 'clamp(56px, 12vw, 100px)', fontWeight: '700', letterSpacing: '4px', lineHeight: 0.9, WebkitTextStroke: `1.5px ${colors.gold}`, WebkitTextFillColor: 'transparent', marginTop: '8px' }}>SOCIETY</h1>
        </div>
      </section>

      <section style={{ padding: '100px 48px', backgroundColor: colors.bg.secondary, borderTop: `1px solid ${colors.border.subtle}` }}>
        <div style={{ maxWidth: '600px', margin: '0 auto' }}>
          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '18px', lineHeight: 1.8, color: colors.text.secondary, marginBottom: '40px', textAlign: 'center' }}>This isn't a brand. It's a collective.</p>
          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '15px', lineHeight: 1.9, color: colors.text.tertiary, marginBottom: '32px' }}>We are the ones who wake before the sun. The ones who stay after the lights go out. Anchored by faith, driven by purpose, relentless in pursuit.</p>
          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '15px', lineHeight: 1.9, color: colors.text.tertiary, marginBottom: '56px' }}>The Relentless Society was built for those who understand that membership isn't bought—it's earned.</p>

          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '11px', letterSpacing: '3px', color: colors.gold, marginBottom: '24px', textAlign: 'center', fontWeight: '500' }}>THE FOUR PILLARS</div>

          {Object.entries(brandConfig).map(([key, config]) => (
            <div key={key} style={{ borderLeft: `2px solid ${colors.gold}`, padding: '20px 0 20px 24px', margin: '32px 0' }}>
              <p style={{ fontFamily: config.font, fontSize: '18px', fontWeight: '600', letterSpacing: '1px', marginBottom: '6px', color: colors.text.primary }}>{config.name}</p>
              <p style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', letterSpacing: '2px', color: colors.text.muted, marginBottom: '10px', fontWeight: '500' }}>{config.tagline}</p>
              <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '14px', color: colors.text.tertiary, lineHeight: 1.6 }}>{config.longDescription}</p>
            </div>
          ))}

          <div style={{ textAlign: 'center', marginTop: '64px', paddingTop: '40px', borderTop: `1px solid ${colors.border.subtle}` }}>
            <p style={{ fontFamily: '"Oswald", sans-serif', fontSize: '16px', fontWeight: '600', letterSpacing: '3px', color: colors.text.primary }}>TRAIN. COMPETE. BELIEVE. RISE.</p>
            <p style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', letterSpacing: '2px', color: colors.text.muted, marginTop: '12px', fontWeight: '500' }}>THE RELENTLESS SOCIETY™</p>
          </div>
        </div>
      </section>
    </div>
  );
}

// ============================================
// FOOTER
// ============================================
function Footer({ navigateTo }) {
  return (
    <footer style={{ backgroundColor: colors.bg.primary, borderTop: `1px solid ${colors.border.subtle}` }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '64px 48px', display: 'grid', gridTemplateColumns: '1.5fr repeat(4, 1fr)', gap: '40px' }}>
        <div>
          <div style={{ fontFamily: '"Oswald", sans-serif', fontSize: '20px', fontWeight: '700', letterSpacing: '3px', marginBottom: '6px', color: colors.text.primary }}>RELENTLESS</div>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', letterSpacing: '2px', color: colors.gold, marginBottom: '20px', fontWeight: '500' }}>SOCIETY™</div>
          <p style={{ fontFamily: '"Inter", sans-serif', fontSize: '13px', color: colors.text.tertiary, lineHeight: 1.6, maxWidth: '220px' }}>Four pillars. One standard.<br />Membership is earned.</p>
        </div>

        {Object.entries(brandConfig).map(([key, config]) => (
          <div key={key}>
            <div style={{ fontFamily: '"Barlow Condensed", sans-serif', fontSize: '12px', fontWeight: '600', letterSpacing: '1px', marginBottom: '20px', color: colors.text.secondary }}>{config.shortName}</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {config.categories.slice(0, 4).map((cat, i) => (
                <span key={i} onClick={() => navigateTo('collection', null, key)} style={{ fontFamily: '"Inter", sans-serif', fontSize: '13px', color: colors.text.muted, cursor: 'pointer', textTransform: 'capitalize' }}
                  onMouseEnter={(e) => e.target.style.color = colors.text.secondary}
                  onMouseLeave={(e) => e.target.style.color = colors.text.muted}
                >
                  {cat === 'all' ? `All ${config.shortName}` : cat}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div style={{ borderTop: `1px solid ${colors.border.subtle}`, padding: '24px 48px' }}>
        <div style={{ maxWidth: '1400px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '10px', letterSpacing: '1px', color: colors.text.muted, fontWeight: '500' }}>© 2026 THE RELENTLESS SOCIETY™ — RELENTLESSBRANDS.STORE</div>
          <a href="https://1vibe.studio" target="_blank" rel="noopener noreferrer" style={{ fontFamily: '"JetBrains Mono", monospace', fontSize: '9px', letterSpacing: '1px', color: colors.text.muted, textDecoration: 'none', opacity: 0.7 }}>
            DESIGNED & CREATED BY 1VIBE STUDIO
          </a>
          <div style={{ display: 'flex', gap: '20px' }}>
            <Instagram size={16} color={colors.text.muted} style={{ cursor: 'pointer' }} />
            <Twitter size={16} color={colors.text.muted} style={{ cursor: 'pointer' }} />
            <Youtube size={16} color={colors.text.muted} style={{ cursor: 'pointer' }} />
          </div>
        </div>
      </div>
    </footer>
  );
}
