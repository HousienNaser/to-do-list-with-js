import React from 'react';

function HeroOverlay() {
  return (
    <div style={{
      position: 'absolute',
      top: 0,
      left: 0,
      width: '100%',
      height: '100%',
      pointerEvents: 'none',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      padding: '0 5%',
      zIndex: 10,
    }}>
      {/* Left side content */}
      <div style={{
        maxWidth: '500px',
        color: '#ffffff',
        textShadow: '0 2px 10px rgba(0,0,0,0.8)',
      }}>
        <h1 style={{
          fontSize: '4rem',
          fontWeight: '700',
          marginBottom: '1rem',
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          letterSpacing: '-2px',
        }}>
          John Developer
        </h1>
        
        <h2 style={{
          fontSize: '1.8rem',
          fontWeight: '400',
          marginBottom: '1.5rem',
          color: '#a0aec0',
        }}>
          Full Stack Developer & Creative Coder
        </h2>
        
        <p style={{
          fontSize: '1.1rem',
          lineHeight: '1.8',
          marginBottom: '2rem',
          color: '#cbd5e0',
        }}>
          Crafting elegant digital experiences through clean code and creative 
          problem-solving. Specializing in React, Three.js, and modern web technologies.
        </p>
        
        <div style={{
          display: 'flex',
          gap: '1rem',
          pointerEvents: 'auto',
        }}>
          <button style={{
            padding: '1rem 2.5rem',
            fontSize: '1rem',
            fontWeight: '600',
            border: 'none',
            borderRadius: '50px',
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            color: 'white',
            cursor: 'pointer',
            transition: 'transform 0.3s ease, box-shadow 0.3s ease',
            boxShadow: '0 4px 15px rgba(102, 126, 234, 0.4)',
          }}
          onMouseEnter={(e) => {
            e.target.style.transform = 'translateY(-3px)';
            e.target.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.6)';
          }}
          onMouseLeave={(e) => {
            e.target.style.transform = 'translateY(0)';
            e.target.style.boxShadow = '0 4px 15px rgba(102, 126, 234, 0.4)';
          }}
          >
            View My Work
          </button>
          
          <button style={{
            padding: '1rem 2.5rem',
            fontSize: '1rem',
            fontWeight: '600',
            border: '2px solid #4a9eff',
            borderRadius: '50px',
            background: 'transparent',
            color: '#4a9eff',
            cursor: 'pointer',
            transition: 'all 0.3s ease',
          }}
          onMouseEnter={(e) => {
            e.target.style.background = '#4a9eff';
            e.target.style.color = 'white';
          }}
          onMouseLeave={(e) => {
            e.target.style.background = 'transparent';
            e.target.style.color = '#4a9eff';
          }}
          >
            Contact Me
          </button>
        </div>
      </div>

      {/* Bottom info */}
      <div style={{
        position: 'absolute',
        bottom: '40px',
        left: '5%',
        color: '#718096',
        fontSize: '0.9rem',
      }}>
        <p>Scroll or drag to explore the 3D scene →</p>
      </div>

      {/* Social links */}
      <div style={{
        position: 'absolute',
        right: '50px',
        top: '50%',
        transform: 'translateY(-50%)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        pointerEvents: 'auto',
      }}>
        {['GitHub', 'LinkedIn', 'Twitter'].map((social) => (
          <a
            key={social}
            href="#"
            style={{
              color: '#4a5568',
              textDecoration: 'none',
              fontSize: '0.9rem',
              fontWeight: '500',
              transition: 'color 0.3s ease',
              writingMode: 'vertical-rl',
              textOrientation: 'mixed',
            }}
            onMouseEnter={(e) => {
              e.target.style.color = '#4a9eff';
            }}
            onMouseLeave={(e) => {
              e.target.style.color = '#4a5568';
            }}
          >
            {social}
          </a>
        ))}
      </div>
    </div>
  );
}

export default HeroOverlay;
