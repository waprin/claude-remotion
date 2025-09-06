import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

const TheReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  // 4 scenes, each lasting ~75 frames (2.5 seconds each at 30fps)
  // Total: 300 frames (10 seconds)
  const sceneLength = 75;
  const currentScene = Math.floor(frame / sceneLength);
  const sceneFrame = frame % sceneLength;

  // Scene transitions
  const sceneOpacity = (sceneIndex: number) => {
    if (currentScene === sceneIndex) {
      return interpolate(sceneFrame, [0, 10, 65, 75], [0, 1, 1, 0]);
    }
    return 0;
  };

  // Scene 1: Floating code brackets forming 3D cube
  const BracketCube: React.FC = () => {
    const cubeRotation = sceneFrame * 2;
    const bracketCount = Math.min(Math.floor(sceneFrame / 2), 50);
    
    const brackets = Array.from({length: bracketCount}, (_, i) => {
      const angle = (i / bracketCount) * Math.PI * 2;
      const layer = Math.floor(i / 10);
      const radius = 100 + layer * 30;
      const x = width/2 + Math.cos(angle) * radius;
      const y = height/2 + Math.sin(angle) * radius * 0.6 + layer * 20;
      const z = layer * 10;
      const rotation = cubeRotation + i * 10;
      const bracketType = i % 4 === 0 ? '{' : i % 4 === 1 ? '}' : i % 4 === 2 ? '[' : ']';
      
      return { x, y, z, rotation, type: bracketType, i };
    });

    return (
      <div style={{ position: 'absolute', width: '100%', height: '100%' }}>
        {brackets.map((bracket) => (
          <div
            key={bracket.i}
            style={{
              position: 'absolute',
              left: bracket.x,
              top: bracket.y,
              fontSize: 48,
              fontFamily: 'Monaco, monospace',
              color: `hsl(${bracket.i * 7 + sceneFrame}, 70%, 60%)`,
              transform: `
                translate(-50%, -50%) 
                rotate(${bracket.rotation}deg) 
                scale(${1 + Math.sin((sceneFrame + bracket.i) * 0.1) * 0.3})
              `,
              textShadow: `0 0 20px hsl(${bracket.i * 7}, 70%, 60%)`,
              opacity: 0.8 + Math.sin((sceneFrame + bracket.i) * 0.05) * 0.2,
            }}
          >
            {bracket.type}
          </div>
        ))}
        
        {/* Cube outline */}
        {sceneFrame > 40 && (
          <div
            style={{
              position: 'absolute',
              left: '50%',
              top: '50%',
              width: 200,
              height: 200,
              border: '2px solid #00d4ff',
              transform: `translate(-50%, -50%) rotate(${cubeRotation}deg)`,
              opacity: 0.6,
            }}
          />
        )}
      </div>
    );
  };

  // Scene 2: Bar chart with matrix code rain
  const MatrixBarChart: React.FC = () => {
    const barCount = 8;
    const bars = Array.from({length: barCount}, (_, i) => {
      const barHeight = 100 + Math.sin((sceneFrame + i * 10) * 0.1) * 80;
      const x = width * 0.2 + (i * (width * 0.6 / barCount));
      const y = height * 0.7;
      
      return { x, y, height: barHeight, i };
    });

    const matrixChars = ['1', '0', '{', '}', '<', '>', '/', '\\', '|', '-', '+'];
    const rainDrops = Array.from({length: 40}, (_, i) => {
      const x = (i / 40) * width;
      const speed = 2 + (i % 3);
      const y = ((sceneFrame * speed + i * 20) % (height + 100)) - 100;
      const char = matrixChars[i % matrixChars.length];
      
      return { x, y, char, i };
    });

    return (
      <div style={{ position: 'absolute', width: '100%', height: '100%' }}>
        {/* Matrix rain */}
        {rainDrops.map((drop) => (
          <div
            key={drop.i}
            style={{
              position: 'absolute',
              left: drop.x,
              top: drop.y,
              color: '#00ff41',
              fontSize: 16,
              fontFamily: 'Monaco, monospace',
              opacity: 0.7,
              textShadow: '0 0 10px #00ff41',
            }}
          >
            {drop.char}
          </div>
        ))}

        {/* Bars made of code */}
        {bars.map((bar) => {
          const linesInBar = Math.floor(bar.height / 20);
          
          return (
            <div key={bar.i} style={{ position: 'absolute', left: bar.x, top: bar.y - bar.height }}>
              {Array.from({length: linesInBar}).map((_, lineIndex) => (
                <div
                  key={lineIndex}
                  style={{
                    position: 'absolute',
                    top: lineIndex * 20,
                    left: 0,
                    width: 60,
                    height: 18,
                    backgroundColor: `hsl(${120 + bar.i * 30}, 60%, ${50 + lineIndex * 5}%)`,
                    border: '1px solid #00ff41',
                    borderRadius: 2,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: 12,
                    color: 'black',
                    fontFamily: 'Monaco, monospace',
                    opacity: 0.9,
                  }}
                >
                  {matrixChars[(bar.i + lineIndex) % matrixChars.length]}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    );
  };

  // Scene 3: Geometric patterns with math functions
  const GeometricMath: React.FC = () => {
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = 150;
    
    // Spiraling mathematical patterns
    const mathPoints = Array.from({length: 100}, (_, i) => {
      const t = (sceneFrame + i) * 0.05;
      const spiralRadius = radius * Math.sin(t * 0.5);
      const x = centerX + Math.cos(t * 2) * spiralRadius;
      const y = centerY + Math.sin(t * 3) * spiralRadius * 0.7;
      const size = 3 + Math.sin(t * 4) * 2;
      const hue = (t * 50) % 360;
      
      return { x, y, size, hue, i };
    });

    // Morphing polygons
    const polygonPoints = 6;
    const polygon = Array.from({length: polygonPoints}, (_, i) => {
      const angle = (i / polygonPoints) * Math.PI * 2 + sceneFrame * 0.02;
      const dynamicRadius = radius + Math.sin(sceneFrame * 0.1 + i) * 30;
      const x = centerX + Math.cos(angle) * dynamicRadius;
      const y = centerY + Math.sin(angle) * dynamicRadius;
      
      return { x, y };
    });

    return (
      <div style={{ position: 'absolute', width: '100%', height: '100%' }}>
        {/* Math function visualization */}
        {mathPoints.map((point) => (
          <div
            key={point.i}
            style={{
              position: 'absolute',
              left: point.x,
              top: point.y,
              width: point.size,
              height: point.size,
              backgroundColor: `hsl(${point.hue}, 70%, 60%)`,
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              boxShadow: `0 0 ${point.size * 2}px hsl(${point.hue}, 70%, 60%)`,
            }}
          />
        ))}

        {/* Morphing polygon */}
        <svg
          style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
        >
          <polygon
            points={polygon.map(p => `${p.x},${p.y}`).join(' ')}
            fill="none"
            stroke="#ff6b9d"
            strokeWidth="3"
            opacity="0.8"
            filter="drop-shadow(0 0 20px #ff6b9d)"
          />
        </svg>

        {/* Mathematical equations floating */}
        {['sin(x)', 'cos(y)', 'tan(z)', 'π', '∞', '∑', '∆'].map((symbol, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: centerX + Math.cos((sceneFrame * 0.02 + i) * 2) * (radius + 80),
              top: centerY + Math.sin((sceneFrame * 0.02 + i) * 2) * (radius + 80),
              fontSize: 32,
              color: '#c77dff',
              fontFamily: 'serif',
              transform: 'translate(-50%, -50%)',
              opacity: 0.7 + Math.sin((sceneFrame + i * 10) * 0.1) * 0.3,
              textShadow: '0 0 15px #c77dff',
            }}
          >
            {symbol}
          </div>
        ))}
      </div>
    );
  };

  // Scene 4: Text particle explosion and reformation
  const TextParticleEffect: React.FC = () => {
    const words = ['CODE', 'CREATES', 'MAGIC'];
    const currentWord = Math.floor((sceneFrame / 25) % words.length);
    const wordProgress = (sceneFrame / 25) % 1;
    
    const word = words[currentWord];
    const letters = word.split('');
    
    const letterParticles = letters.flatMap((letter, letterIndex) => {
      return Array.from({length: 8}, (_, particleIndex) => {
        const totalIndex = letterIndex * 8 + particleIndex;
        const explosionProgress = Math.max(0, wordProgress * 2 - 1);
        const reformProgress = Math.max(0, (wordProgress - 0.5) * 2);
        
        // Explosion phase
        const explosionAngle = (totalIndex / (letters.length * 8)) * Math.PI * 2;
        const explosionRadius = explosionProgress * 200;
        
        // Target position for letter
        const targetX = width/2 + (letterIndex - letters.length/2) * 80;
        const targetY = height/2;
        
        // Current position
        const explosionX = targetX + Math.cos(explosionAngle) * explosionRadius;
        const explosionY = targetY + Math.sin(explosionAngle) * explosionRadius;
        
        const currentX = explosionX + (targetX - explosionX) * reformProgress;
        const currentY = explosionY + (targetY - explosionY) * reformProgress;
        
        return {
          x: currentX,
          y: currentY,
          letter,
          letterIndex,
          particleIndex,
          opacity: 0.7 + Math.sin((sceneFrame + totalIndex) * 0.2) * 0.3,
          size: 2 + Math.sin((sceneFrame + totalIndex) * 0.1) * 1,
          hue: (letterIndex * 60 + sceneFrame * 2) % 360,
        };
      });
    });

    return (
      <div style={{ position: 'absolute', width: '100%', height: '100%' }}>
        {letterParticles.map((particle, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: particle.x,
              top: particle.y,
              width: particle.size,
              height: particle.size,
              backgroundColor: `hsl(${particle.hue}, 70%, 60%)`,
              borderRadius: '50%',
              transform: 'translate(-50%, -50%)',
              opacity: particle.opacity,
              boxShadow: `0 0 ${particle.size * 3}px hsl(${particle.hue}, 70%, 60%)`,
            }}
          />
        ))}

        {/* Reformed letters */}
        {wordProgress > 0.5 && letters.map((letter, i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: width/2 + (i - letters.length/2) * 80,
              top: height/2,
              fontSize: 72,
              fontWeight: 700,
              color: `hsl(${i * 60 + sceneFrame * 2}, 70%, 70%)`,
              fontFamily: 'system-ui, sans-serif',
              transform: 'translate(-50%, -50%)',
              opacity: (wordProgress - 0.5) * 2,
              textShadow: `0 0 30px hsl(${i * 60}, 70%, 70%)`,
            }}
          >
            {letter}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#0a0a0f',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Background gradient that shifts with scenes */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          background: `radial-gradient(circle at center, 
            hsla(${currentScene * 60 + 180}, 50%, 10%, 0.3) 0%, 
            transparent 70%
          )`,
        }}
      />

      {/* Scene 1: Bracket Cube */}
      <div style={{ opacity: sceneOpacity(0) }}>
        <BracketCube />
      </div>

      {/* Scene 2: Matrix Bar Chart */}
      <div style={{ opacity: sceneOpacity(1) }}>
        <MatrixBarChart />
      </div>

      {/* Scene 3: Geometric Math */}
      <div style={{ opacity: sceneOpacity(2) }}>
        <GeometricMath />
      </div>

      {/* Scene 4: Text Particle Effect */}
      <div style={{ opacity: sceneOpacity(3) }}>
        <TextParticleEffect />
      </div>

      {/* Scene transition effect */}
      {sceneFrame > 65 && sceneFrame < 75 && (
        <div
          style={{
            position: 'absolute',
            width: '100%',
            height: '100%',
            background: 'radial-gradient(circle at center, transparent 30%, rgba(10, 10, 15, 0.8) 70%)',
            opacity: interpolate(sceneFrame, [65, 75], [0, 1]),
          }}
        />
      )}
    </div>
  );
};

export default TheReveal;