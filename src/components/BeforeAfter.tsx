import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

const BeforeAfter: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  // Wipe transition animation
  const wipeProgress = spring({
    frame: frame - 30,
    fps,
    config: {
      damping: 100,
      stiffness: 200,
      mass: 0.8,
    },
    durationInFrames: 60,
  });

  const wipeX = interpolate(wipeProgress, [0, 1], [0, width]);

  // Text animations
  const beforeOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const afterOpacity = interpolate(frame, [50, 70], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Stats animation
  const statsScale = spring({
    frame: frame - 40,
    fps,
    config: {
      damping: 80,
      stiffness: 150,
    },
    durationInFrames: 40,
  });

  return (
    <div
      style={{
        width,
        height,
        display: 'flex',
        position: 'relative',
        overflow: 'hidden',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Before section */}
      <div
        style={{
          width: '50%',
          height: '100%',
          backgroundColor: '#991b1b',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 40,
          position: 'relative',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            opacity: beforeOpacity,
          }}
        >
          <h2
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: '#fef2f2',
              margin: 0,
              marginBottom: 20,
            }}
          >
            BEFORE
          </h2>
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              color: '#fca5a5',
              margin: 0,
              marginBottom: 10,
              textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
            }}
          >
            5 HOURS
          </div>
          <p
            style={{
              fontSize: 24,
              color: '#fed7d7',
              margin: 0,
              opacity: 0.9,
            }}
          >
            Manual video editing
          </p>
        </div>

        {/* Frustrated emoji */}
        <div
          style={{
            fontSize: 60,
            position: 'absolute',
            top: 60,
            right: 60,
            opacity: beforeOpacity * 0.7,
          }}
        >
          😤
        </div>

        {/* Clock icon */}
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            left: 60,
            opacity: beforeOpacity * 0.5,
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#fca5a5">
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z"/>
          </svg>
        </div>
      </div>

      {/* After section */}
      <div
        style={{
          width: '50%',
          height: '100%',
          backgroundColor: '#059669',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: 40,
          position: 'relative',
        }}
      >
        <div
          style={{
            textAlign: 'center',
            opacity: afterOpacity,
          }}
        >
          <h2
            style={{
              fontSize: 48,
              fontWeight: 700,
              color: '#f0fdf4',
              margin: 0,
              marginBottom: 20,
            }}
          >
            AFTER
          </h2>
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              color: '#86efac',
              margin: 0,
              marginBottom: 10,
              textShadow: '0 4px 8px rgba(0, 0, 0, 0.3)',
            }}
          >
            5 MINUTES
          </div>
          <p
            style={{
              fontSize: 24,
              color: '#dcfce7',
              margin: 0,
              opacity: 0.9,
            }}
          >
            with Claude Code
          </p>
        </div>

        {/* Happy emoji */}
        <div
          style={{
            fontSize: 60,
            position: 'absolute',
            top: 60,
            right: 60,
            opacity: afterOpacity * 0.7,
          }}
        >
          🚀
        </div>

        {/* Lightning icon */}
        <div
          style={{
            position: 'absolute',
            bottom: 60,
            left: 60,
            opacity: afterOpacity * 0.5,
          }}
        >
          <svg width="40" height="40" viewBox="0 0 24 24" fill="#86efac">
            <path d="M7 2v11h3v9l7-12h-4l4-8z"/>
          </svg>
        </div>
      </div>

      {/* Wipe transition overlay */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: wipeX,
          height: '100%',
          backgroundColor: 'transparent',
          borderRight: '4px solid #fbbf24',
          boxShadow: '4px 0 20px rgba(251, 191, 36, 0.3)',
          pointerEvents: 'none',
        }}
      />

      {/* Center divider line when not wiping */}
      {wipeProgress < 0.1 && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            width: 2,
            height: '100%',
            backgroundColor: '#374151',
            transform: 'translateX(-50%)',
          }}
        />
      )}

      {/* Efficiency stats popup */}
      {frame > 80 && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: `translate(-50%, -50%) scale(${statsScale})`,
            backgroundColor: 'rgba(17, 24, 39, 0.95)',
            borderRadius: 16,
            padding: 30,
            border: '2px solid #fbbf24',
            boxShadow: '0 0 40px rgba(251, 191, 36, 0.3)',
            textAlign: 'center',
            backdropFilter: 'blur(10px)',
          }}
        >
          <div
            style={{
              fontSize: 36,
              fontWeight: 700,
              color: '#fbbf24',
              marginBottom: 10,
            }}
          >
            6000% FASTER
          </div>
          <div
            style={{
              fontSize: 18,
              color: '#e5e7eb',
            }}
          >
            AI-Powered Efficiency
          </div>
        </div>
      )}

      {/* Floating particles */}
      {Array.from({length: 6}).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: 4,
            height: 4,
            backgroundColor: i % 2 === 0 ? '#fca5a5' : '#86efac',
            borderRadius: '50%',
            left: `${15 + i * 15}%`,
            top: `${10 + (i % 3) * 30}%`,
            opacity: 0.6,
            transform: `translateY(${Math.sin((frame * 0.1 + i) * 0.8) * 15}px)`,
          }}
        />
      ))}
    </div>
  );
};

export default BeforeAfter;