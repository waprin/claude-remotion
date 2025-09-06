import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

interface LowerThirdProps {
  title?: string;
  subtitle?: string;
  description?: string;
}

const LowerThird: React.FC<LowerThirdProps> = ({
  title = "Claude Code Demo",
  subtitle = "AI-Powered Video Creation",
  description = "Creating professional videos in minutes, not hours"
}) => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  // Slide in animation
  const slideIn = spring({
    frame,
    fps,
    config: {
      damping: 100,
      stiffness: 200,
      mass: 0.6,
    },
    durationInFrames: 40,
  });

  // Slide out animation
  const slideOut = spring({
    frame: frame - 80,
    fps,
    config: {
      damping: 120,
      stiffness: 250,
      mass: 0.4,
    },
    durationInFrames: 30,
  });

  const translateX = interpolate(
    slideIn,
    [0, 1],
    [-400, 0]
  );

  const translateXOut = interpolate(
    slideOut,
    [0, 1],
    [0, -400]
  );

  const finalTranslateX = frame > 80 ? translateXOut : translateX;

  // Accent bar animation
  const accentWidth = interpolate(
    slideIn,
    [0, 1],
    [0, 6]
  );

  // Text stagger animation
  const titleOpacity = interpolate(frame, [10, 25], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const subtitleOpacity = interpolate(frame, [20, 35], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const descriptionOpacity = interpolate(frame, [30, 45], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Glow pulse effect
  const glowIntensity = Math.sin(frame * 0.1) * 0.3 + 0.7;

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: 'transparent',
        position: 'relative',
        display: 'flex',
        alignItems: 'flex-end',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Main lower third container */}
      <div
        style={{
          position: 'absolute',
          bottom: 80,
          left: 60,
          transform: `translateX(${finalTranslateX}px)`,
          display: 'flex',
          alignItems: 'stretch',
          maxWidth: width - 120,
        }}
      >
        {/* Accent bar */}
        <div
          style={{
            width: accentWidth,
            backgroundColor: '#60a5fa',
            borderRadius: '0 3px 3px 0',
            boxShadow: `0 0 ${20 * glowIntensity}px rgba(96, 165, 250, ${glowIntensity})`,
            marginRight: 20,
            minHeight: 100,
          }}
        />

        {/* Content container */}
        <div
          style={{
            backgroundColor: 'rgba(15, 23, 42, 0.95)',
            borderRadius: '0 12px 12px 0',
            padding: '20px 30px',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(96, 165, 250, 0.2)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Background gradient */}
          <div
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'linear-gradient(135deg, rgba(96, 165, 250, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)',
              pointerEvents: 'none',
            }}
          />

          {/* Main title */}
          <h2
            style={{
              fontSize: 32,
              fontWeight: 700,
              color: '#f1f5f9',
              margin: 0,
              marginBottom: 8,
              opacity: titleOpacity,
              textShadow: '0 2px 4px rgba(0, 0, 0, 0.5)',
              position: 'relative',
              zIndex: 1,
            }}
          >
            {title}
          </h2>

          {/* Subtitle */}
          <h3
            style={{
              fontSize: 18,
              fontWeight: 600,
              background: 'linear-gradient(135deg, #60a5fa, #a855f7)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              margin: 0,
              marginBottom: 6,
              opacity: subtitleOpacity,
              position: 'relative',
              zIndex: 1,
            }}
          >
            {subtitle}
          </h3>

          {/* Description */}
          <p
            style={{
              fontSize: 14,
              color: '#cbd5e1',
              margin: 0,
              opacity: descriptionOpacity,
              lineHeight: 1.4,
              position: 'relative',
              zIndex: 1,
            }}
          >
            {description}
          </p>

          {/* Decorative tech element */}
          <div
            style={{
              position: 'absolute',
              top: 15,
              right: 20,
              opacity: subtitleOpacity * 0.6,
              zIndex: 1,
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="#60a5fa">
              <path d="M9.4 16.6L4.8 12l4.6-4.6L8 6l-6 6 6 6 1.4-1.4zm5.2 0L19.2 12l-4.6-4.6L16 6l6 6-6 6-1.4-1.4z"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Additional floating info badges */}
      {frame > 50 && (
        <div
          style={{
            position: 'absolute',
            bottom: 200,
            right: 80,
            display: 'flex',
            gap: 12,
            opacity: interpolate(frame, [50, 60], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          <div
            style={{
              backgroundColor: 'rgba(34, 197, 94, 0.9)',
              color: '#f0fdf4',
              padding: '8px 16px',
              borderRadius: 20,
              fontSize: 14,
              fontWeight: 600,
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(34, 197, 94, 0.3)',
            }}
          >
            ✓ AI-Powered
          </div>
          <div
            style={{
              backgroundColor: 'rgba(168, 85, 247, 0.9)',
              color: '#faf5ff',
              padding: '8px 16px',
              borderRadius: 20,
              fontSize: 14,
              fontWeight: 600,
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(168, 85, 247, 0.3)',
            }}
          >
            🚀 Fast
          </div>
        </div>
      )}
    </div>
  );
};

export default LowerThird;