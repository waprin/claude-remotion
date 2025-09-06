import {Composition, useCurrentFrame, useVideoConfig} from 'remotion';
import TitleCard from './components/TitleCard';
import CodeTyping from './components/CodeTyping';
import BeforeAfter from './components/BeforeAfter';
import LowerThird from './components/LowerThird';
import OutroCard from './components/OutroCard';
import ClaudeCodeSession from './components/ClaudeCodeSession';
import OpeningHook from './components/OpeningHook';
import TheSurprise from './components/TheSurprise';
import TheReveal from './components/TheReveal';
import TheProof from './components/TheProof';

// Video configuration
export const VIDEO_WIDTH = 1920;
export const VIDEO_HEIGHT = 1080;
export const VIDEO_FPS = 30;

// Composition durations (in frames at 30fps)
export const OPENING_HOOK_DURATION = 150; // 5 seconds
export const THE_SURPRISE_DURATION = 150; // 5 seconds
export const THE_REVEAL_DURATION = 300; // 10 seconds
export const THE_PROOF_DURATION = 300; // 10 seconds
export const TITLE_DURATION = 120; // 4 seconds
export const CODE_DURATION = 120; // 4 seconds  
export const COMPARISON_DURATION = 120; // 4 seconds
export const LOWER_THIRD_DURATION = 120; // 4 seconds
export const OUTRO_DURATION = 120; // 4 seconds
export const CLAUDE_SESSION_DURATION = 60; // 2 seconds

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* Opening Sequence - First 30 seconds */}
      
      {/* OpeningHook - Code transforms to visuals */}
      <Composition
        id="OpeningHook"
        component={OpeningHook}
        durationInFrames={OPENING_HOOK_DURATION}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
        schema={{
          type: 'object',
          properties: {},
        }}
      />

      {/* TheSurprise - Split screen code to visual */}
      <Composition
        id="TheSurprise"
        component={TheSurprise}
        durationInFrames={THE_SURPRISE_DURATION}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
        schema={{
          type: 'object',
          properties: {},
        }}
      />

      {/* TheReveal - Impossible to film montage */}
      <Composition
        id="TheReveal"
        component={TheReveal}
        durationInFrames={THE_REVEAL_DURATION}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
        schema={{
          type: 'object',
          properties: {},
        }}
      />

      {/* TheProof - Meta recursion effect */}
      <Composition
        id="TheProof"
        component={TheProof}
        durationInFrames={THE_PROOF_DURATION}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
        schema={{
          type: 'object',
          properties: {},
        }}
      />

      {/* Original Components */}
      
      {/* Title Card Composition */}
      <Composition
        id="TitleCard"
        component={TitleCard}
        durationInFrames={TITLE_DURATION}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
        schema={{
          type: 'object',
          properties: {},
        }}
      />

      {/* Code Typing Animation */}
      <Composition
        id="CodeTyping"
        component={CodeTyping}
        durationInFrames={CODE_DURATION}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
        schema={{
          type: 'object',
          properties: {},
        }}
      />

      {/* Before/After Comparison */}
      <Composition
        id="BeforeAfter"
        component={BeforeAfter}
        durationInFrames={COMPARISON_DURATION}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
        schema={{
          type: 'object',
          properties: {},
        }}
      />

      {/* Lower Third Caption */}
      <Composition
        id="LowerThird"
        component={LowerThird}
        durationInFrames={LOWER_THIRD_DURATION}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{
          title: "Claude Code Demo",
          subtitle: "AI-Powered Video Creation",
          description: "Creating professional videos in minutes, not hours"
        }}
        schema={{
          type: 'object',
          properties: {
            title: {
              type: 'string',
              default: 'Claude Code Demo',
            },
            subtitle: {
              type: 'string',
              default: 'AI-Powered Video Creation',
            },
            description: {
              type: 'string',
              default: 'Creating professional videos in minutes, not hours',
            },
          },
        }}
      />

      {/* Outro Card with Subscribe */}
      <Composition
        id="OutroCard"
        component={OutroCard}
        durationInFrames={OUTRO_DURATION}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
        schema={{
          type: 'object',
          properties: {},
        }}
      />

      {/* Claude Code Session */}
      <Composition
        id="ClaudeCodeSession"
        component={ClaudeCodeSession}
        durationInFrames={CLAUDE_SESSION_DURATION}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
        schema={{
          type: 'object',
          properties: {},
        }}
      />

      {/* Full Opening Sequence - First 30 seconds combined */}
      <Composition
        id="OpeningSequence"
        component={() => {
          const frame = useCurrentFrame();
          
          if (frame < OPENING_HOOK_DURATION) {
            return <OpeningHook />;
          } else if (frame < OPENING_HOOK_DURATION + THE_SURPRISE_DURATION) {
            // Adjust frame to start from 0 for TheSurprise
            const adjustedFrame = frame - OPENING_HOOK_DURATION;
            return (
              <div style={{ position: 'relative' }}>
                <div style={{ position: 'absolute' }}>
                  <TheSurprise />
                </div>
              </div>
            );
          } else if (frame < OPENING_HOOK_DURATION + THE_SURPRISE_DURATION + THE_REVEAL_DURATION) {
            // Adjust frame for TheReveal
            const adjustedFrame = frame - OPENING_HOOK_DURATION - THE_SURPRISE_DURATION;
            return <TheReveal />;
          } else {
            // TheProof
            const adjustedFrame = frame - OPENING_HOOK_DURATION - THE_SURPRISE_DURATION - THE_REVEAL_DURATION;
            return <TheProof />;
          }
        }}
        durationInFrames={OPENING_HOOK_DURATION + THE_SURPRISE_DURATION + THE_REVEAL_DURATION + THE_PROOF_DURATION}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
        schema={{
          type: 'object',
          properties: {},
        }}
      />

      {/* Full Video Sequence - All compositions combined */}
      <Composition
        id="FullSequence"
        component={() => {
          const frame = useCurrentFrame();
          const {durationInFrames} = useVideoConfig();
          
          // Calculate which section should be showing based on frame
          const sectionDuration = durationInFrames / 5;
          const currentSection = Math.floor(frame / sectionDuration);
          
          const components = [TitleCard, CodeTyping, BeforeAfter, LowerThird, OutroCard];
          const CurrentComponent = components[Math.min(currentSection, components.length - 1)];
          
          return <CurrentComponent />;
        }}
        durationInFrames={TITLE_DURATION + CODE_DURATION + COMPARISON_DURATION + LOWER_THIRD_DURATION + OUTRO_DURATION}
        fps={VIDEO_FPS}
        width={VIDEO_WIDTH}
        height={VIDEO_HEIGHT}
        defaultProps={{}}
        schema={{
          type: 'object',
          properties: {},
        }}
      />
    </>
  );
};

// Required for Remotion to work
export default RemotionRoot;