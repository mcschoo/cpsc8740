# 🎵 Mood-to-Music Generator

An AI-powered web application that transforms your emotions into beautiful soundscapes using emotion detection and real-time music generation.

## 🌟 Features

- **Real-time Emotion Detection**: Uses OpenAI GPT-4 to analyze text input and detect emotional states
- **Dynamic Music Generation**: Creates unique soundscapes using the Web Audio API based on your mood
- **Interactive Visualizations**: Beautiful animated visualizations that respond to the music and emotion
- **Save & Share**: Save your favorite soundscapes and share them with others
- **Export Functionality**: Export soundscapes as JSON files
- **Responsive Design**: Beautiful, modern UI built with Tailwind CSS

## 🎭 Supported Emotions

- Happy
- Sad
- Anxious
- Calm
- Energetic
- Melancholic
- Angry
- Peaceful

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- OpenAI API key

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Setup:**
   The `.env.local` file has already been created with your OpenAI API key.

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎹 How to Use

1. **Express Your Mood**: Type or speak about how you're feeling in the text area
2. **Generate Soundscape**: Click "Generate Soundscape" to analyze your emotions
3. **Experience the Music**: Listen to the AI-generated music and watch the visualization
4. **Control Playback**: Use the play/pause button and volume slider
5. **Save Your Favorite**: Save soundscapes you like for later playback
6. **Share**: Export or share your emotional soundscapes

## 🎨 Technical Architecture

### Frontend
- **Framework**: Next.js 16 (React 19)
- **Styling**: Tailwind CSS 4
- **Icons**: Lucide React
- **Audio**: Web Audio API

### Backend
- **API Routes**: Next.js API routes
- **AI**: OpenAI GPT-4o-mini for emotion analysis
- **Audio Synthesis**: Custom Web Audio API engine

### Key Components

- **MoodAnalyzer**: Handles text input and emotion analysis
- **Visualizer**: Creates animated visualizations based on music parameters
- **AudioEngine**: Generates music using Web Audio API
- **SavedSoundscapes**: Manages saved soundscapes with localStorage

## 🎼 Music Generation Algorithm

The audio engine creates music by:

1. **Base Frequency Mapping**: Maps emotional brightness to fundamental frequencies
2. **Scale Generation**: Creates major or minor scales based on mood
3. **Layered Synthesis**:
   - Ambient pad with sine waves
   - Melodic elements with rhythm
   - Bass line for intensity
   - Atmospheric effects (noise, shimmer)
4. **Parameter Mapping**:
   - Tempo: 60-180 BPM based on energy
   - Key: Major/minor based on valence
   - Complexity: Number of voices and harmonics
   - Brightness: Filter cutoff and timbre

## 🔧 Configuration

The music parameters are automatically determined by AI but include:

- **Emotion**: Primary detected emotion
- **Intensity**: 0-100 (strength of emotion)
- **Tempo**: BPM (beats per minute)
- **Key**: Major or minor tonality
- **Complexity**: Musical sophistication (1-5)
- **Brightness**: Tonal brightness (0-100)

## 📱 Browser Compatibility

Works best in modern browsers with Web Audio API support:
- Chrome/Edge 89+
- Firefox 88+
- Safari 14+

## 🎯 Future Enhancements

- Voice input for emotion detection
- Integration with Spotify/Apple Music
- MIDI export functionality
- Collaborative mood playlists
- Advanced music theory algorithms
- Machine learning for personalized soundscapes

## 🛠️ Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📝 License

This project is built for educational purposes as part of CPSC 8740.

## 🙏 Acknowledgments

- OpenAI for GPT-4 emotion analysis
- Web Audio API for music synthesis
- Next.js team for the amazing framework
- Tailwind CSS for beautiful styling

---

Made with ❤️ and 🎵 | Powered by AI
