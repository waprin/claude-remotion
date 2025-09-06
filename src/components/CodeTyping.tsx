import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

const CodeTyping: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, width, height} = useVideoConfig();

  const codeLines = [
    '$ claude-code --help',
    '',
    '✨ Claude Code CLI initialized',
    'Creating AI-powered video...',
    '',
    'function createVideo() {',
    '  const magic = useClaude();',
    '  return magic.render();',
    '}',
    '',
    '🎬 Video generated successfully!'
  ];

  // Calculate typing progress
  const totalChars = codeLines.join('').length;
  const typingDuration = 90; // frames
  const charsPerFrame = totalChars / typingDuration;
  const typedChars = Math.floor(frame * charsPerFrame);

  // Cursor blink animation
  const cursorOpacity = Math.sin(frame * 0.5) > 0 ? 1 : 0;

  // Build typed content
  let currentChars = 0;
  const displayLines = codeLines.map((line) => {
    const lineStart = currentChars;
    const lineEnd = currentChars + line.length;
    currentChars = lineEnd;

    if (typedChars <= lineStart) return '';
    if (typedChars >= lineEnd) return line;
    return line.substring(0, typedChars - lineStart);
  });

  // Terminal window animation
  const windowScale = interpolate(frame, [0, 20], [0.8, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const windowOpacity = interpolate(frame, [0, 10], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#0f0f23',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Monaco, Menlo, monospace',
        overflow: 'hidden',
      }}
    >
      {/* Terminal window */}
      <div
        style={{
          width: width * 0.8,
          height: height * 0.7,
          backgroundColor: '#1e1e2e',
          borderRadius: 12,
          border: '1px solid #313244',
          boxShadow: '0 20px 40px rgba(0, 0, 0, 0.5)',
          transform: `scale(${windowScale})`,
          opacity: windowOpacity,
          overflow: 'hidden',
        }}
      >
        {/* Terminal header */}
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
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#f38ba8',
            }}
          />
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#f9e2af',
            }}
          />
          <div
            style={{
              width: 12,
              height: 12,
              borderRadius: '50%',
              backgroundColor: '#a6e3a1',
            }}
          />
          <div
            style={{
              marginLeft: 20,
              fontSize: 14,
              color: '#cdd6f4',
              fontWeight: 500,
            }}
          >
            Terminal - Bill Prin AI Engineering
          </div>
        </div>

        {/* Terminal content */}
        <div
          style={{
            padding: 20,
            height: 'calc(100% - 40px)',
            overflow: 'auto',
          }}
        >
          {displayLines.map((line, index) => {
            // Determine line color based on content
            let color = '#cdd6f4'; // Default text
            if (line.startsWith('$')) color = '#a6e3a1'; // Command
            if (line.startsWith('✨') || line.startsWith('🎬')) color = '#f9e2af'; // Success
            if (line.includes('function') || line.includes('const') || line.includes('return')) {
              color = '#cba6f7'; // Keywords
            }
            if (line.includes('useClaude') || line.includes('magic')) color = '#74c7ec'; // Special
            if (line.includes('Creating') || line.includes('Video')) color = '#fab387'; // Process

            const isCurrentLine = currentChars <= codeLines.slice(0, index + 1).join('').length;
            const showCursor = isCurrentLine && line === displayLines[index] && frame > 10;

            return (
              <div
                key={index}
                style={{
                  fontSize: 16,
                  lineHeight: 1.6,
                  color,
                  marginBottom: line === '' ? 8 : 0,
                  position: 'relative',
                }}
              >
                {line}
                {showCursor && (
                  <span
                    style={{
                      backgroundColor: '#f38ba8',
                      width: 2,
                      height: 20,
                      display: 'inline-block',
                      marginLeft: 2,
                      opacity: cursorOpacity,
                      animation: frame > typingDuration ? 'none' : undefined,
                    }}
                  />
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Floating particles for tech feel */}
      {Array.from({length: 8}).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: 3,
            height: 3,
            backgroundColor: '#74c7ec',
            borderRadius: '50%',
            left: `${10 + i * 10}%`,
            top: `${20 + (i % 2) * 60}%`,
            opacity: 0.4,
            transform: `translateY(${Math.sin((frame * 0.1 + i) * 0.5) * 10}px)`,
          }}
        />
      ))}
    </div>
  );
};

export default CodeTyping;