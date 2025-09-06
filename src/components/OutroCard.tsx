import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

const OutroCard: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  // Main content animations
  const contentSpring = spring({
    frame,
    fps,
    config: {
      damping: 100,
      stiffness: 200,
      mass: 0.5,
    },
    durationInFrames: 50,
  });

  // Subscribe button animation
  const buttonSpring = spring({
    frame: frame - 30,
    fps,
    config: {
      damping: 80,
      stiffness: 180,
      mass: 0.4,
    },
    durationInFrames: 40,
  });

  // Button hover effect
  const buttonPulse = Math.sin(frame * 0.15) * 0.05 + 1;
  const buttonGlow = Math.sin(frame * 0.1) * 0.3 + 0.7;

  // Title animations
  const titleScale = interpolate(contentSpring, [0, 1], [0.8, 1]);
  const titleOpacity = interpolate(contentSpring, [0, 1], [0, 1]);

  // Button animations
  const buttonScale = interpolate(buttonSpring, [0, 1], [0.7, 1]) * buttonPulse;
  const buttonOpacity = interpolate(buttonSpring, [0, 1], [0, 1]);
  const buttonY = interpolate(buttonSpring, [0, 1], [50, 0]);

  // Bell icon animation
  const bellRotation = Math.sin(frame * 0.2) * 15;

  // Background particles
  const particleOffset = frame * 0.5;

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#0f0f23',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Background gradient */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          background: 'radial-gradient(circle at center, rgba(88, 166, 255, 0.1) 0%, rgba(15, 15, 35, 1) 70%)',
          pointerEvents: 'none',
        }}
      />

      {/* Floating particles */}
      {Array.from({length: 12}).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: 3,
            height: 3,
            backgroundColor: i % 3 === 0 ? '#58a6ff' : i % 3 === 1 ? '#a855f7' : '#f59e0b',
            borderRadius: '50%',
            left: `${5 + i * 8}%`,
            top: `${10 + (i % 4) * 20}%`,
            opacity: 0.7,
            transform: `translateY(${Math.sin((particleOffset + i * 30) * 0.02) * 20}px)`,
          }}
        />
      ))}

      {/* Main content container */}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          zIndex: 1,
        }}
      >
        {/* Main heading */}
        <h1
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: '#f0f6fc',
            margin: 0,
            marginBottom: 20,
            transform: `scale(${titleScale})`,
            opacity: titleOpacity,
            textShadow: '0 4px 20px rgba(88, 166, 255, 0.3)',
            lineHeight: 1.1,
          }}
        >
          Subscribe for more
        </h1>

        {/* Gradient subtitle */}
        <h2
          style={{
            fontSize: 42,
            fontWeight: 600,
            background: 'linear-gradient(135deg, #58a6ff 0%, #a855f7 50%, #f59e0b 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            margin: 0,
            marginBottom: 50,
            transform: `scale(${titleScale})`,
            opacity: titleOpacity,
            letterSpacing: '-0.01em',
          }}
        >
          AI Engineering Content
        </h2>

        {/* Subscribe button */}
        <div
          style={{
            transform: `scale(${buttonScale}) translateY(${buttonY}px)`,
            opacity: buttonOpacity,
          }}
        >
          <button
            style={{
              background: 'linear-gradient(135deg, #ff0000 0%, #cc0000 100%)',
              border: 'none',
              borderRadius: 50,
              padding: '20px 50px',
              fontSize: 28,
              fontWeight: 700,
              color: 'white',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: 15,
              boxShadow: `0 8px 30px rgba(255, 0, 0, ${buttonGlow * 0.4})`,
              transition: 'all 0.3s ease',
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* Button shimmer effect */}
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: `-100%`,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
                transform: `translateX(${(frame * 3) % 300}px)`,
                pointerEvents: 'none',
              }}
            />

            {/* Bell icon */}
            <div
              style={{
                transform: `rotate(${bellRotation}deg)`,
                fontSize: 24,
              }}
            >
              🔔
            </div>
            
            SUBSCRIBE

            {/* Subscriber count hint */}
          </button>
        </div>

        {/* Additional call to action */}
        {frame > 70 && (
          <p
            style={{
              fontSize: 18,
              color: '#8b949e',
              marginTop: 30,
              opacity: interpolate(frame, [70, 85], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
              textAlign: 'center',
              lineHeight: 1.5,
            }}
          >
            Turn on notifications for the latest AI tools & techniques
          </p>
        )}

        {/* Social proof elements */}
        {frame > 90 && (
          <div
            style={{
              display: 'flex',
              gap: 30,
              marginTop: 40,
              opacity: interpolate(frame, [90, 105], [0, 1], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              }),
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                color: '#58a6ff',
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              <span>👨‍💻</span>
              Code Tutorials
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                color: '#a855f7',
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              <span>🤖</span>
              AI Reviews
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                color: '#f59e0b',
                fontSize: 16,
                fontWeight: 600,
              }}
            >
              <span>⚡</span>
              Quick Tips
            </div>
          </div>
        )}
      </div>

      {/* Decorative corner elements */}
      <div
        style={{
          position: 'absolute',
          top: 30,
          left: 30,
          width: 80,
          height: 80,
          border: '3px solid rgba(88, 166, 255, 0.3)',
          borderRadius: '50%',
          opacity: titleOpacity,
        }}
      />
      <div
        style={{
          position: 'absolute',
          bottom: 30,
          right: 30,
          width: 60,
          height: 60,
          background: 'linear-gradient(135deg, #a855f7, #f59e0b)',
          borderRadius: '50%',
          opacity: buttonOpacity * 0.6,
        }}
      />
    </div>
  );
};

export default OutroCard;