import {interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

const TheProof: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  // Animation phases
  const codeAppearSpring = spring({
    frame,
    fps,
    config: { damping: 100, stiffness: 200, mass: 0.5 },
    durationInFrames: 60,
  });

  const zoomSpring = spring({
    frame: frame - 80,
    fps,
    config: { damping: 150, stiffness: 100, mass: 1.2 },
    durationInFrames: 120,
  });

  const recursionSpring = spring({
    frame: frame - 200,
    fps,
    config: { damping: 80, stiffness: 180, mass: 0.8 },
    durationInFrames: 80,
  });

  // Line counter animation
  const lineCount = Math.min(Math.floor(frame * 0.3), 47);
  const counterOpacity = interpolate(frame, [20, 40], [0, 1]);

  // The actual Remotion code that creates this component
  const remotionCode = [
    'import {useCurrentFrame, useVideoConfig} from \'remotion\';',
    '',
    'const TheProof: React.FC = () => {',
    '  const frame = useCurrentFrame();',
    '  const {width, height} = useVideoConfig();',
    '',
    '  return (',
    '    <div style={{',
    '      width,',
    '      height,',
    '      backgroundColor: \'#0a0a0f\',',
    '      position: \'relative\',',
    '    }}>',
    '      {/* Meta visualization */}',
    '      <div style={{',
    '        transform: `scale(${zoomLevel})`,',
    '        opacity: recursionOpacity,',
    '      }}>',
    '        {/* Infinite recursion effect */}',
    '        <PreviewWindow />',
    '      </div>',
    '    </div>',
    '  );',
    '};',
    '',
    'export default TheProof;'
  ];

  // Calculate zoom into preview window - much gentler zoom
  const zoomLevel = 1 + (zoomSpring * 2.5); // Zoom from 1x to 3.5x
  const zoomCenterX = width * 0.75; // Preview window position
  const zoomCenterY = height * 0.4;

  // Camera position based on zoom - keep content visible
  const cameraX = interpolate(zoomSpring, [0, 1], [0, (width/2 - zoomCenterX) * (zoomLevel - 1)]);
  const cameraY = interpolate(zoomSpring, [0, 1], [0, (height/2 - zoomCenterY) * (zoomLevel - 1)]);

  // Recursion depth
  const maxDepth = Math.floor(interpolate(frame, [200, 280], [1, 5]));

  // Code editor typing effect
  const getVisibleCode = () => {
    const totalChars = remotionCode.join('\n').length;
    const typedChars = Math.floor(frame * 2);
    let currentChars = 0;
    
    return remotionCode.map(line => {
      const lineStart = currentChars;
      const lineEnd = currentChars + line.length + 1; // +1 for newline
      currentChars = lineEnd;
      
      if (typedChars <= lineStart) return '';
      if (typedChars >= lineEnd) return line;
      return line.substring(0, typedChars - lineStart);
    });
  };

  const visibleCode = getVisibleCode();

  // Recursive preview window component
  const PreviewWindow: React.FC<{depth?: number}> = ({depth = 0}) => {
    if (depth >= maxDepth) return null;
    
    const scale = Math.pow(0.7, depth);
    const recursionOffset = depth * 20;
    
    return (
      <div
        style={{
          position: 'absolute',
          right: 40 + recursionOffset,
          top: 100 + recursionOffset,
          width: 400 * scale,
          height: 250 * scale,
          backgroundColor: '#1e1e2e',
          borderRadius: 8,
          border: '2px solid #585b70',
          overflow: 'hidden',
          boxShadow: `0 8px 32px rgba(0, 0, 0, 0.6)`,
          opacity: depth === 0 ? 1 : interpolate(recursionSpring, [0, 1], [0, 0.8]),
          zIndex: 10 - depth, // Ensure proper layering
        }}
      >
        {/* Preview window header */}
        <div
          style={{
            height: 32 * scale,
            backgroundColor: '#181825',
            borderBottom: '1px solid #313244',
            display: 'flex',
            alignItems: 'center',
            padding: `0 ${12 * scale}px`,
            gap: 4 * scale,
          }}
        >
          <div style={{ width: 8 * scale, height: 8 * scale, backgroundColor: '#f38ba8', borderRadius: '50%' }} />
          <div style={{ width: 8 * scale, height: 8 * scale, backgroundColor: '#f9e2af', borderRadius: '50%' }} />
          <div style={{ width: 8 * scale, height: 8 * scale, backgroundColor: '#a6e3a1', borderRadius: '50%' }} />
          <span style={{ 
            marginLeft: 8 * scale, 
            fontSize: 10 * scale, 
            color: '#cdd6f4',
            fontFamily: 'system-ui, sans-serif'
          }}>
            Remotion Preview
          </span>
        </div>

        {/* Preview content - mini version of the current video */}
        <div
          style={{
            flex: 1,
            backgroundColor: '#0a0a0f',
            position: 'relative',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {/* Meta visual representation */}
          <div
            style={{
              fontSize: 24 * scale,
              color: '#00d4ff',
              fontWeight: 700,
              opacity: 0.8,
            }}
          >
            THE PROOF
          </div>
          
          {/* Recursive preview windows */}
          {frame > 200 && <PreviewWindow depth={depth + 1} />}
          
          {/* Glowing particles in preview */}
          {Array.from({length: 6}).map((_, i) => (
            <div
              key={i}
              style={{
                position: 'absolute',
                left: `${20 + i * 12}%`,
                top: `${30 + (i % 2) * 40}%`,
                width: 2 * scale,
                height: 2 * scale,
                backgroundColor: i % 2 === 0 ? '#ff6b9d' : '#c77dff',
                borderRadius: '50%',
                opacity: 0.6 + Math.sin((frame + i * 10) * 0.1) * 0.4,
              }}
            />
          ))}
        </div>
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
      {/* Main content container with zoom transform */}
      <div
        style={{
          width: '100%',
          height: '100%',
          position: 'relative',
          transform: frame > 80 ? `scale(${zoomLevel}) translate(${cameraX/zoomLevel}px, ${cameraY/zoomLevel}px)` : 'none',
          transformOrigin: `${zoomCenterX}px ${zoomCenterY}px`,
          transition: 'none',
        }}
      >
      {/* Background grid */}
      <div
        style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          backgroundImage: `
            linear-gradient(rgba(88, 91, 112, 0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(88, 91, 112, 0.1) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
          opacity: 0.3,
        }}
      />

      {/* Code editor */}
      <div
        style={{
          position: 'absolute',
          left: 40,
          top: 40,
          width: width * 0.55,
          height: height * 0.85,
          backgroundColor: '#1e1e2e',
          borderRadius: 12,
          border: '1px solid #313244',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          opacity: codeAppearSpring,
          transform: `scale(${0.8 + codeAppearSpring * 0.2})`,
        }}
      >
        {/* Editor header */}
        <div
          style={{
            height: 40,
            backgroundColor: '#181825',
            borderBottom: '1px solid #313244',
            display: 'flex',
            alignItems: 'center',
            padding: '0 20px',
            gap: 8,
          }}
        >
          <div style={{ width: 12, height: 12, backgroundColor: '#f38ba8', borderRadius: '50%' }} />
          <div style={{ width: 12, height: 12, backgroundColor: '#f9e2af', borderRadius: '50%' }} />
          <div style={{ width: 12, height: 12, backgroundColor: '#a6e3a1', borderRadius: '50%' }} />
          <span style={{ 
            marginLeft: 16, 
            fontSize: 14, 
            color: '#cdd6f4',
            fontFamily: 'system-ui, sans-serif'
          }}>
            TheProof.tsx
          </span>
        </div>

        {/* Code content */}
        <div
          style={{
            flex: 1,
            padding: 24,
            fontFamily: 'Monaco, Menlo, "SF Mono", Consolas, monospace',
            fontSize: 14,
            lineHeight: 1.6,
            overflow: 'auto',
          }}
        >
          {visibleCode.map((line, index) => (
            <div key={index} style={{ minHeight: 22.4 }}>
              <span
                style={{
                  color: '#6e7681',
                  marginRight: 16,
                  userSelect: 'none',
                  display: 'inline-block',
                  width: 24,
                  textAlign: 'right',
                }}
              >
                {line ? index + 1 : ''}
              </span>
              <span style={{ color: getSyntaxColor(line) }}>
                {line}
              </span>
            </div>
          ))}
          
          {/* Blinking cursor */}
          <span
            style={{
              backgroundColor: '#58a6ff',
              width: 2,
              height: 18,
              display: 'inline-block',
              opacity: Math.sin(frame * 0.3) > 0 ? 1 : 0,
              marginLeft: 2,
            }}
          />
        </div>
      </div>

      {/* Line counter */}
      <div
        style={{
          position: 'absolute',
          top: 40,
          right: 460,
          background: 'rgba(0, 212, 255, 0.1)',
          border: '2px solid #00d4ff',
          borderRadius: 8,
          padding: '12px 20px',
          opacity: counterOpacity,
        }}
      >
        <div style={{ 
          fontSize: 24, 
          fontWeight: 700, 
          color: '#00d4ff',
          fontFamily: 'Monaco, monospace'
        }}>
          Lines of Code: {lineCount}
        </div>
      </div>

      {/* Preview window */}
      <PreviewWindow />

      {/* Zoom indicator */}
      {frame > 80 && (
        <div
          style={{
            position: 'absolute',
            bottom: 40,
            left: 40,
            background: 'rgba(255, 107, 157, 0.1)',
            border: '2px solid #ff6b9d',
            borderRadius: 8,
            padding: '8px 16px',
            opacity: interpolate(frame, [80, 100], [0, 1]),
          }}
        >
          <div style={{ 
            fontSize: 18, 
            fontWeight: 600, 
            color: '#ff6b9d',
            fontFamily: 'system-ui, sans-serif'
          }}>
            Zoom: {Math.round(zoomLevel * 100)}%
          </div>
        </div>
      )}

      {/* Meta text overlay */}
      {frame > 250 && (
        <div
          style={{
            position: 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            fontSize: 48,
            fontWeight: 700,
            color: '#c77dff',
            textAlign: 'center',
            opacity: interpolate(frame, [250, 270], [0, 0.8]),
            textShadow: '0 0 30px rgba(199, 125, 255, 0.8)',
            pointerEvents: 'none',
          }}
        >
          THIS VIDEO<br/>IS THE CODE<br/>IS THE VIDEO
        </div>
      )}

      {/* Infinite symbol */}
      {frame > 280 && (
        <div
          style={{
            position: 'absolute',
            bottom: height * 0.2,
            right: width * 0.2,
            fontSize: 72,
            color: '#00d4ff',
            opacity: interpolate(frame, [280, 300], [0, 1]),
            transform: `rotate(${(frame - 280) * 2}deg)`,
          }}
        >
          ∞
        </div>
      )}
      
      </div> {/* Close main content container */}
    </div>
  );
};

// Syntax highlighting helper
const getSyntaxColor = (text: string): string => {
  if (text.includes('import ') || text.includes('export ')) return '#ff7b72';
  if (text.includes('const ') || text.includes('return ')) return '#ff7b72';
  if (text.includes('React.FC') || text.includes('useCurrentFrame')) return '#79c0ff';
  if (text.includes("'") || text.includes('"') || text.includes('`')) return '#a5c261';
  if (text.includes('//')) return '#8b949e';
  if (text.includes('{') || text.includes('}')) return '#c77dff';
  if (text.includes('width') || text.includes('height') || text.includes('frame')) return '#ffa657';
  return '#f0f6fc';
};

export default TheProof;