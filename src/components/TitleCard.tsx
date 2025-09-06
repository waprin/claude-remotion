import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

const TitleCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames, width, height} = useVideoConfig();

  // Spring animations for smooth motion
  const titleSpring = spring({
    frame,
    fps,
    config: {
      damping: 100,
      stiffness: 200,
      mass: 0.5,
    },
    durationInFrames: 60,
  });

  const subtitleSpring = spring({
    frame: frame - 20,
    fps,
    config: {
      damping: 80,
      stiffness: 150,
      mass: 0.3,
    },
    durationInFrames: 40,
  });

  // Glowing border animation
  const glowIntensity = interpolate(
    frame,
    [0, 30, 90, 120],
    [0, 1, 1, 0],
    {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }
  );

  // Title reveal animation
  const titleTranslateY = interpolate(
    titleSpring,
    [0, 1],
    [100, 0]
  );

  const titleOpacity = interpolate(
    titleSpring,
    [0, 1],
    [0, 1]
  );

  // Subtitle reveal animation
  const subtitleTranslateY = interpolate(
    subtitleSpring,
    [0, 1],
    [50, 0]
  );

  const subtitleOpacity = interpolate(
    subtitleSpring,
    [0, 1],
    [0, 1]
  );

  // Background particles animation
  const particleOffset = interpolate(frame, [0, durationInFrames], [0, 360]);

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#0d1117',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Animated background particles */}
      {Array.from({length: 5}).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: 4,
            height: 4,
            backgroundColor: '#58a6ff',
            borderRadius: '50%',
            left: `${20 + i * 15}%`,
            top: `${30 + i * 10}%`,
            opacity: 0.6,
            transform: `translateY(${Math.sin((particleOffset + i * 60) * Math.PI / 180) * 20}px)`,
          }}
        />
      ))}

      {/* Main container with glow effect */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          padding: 60,
          borderRadius: 16,
          border: `2px solid rgba(88, 166, 255, ${glowIntensity * 0.5})`,
          boxShadow: `0 0 ${glowIntensity * 40}px rgba(88, 166, 255, ${glowIntensity * 0.3})`,
          backgroundColor: `rgba(13, 17, 23, ${0.8 + glowIntensity * 0.2})`,
          backdropFilter: 'blur(10px)',
        }}
      >
        {/* Main title */}
        <h1
          style={{
            fontSize: 72,
            fontWeight: 700,
            margin: 0,
            marginBottom: 20,
            color: '#f0f6fc',
            textAlign: 'center',
            transform: `translateY(${titleTranslateY}px)`,
            opacity: titleOpacity,
            textShadow: '0 0 20px rgba(88, 166, 255, 0.5)',
            letterSpacing: '-0.02em',
          }}
        >
          Bill Prin
        </h1>

        {/* Subtitle with gradient */}
        <h2
          style={{
            fontSize: 36,
            fontWeight: 500,
            margin: 0,
            background: 'linear-gradient(135deg, #58a6ff 0%, #79c0ff 50%, #a5f3fc 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            textAlign: 'center',
            transform: `translateY(${subtitleTranslateY}px)`,
            opacity: subtitleOpacity,
            letterSpacing: '0.02em',
          }}
        >
          AI Engineering
        </h2>

        {/* Decorative code brackets */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            marginTop: 30,
            opacity: subtitleOpacity,
            transform: `translateY(${subtitleTranslateY}px)`,
          }}
        >
          <span
            style={{
              fontSize: 24,
              color: '#7c3aed',
              fontFamily: 'Monaco, monospace',
              marginRight: 15,
            }}
          >
            {'</>'}
          </span>
          <div
            style={{
              width: 60,
              height: 2,
              background: 'linear-gradient(90deg, #7c3aed, #58a6ff)',
              borderRadius: 1,
            }}
          />
          <span
            style={{
              fontSize: 24,
              color: '#7c3aed',
              fontFamily: 'Monaco, monospace',
              marginLeft: 15,
            }}
          >
            {'</>'}
          </span>
        </div>
      </div>

      {/* Corner accent elements */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          left: 40,
          width: 60,
          height: 60,
          border: '2px solid #58a6ff',
          borderRight: 'none',
          borderBottom: 'none',
          opacity: glowIntensity,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 40,
          right: 40,
          width: 60,
          height: 60,
          border: '2px solid #58a6ff',
          borderLeft: 'none',
          borderTop: 'none',
          opacity: glowIntensity,
        }}
      />
    </div>
  );
};

export default TitleCard;