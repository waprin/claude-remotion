import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

const TheSurprise: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  // Code lines that type out on the left
  const codeLines = [
    'const visualization = () => {',
    '  const particles = [];',
    '  for(let i = 0; i < 100; i++) {',
    '    particles.push({',
    '      x: Math.sin(i) * 200,',
    '      y: Math.cos(i) * 200,',
    '      color: `hsl(${i * 3.6}, 70%, 50%)`',
    '    });',
    '  }',
    '  return <ParticleSystem data={particles} />',
    '};'
  ];

  // Calculate typing progress for each line
  const getLineProgress = (lineIndex: number) => {
    const lineStart = lineIndex * 20 + 20; // Staggered start times
    const typingSpeed = 2; // Characters per frame
    
    if (frame < lineStart) return '';
    
    const elapsed = frame - lineStart;
    const charsToShow = Math.floor(elapsed / typingSpeed);
    return codeLines[lineIndex].substring(0, charsToShow);
  };

  // Split screen divider animation
  const dividerX = interpolate(frame, [0, 30], [width / 2, width / 2]);
  
  // Visual elements that build on the right side
  const particleCount = Math.min(Math.floor((frame - 40) / 2), 100);
  const particles = Array.from({length: particleCount}, (_, i) => {
    const angle = (i / 100) * Math.PI * 2;
    const radius = 80 + Math.sin((frame + i) * 0.1) * 20;
    const x = (width * 0.75) + Math.sin(angle + frame * 0.02) * radius;
    const y = (height * 0.5) + Math.cos(angle + frame * 0.02) * radius;
    const hue = (i * 3.6 + frame) % 360;
    
    return { x, y, hue, i };
  });

  // 3D data visualization bars
  const barCount = Math.min(Math.floor((frame - 60) / 3), 12);
  const bars = Array.from({length: barCount}, (_, i) => {
    const height_bar = 50 + Math.sin((frame + i * 10) * 0.05) * 40;
    const x = (width * 0.6) + (i * 25);
    const y = height * 0.7;
    const hue = (i * 30 + frame * 2) % 360;
    
    return { x, y, height: height_bar, hue, i };
  });

  // Geometric patterns
  const geometricOpacity = frame > 80 ? interpolate(frame, [80, 100], [0, 1]) : 0;
  const geometricScale = 0.5 + Math.sin(frame * 0.05) * 0.3;
  
  // Code cursor blink
  const cursorOpacity = Math.sin(frame * 0.3) > 0 ? 1 : 0;

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#0d1117',
        display: 'flex',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Left side - Code Editor */}
      <div
        style={{
          width: '50%',
          height: '100%',
          backgroundColor: '#0d1117',
          position: 'relative',
          padding: 40,
          display: 'flex',
          flexDirection: 'column',
        }}
      >
        {/* Editor header */}
        <div
          style={{
            backgroundColor: '#161b22',
            borderRadius: '8px 8px 0 0',
            padding: '12px 20px',
            borderBottom: '1px solid #30363d',
            fontSize: 14,
            color: '#8b949e',
            fontFamily: 'system-ui, -apple-system, sans-serif',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <div style={{ width: 8, height: 8, backgroundColor: '#ff5f56', borderRadius: '50%' }} />
            <div style={{ width: 8, height: 8, backgroundColor: '#ffbd2e', borderRadius: '50%' }} />
            <div style={{ width: 8, height: 8, backgroundColor: '#27ca3f', borderRadius: '50%' }} />
            <span style={{ marginLeft: 12 }}>visualization.jsx</span>
          </div>
        </div>

        {/* Code content */}
        <div
          style={{
            backgroundColor: '#0d1117',
            flex: 1,
            padding: 20,
            fontFamily: 'Monaco, Menlo, "SF Mono", Consolas, monospace',
            fontSize: 16,
            lineHeight: 1.6,
            border: '1px solid #30363d',
            borderTop: 'none',
            borderRadius: '0 0 8px 8px',
          }}
        >
          {codeLines.map((line, index) => {
            const displayText = getLineProgress(index);
            const isCurrentLine = displayText.length > 0 && displayText.length < line.length;
            
            return (
              <div key={index} style={{ position: 'relative', minHeight: 24 }}>
                {/* Line number */}
                <span
                  style={{
                    color: '#6e7681',
                    marginRight: 20,
                    userSelect: 'none',
                    display: 'inline-block',
                    width: 20,
                    textAlign: 'right',
                  }}
                >
                  {displayText.length > 0 ? index + 1 : ''}
                </span>
                
                {/* Code text with syntax highlighting */}
                <span style={{ color: getCodeColor(displayText) }}>
                  {displayText}
                </span>
                
                {/* Blinking cursor */}
                {isCurrentLine && (
                  <span
                    style={{
                      backgroundColor: '#58a6ff',
                      width: 2,
                      height: 20,
                      display: 'inline-block',
                      marginLeft: 1,
                      opacity: cursorOpacity,
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Divider line */}
      <div
        style={{
          position: 'absolute',
          left: '50%',
          top: 0,
          width: 2,
          height: '100%',
          background: 'linear-gradient(to bottom, #58a6ff, #a855f7)',
          transform: 'translateX(-50%)',
          boxShadow: '0 0 20px rgba(88, 166, 255, 0.5)',
        }}
      />

      {/* Right side - Visual Output */}
      <div
        style={{
          width: '50%',
          height: '100%',
          backgroundColor: '#010409',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Particle system */}
        {particles.map((particle) => (
          <div
            key={particle.i}
            style={{
              position: 'absolute',
              left: particle.x,
              top: particle.y,
              width: 4,
              height: 4,
              backgroundColor: `hsl(${particle.hue}, 70%, 60%)`,
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              boxShadow: `0 0 10px hsl(${particle.hue}, 70%, 60%)`,
            }}
          />
        ))}

        {/* 3D-style data bars */}
        {bars.map((bar) => (
          <div
            key={bar.i}
            style={{
              position: 'absolute',
              left: bar.x,
              top: bar.y - bar.height,
              width: 20,
              height: bar.height,
              background: `linear-gradient(to top, hsl(${bar.hue}, 60%, 40%), hsl(${bar.hue}, 60%, 70%))`,
              borderRadius: '4px 4px 0 0',
              border: `1px solid hsl(${bar.hue}, 60%, 80%)`,
              boxShadow: `0 0 15px hsl(${bar.hue}, 60%, 50%)`,
              transform: 'perspective(100px) rotateX(10deg)',
            }}
          />
        ))}

        {/* Geometric patterns overlay */}
        {frame > 80 && (
          <div
            style={{
              position: 'absolute',
              top: '20%',
              right: '20%',
              width: 120,
              height: 120,
              opacity: geometricOpacity,
              transform: `scale(${geometricScale}) rotate(${frame * 2}deg)`,
            }}
          >
            {Array.from({length: 6}).map((_, i) => (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  width: 40,
                  height: 40,
                  border: '2px solid #ff6b9d',
                  borderRadius: i % 2 === 0 ? '50%' : '10%',
                  left: '50%',
                  top: '50%',
                  transform: `translate(-50%, -50%) rotate(${i * 60}deg) translateY(-30px)`,
                  boxShadow: '0 0 15px rgba(255, 107, 157, 0.6)',
                }}
              />
            ))}
          </div>
        )}

        {/* Matrix-style code rain effect */}
        {frame > 100 && Array.from({length: 8}).map((_, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${10 + i * 12}%`,
              top: 0,
              width: 2,
              height: '100%',
              background: 'linear-gradient(to bottom, transparent, #00ff41, transparent)',
              opacity: 0.6,
              transform: `translateY(${((frame * 2 + i * 20) % (height + 100)) - 100}px)`,
            }}
          />
        ))}

        {/* "IMPOSSIBLE TO FILM" label */}
        {frame > 120 && (
          <div
            style={{
              position: 'absolute',
              top: 40,
              right: 40,
              background: 'rgba(255, 107, 157, 0.9)',
              color: 'white',
              padding: '8px 16px',
              borderRadius: 20,
              fontSize: 14,
              fontWeight: 700,
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              boxShadow: '0 4px 20px rgba(255, 107, 157, 0.4)',
              opacity: interpolate(frame, [120, 140], [0, 1]),
            }}
          >
            Impossible to Film
          </div>
        )}
      </div>
    </div>
  );
};

// Helper function for basic syntax highlighting
const getCodeColor = (text: string): string => {
  if (text.includes('const ') || text.includes('for') || text.includes('return')) return '#ff7b72';
  if (text.includes('Math.') || text.includes('push') || text.includes('length')) return '#79c0ff';
  if (text.includes("'") || text.includes('"') || text.includes('`')) return '#a5c261';
  if (text.includes('//')) return '#8b949e';
  if (text.includes('{') || text.includes('}') || text.includes('[') || text.includes(']')) return '#c77dff';
  return '#f0f6fc';
};

export default TheSurprise;