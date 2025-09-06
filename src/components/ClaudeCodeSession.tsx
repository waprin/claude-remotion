import {interpolate, useCurrentFrame, useVideoConfig} from 'remotion';
import React from 'react';

const ClaudeCodeSession: React.FC = () => {
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();

  // Terminal session content with realistic timing
  const terminalContent = [
    { text: '$ claude-code', delay: 0, type: 'command' },
    { text: '', delay: 10, type: 'empty' },
    { text: 'Create a React component for user authentication', delay: 15, type: 'user-input' },
    { text: '', delay: 35, type: 'empty' },
    { text: "I'll create a user authentication component for you.", delay: 40, type: 'claude-response' },
    { text: '', delay: 45, type: 'empty' },
    { text: 'import React, { useState } from \'react\';', delay: 50, type: 'code' },
    { text: 'import { User, Lock, Mail } from \'lucide-react\';', delay: 52, type: 'code' },
    { text: '', delay: 54, type: 'empty' },
    { text: 'const AuthComponent: React.FC = () => {', delay: 56, type: 'code' },
    { text: '  const [email, setEmail] = useState(\'\');', delay: 58, type: 'code' },
    { text: '  const [password, setPassword] = useState(\'\');', delay: 60, type: 'code' },
  ];

  // Calculate which lines should be visible based on frame
  const getVisibleLines = () => {
    return terminalContent.filter(line => frame >= line.delay);
  };

  // Get current typing line
  const getCurrentTypingLine = () => {
    const nextLine = terminalContent.find(line => 
      line.delay <= frame && 
      frame < line.delay + (line.text.length * 0.8) + 2
    );
    return nextLine;
  };

  const visibleLines = getVisibleLines();
  const typingLine = getCurrentTypingLine();

  // Calculate partial text for typing effect
  const getPartialText = (line: typeof terminalContent[0]) => {
    if (!typingLine || typingLine !== line) return line.text;
    
    const typingProgress = frame - line.delay;
    const charsToShow = Math.floor(typingProgress * 1.25); // Typing speed
    return line.text.substring(0, Math.min(charsToShow, line.text.length));
  };

  // Cursor blink
  const cursorOpacity = Math.sin(frame * 0.3) > 0 ? 1 : 0;
  
  // Show cursor only on the actively typing line
  const showCursor = typingLine && frame >= typingLine.delay;
  const cursorLine = typingLine;

  // Get line color based on type
  const getLineColor = (type: string) => {
    switch (type) {
      case 'command': return '#a6e3a1'; // Green for commands
      case 'user-input': return '#74c7ec'; // Blue for user input  
      case 'claude-response': return '#f9e2af'; // Yellow for Claude responses
      case 'code': return '#cba6f7'; // Purple for code
      default: return '#cdd6f4'; // Default text
    }
  };

  return (
    <div
      style={{
        width,
        height,
        backgroundColor: '#1e1e2e',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: 'Monaco, Menlo, "SF Mono", Consolas, monospace',
        overflow: 'hidden',
      }}
    >
      {/* Terminal window */}
      <div
        style={{
          width: width * 0.9,
          height: height * 0.8,
          backgroundColor: '#181825',
          borderRadius: 8,
          border: '1px solid #313244',
          boxShadow: '0 8px 32px rgba(0, 0, 0, 0.4)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
        }}
      >
        {/* Terminal header */}
        <div
          style={{
            height: 32,
            backgroundColor: '#11111b',
            borderBottom: '1px solid #313244',
            display: 'flex',
            alignItems: 'center',
            padding: '0 12px',
            gap: 6,
          }}
        >
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#f38ba8' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#f9e2af' }} />
          <div style={{ width: 10, height: 10, borderRadius: '50%', backgroundColor: '#a6e3a1' }} />
          <div
            style={{
              marginLeft: 12,
              fontSize: 11,
              color: '#6c7086',
              fontWeight: 500,
            }}
          >
            Claude Code Terminal
          </div>
        </div>

        {/* Terminal content */}
        <div
          style={{
            flex: 1,
            padding: 16,
            fontSize: 14,
            lineHeight: 1.5,
            overflow: 'hidden',
          }}
        >
          {visibleLines.map((line, index) => {
            const isCurrentlyTyping = typingLine === line;
            const displayText = getPartialText(line);
            const color = getLineColor(line.type);
            
            return (
              <div
                key={index}
                style={{
                  color,
                  marginBottom: line.type === 'empty' ? 4 : 2,
                  position: 'relative',
                  minHeight: line.type === 'empty' ? 14 : 'auto',
                }}
              >
                {line.type === 'command' && (
                  <span style={{ color: '#a6e3a1', marginRight: 4 }}>$</span>
                )}
                {line.type === 'user-input' && (
                  <span style={{ color: '#6c7086', marginRight: 4 }}>→</span>
                )}
                {line.type === 'claude-response' && (
                  <span style={{ color: '#cba6f7', marginRight: 4 }}>Claude:</span>
                )}
                
                {displayText}
                
                {/* Blinking cursor */}
                {isCurrentlyTyping && showCursor && (
                  <span
                    style={{
                      backgroundColor: '#f38ba8',
                      width: 8,
                      height: 16,
                      display: 'inline-block',
                      marginLeft: 1,
                      opacity: cursorOpacity,
                    }}
                  />
                )}
              </div>
            );
          })}

          {/* Final cursor when done typing */}
          {frame >= 60 && !typingLine && (
            <div style={{ color: '#a6e3a1', position: 'relative' }}>
              $ 
              <span
                style={{
                  backgroundColor: '#f38ba8',
                  width: 8,
                  height: 16,
                  display: 'inline-block',
                  marginLeft: 4,
                  opacity: cursorOpacity,
                }}
              />
            </div>
          )}
        </div>
      </div>

      {/* Subtle background particles */}
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            width: 2,
            height: 2,
            backgroundColor: '#585b70',
            borderRadius: '50%',
            left: `${20 + i * 20}%`,
            top: `${30 + (i % 2) * 40}%`,
            opacity: 0.3,
            transform: `translateY(${Math.sin((frame * 0.05 + i) * 2) * 5}px)`,
          }}
        />
      ))}
    </div>
  );
};

export default ClaudeCodeSession;