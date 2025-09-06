# Bill Prin - AI Engineering | Remotion Video Project

A professional Remotion video project for the "Bill Prin - AI Engineering" YouTube channel, featuring modern animations and AI-themed content.

## 🎬 Video Components

This project includes 5 animated video components:

1. **TitleCard** - Animated title reveal with "Bill Prin - AI Engineering" branding
2. **CodeTyping** - Terminal-style code typing animation showing AI development workflow
3. **BeforeAfter** - Comparison slide with wipe transition (5 hours → 5 minutes with Claude Code)
4. **LowerThird** - Professional caption overlay component
5. **OutroCard** - Subscribe call-to-action with animated button

Each composition is 4 seconds (120 frames at 30fps) with modern dark theme styling inspired by GitHub Dark Mode and VS Code.

## 🚀 Quick Start

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone and install dependencies:**
   ```bash
   npm install
   ```

2. **Start the preview server:**
   ```bash
   npm start
   ```

3. **Open your browser:**
   Navigate to `http://localhost:3000` to see the Remotion Studio

## 🎥 Available Compositions

In the Remotion Studio, you'll see these compositions:

- **TitleCard** - Main branding animation
- **CodeTyping** - AI coding demo
- **BeforeAfter** - Efficiency comparison  
- **LowerThird** - Caption overlay
- **OutroCard** - Subscribe animation
- **FullSequence** - All components in sequence

## 🎨 Design Features

- **Modern Color Palette**: Dark backgrounds (#0d1117, #0f0f23) with bright accents (#58a6ff, #a855f7, #f59e0b)
- **Smooth Animations**: Spring-based animations with professional easing
- **Typography**: System fonts with gradient text effects
- **Visual Effects**: Glowing borders, particle animations, backdrop blur
- **Professional Layout**: Carefully spaced elements with proper visual hierarchy

## 🔧 Scripts

```bash
# Development
npm start                    # Start preview server
npm run build               # Build the project

# Rendering Individual Compositions
npm run render-title        # Render title card
npm run render-code         # Render code typing animation
npm run render-comparison   # Render before/after comparison
npm run render-lower-third  # Render lower third
npm run render-outro        # Render outro card
npm run render-all          # Render all compositions

# Render custom composition
npx remotion render Root [CompositionId] output.mp4
```

## 📁 Project Structure

```
src/
├── components/
│   ├── TitleCard.tsx       # Animated title card
│   ├── CodeTyping.tsx      # Terminal typing animation
│   ├── BeforeAfter.tsx     # Before/after comparison
│   ├── LowerThird.tsx      # Caption component
│   └── OutroCard.tsx       # Subscribe animation
├── Root.tsx                # Main compositions config
└── index.ts                # Entry point

out/                        # Rendered videos output
```

## 🎬 Customization

### LowerThird Component Props

The LowerThird component accepts customizable props:

```typescript
<LowerThird 
  title="Your Title"
  subtitle="Your Subtitle" 
  description="Your description text"
/>
```

### Animation Timing

Adjust animation timing in each component by modifying:
- `spring()` configurations for easing
- `interpolate()` ranges for timing
- `durationInFrames` in Root.tsx

### Colors and Styling

Update the color scheme by modifying:
- Background colors: `#0d1117`, `#0f0f23`
- Accent colors: `#58a6ff`, `#a855f7`, `#f59e0b`
- Text colors: `#f0f6fc`, `#cdd6f4`

## 📋 Video Specifications

- **Resolution**: 1920x1080 (Full HD)
- **Frame Rate**: 30 FPS
- **Duration**: 4 seconds per composition
- **Format**: MP4 (when rendered)

## 🔧 Advanced Usage

### Custom Render Settings

```bash
# Render with custom settings
npx remotion render Root TitleCard out/custom.mp4 \
  --width=1920 \
  --height=1080 \
  --fps=60
```

### Environment Configuration

Create `.env` file for custom settings:
```
REMOTION_GL=swiftshader
```

## 🎯 Use Cases

Perfect for:
- YouTube video intros/outros
- Social media content
- Course introductions
- Tech presentation slides
- AI/coding channel branding

## 📝 Notes

- All animations use spring physics for natural motion
- Components are fully responsive to different aspect ratios
- Code is TypeScript for better development experience
- Follows Remotion best practices for performance

## 🤝 Contributing

Feel free to customize these components for your own projects! The animations are designed to be modular and reusable.

## 📺 Bill Prin - AI Engineering

Subscribe to the channel for more AI engineering content, tutorials, and tool reviews!

---

**Built with Remotion 4.0 + TypeScript + Modern Animations**