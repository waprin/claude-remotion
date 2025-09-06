import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

const OpeningHook: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  // Phase 1: "Claude Code" appears (0-60 frames)
  const codeTextSpring = spring({
    frame,
    fps,
    config: {
      damping: 100,
      stiffness: 200,
      mass: 0.5,
    },
    durationInFrames: 40,
  });

  // Phase 2: Text breaks apart (60-90 frames)  
  const breakApartSpring = spring({
    frame: frame - 60,
    fps,
    config: {
      damping: 80,
      stiffness: 150,
      mass: 0.3,
    },
    durationInFrames: 30,
  });

  // Phase 3: Particles swirl and reform (90-120 frames)
  const reformSpring = spring({
    frame: frame - 90,
    fps,
    config: {
      damping: 120,
      stiffness: 180,
      mass: 0.4,
    },
    durationInFrames: 30,
  });

  // Phase 4: "Makes Videos" solidifies (120-150 frames)
  const finalSpring = spring({
    frame: frame - 120,
    fps,
    config: {
      damping: 100,
      stiffness: 200,
      mass: 0.6,
    },
    durationInFrames: 30,
  });

  // Text break apart effect
  const breakIntensity = frame > 60 ? interpolate(breakApartSpring, [0, 1], [0, 1]) : 0;
  
  // "Claude Code" particles
  const claudeCodeChars = ['C', 'l', 'a', 'u', 'd', 'e', ' ', 'C', 'o', 'd', 'e'];
  
  // Calculate particle positions during break apart
  const getParticleTransform = (index: number) => {
    if (frame < 60) return { x: 0, y: 0, rotation: 0, scale: 1 };
    
    const angle = (index / claudeCodeChars.length) * Math.PI * 2;
    const radius = breakIntensity * 200;
    const swirl = frame > 90 ? (frame - 90) * 0.1 : 0;
    
    const x = Math.cos(angle + swirl) * radius * (1 - (reformSpring * 0.8));
    const y = Math.sin(angle + swirl) * radius * (1 - (reformSpring * 0.8));
    const rotation = breakIntensity * 360 + swirl * 180;
    const scale = 1 - (breakIntensity * 0.3) + (reformSpring * 0.5);
    
    return { x, y, rotation, scale };
  };

  // "Makes Videos" formation
  const videosOpacity = frame > 90 ? interpolate(reformSpring, [0, 1], [0, 1]) : 0;
  const videosScale = frame > 120 ? interpolate(finalSpring, [0, 1], [0.8, 1]) : 0.8;

  // Background particles
  const bgParticleCount = 20;
  const bgParticles = Array.from({length: bgParticleCount}, (_, i) => {
    const lifecycle = (frame * 0.5 + i * 10) % 150;
    const progress = lifecycle / 150;
    
    return {
      x: (Math.sin(progress * Math.PI * 2 + i) * 100) + width / 2,
      y: (Math.cos(progress * Math.PI * 2 + i * 0.7) * 80) + height / 2,
      opacity: Math.sin(progress * Math.PI) * 0.6,
      color: i % 3 === 0 ? '#00d4ff' : i % 3 === 1 ? '#ff6b9d' : '#c77dff',
      size: 2 + Math.sin(progress * Math.PI * 4) * 2,
    };
  });

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#0a0a0f',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Monaco, Menlo, "SF Mono", Consolas, monospace',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background gradient */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `
            radial-gradient(circle at 30% 30%, rgba(0, 212, 255, 0.15) 0%, transparent 50%),
            radial-gradient(circle at 70% 70%, rgba(199, 125, 255, 0.15) 0%, transparent 50%)
          `,
        }}
      />

      {/* Background particles */}
      {bgParticles.map((particle, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: particle.x,
            top: particle.y,
            width: particle.size,
            height: particle.size,
            backgroundColor: particle.color,
            borderRadius: '50%',
            opacity: particle.opacity,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      {/* "Claude Code" text and particles */}
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {claudeCodeChars.map((char, index) => {
          const transform = getParticleTransform(index);
          const isSpace = char === ' ';
          
          return (
            <div
              key={index}
              style={{
                fontSize: 84,
                fontWeight: 700,
                color: frame < 60 ? '#00d4ff' : '#00d4ff',
                transform: `
                  translateX(${transform.x}px) 
                  translateY(${transform.y}px) 
                  rotate(${transform.rotation}deg) 
                  scale(${transform.scale})
                `,
                opacity: frame < 120 ? (isSpace ? 0 : 1) : 0,
                textShadow: '0 0 20px rgba(0, 212, 255, 0.8)',
                position: frame > 60 ? 'absolute' : 'relative',
                left: frame > 60 ? '50%' : 'auto',
                top: frame > 60 ? '50%' : 'auto',
                marginLeft: frame > 60 ? `-${(index - claudeCodeChars.length/2) * 20}px` : (isSpace ? 20 : 0),
                transition: frame === 60 ? 'all 0.5s ease' : 'none',
              }}
            >
              {isSpace ? '' : char}
            </div>
          );
        })}
      </div>

      {/* Transformation particles */}
      {frame > 70 && frame < 110 && Array.from({length: 15}).map((_, i) => {
        const particleFrame = frame - 70;
        const lifecycle = (particleFrame + i * 3) % 40;
        const progress = lifecycle / 40;
        
        const startAngle = (i / 15) * Math.PI * 2;
        const radius = progress * 300;
        const x = width/2 + Math.cos(startAngle + progress * 2) * radius;
        const y = height/2 + Math.sin(startAngle + progress * 2) * radius;
        
        return (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: x,
              top: y,
              width: 6,
              height: 6,
              backgroundColor: i % 2 === 0 ? '#ff6b9d' : '#c77dff',
              borderRadius: '50%',
              opacity: Math.sin(progress * Math.PI),
              transform: 'translate(-50%, -50%)',
            }}
          />
        );
      })}

      {/* "Makes Videos" text */}
      <div
        style={{
          position: 'absolute',
          fontSize: 84,
          fontWeight: 700,
          background: 'linear-gradient(135deg, #ff6b9d 0%, #c77dff 50%, #00d4ff 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          opacity: videosOpacity,
          transform: `scale(${videosScale})`,
          textShadow: '0 0 40px rgba(255, 107, 157, 0.5)',
          textAlign: 'center',
        }}
      >
        Makes Videos
      </div>

      {/* Code brackets decoration */}
      {frame > 100 && (
        <>
          <div
            style={{
              position: 'absolute',
              left: width * 0.15,
              top: height * 0.5,
              fontSize: 120,
              color: '#00d4ff',
              opacity: interpolate(frame, [100, 120], [0, 0.6]),
              transform: `translateY(-50%) rotate(-10deg)`,
            }}
          >
            {'<'}
          </div>
          <div
            style={{
              position: 'absolute',
              right: width * 0.15,
              top: height * 0.5,
              fontSize: 120,
              color: '#00d4ff',
              opacity: interpolate(frame, [100, 120], [0, 0.6]),
              transform: `translateY(-50%) rotate(10deg)`,
            }}
          >
            {'>'}
          </div>
        </>
      )}

      {/* Final glow effect */}
      {frame > 130 && (
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            background: `radial-gradient(circle at center, rgba(255, 107, 157, 0.1) 0%, transparent 70%)`,
            opacity: Math.sin((frame - 130) * 0.1) * 0.5 + 0.5,
          }}
        />
      )}
    </div>
  );
};

export default OpeningHook;