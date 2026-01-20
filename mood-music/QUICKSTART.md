# 🚀 Quick Start Guide

## Step 1: Install Dependencies

Open a terminal in the `mood-music` folder and run:

```bash
npm install
```

This will install:
- Next.js 16
- React 19
- OpenAI SDK
- Lucide React (icons)
- Tailwind CSS

## Step 2: Verify Environment

Your OpenAI API key is already configured in `.env.local`

## Step 3: Start the Development Server

```bash
npm run dev
```

## Step 4: Open the App

Visit [http://localhost:3000](http://localhost:3000) in your browser

## Step 5: Use the App

1. Type how you're feeling in the text box
2. Click "Generate Soundscape"
3. Enjoy your personalized music!

## 🎵 Example Inputs to Try

### Happy/Energetic:
> "I just got a promotion at work! I'm feeling amazing and full of energy. Everything seems possible today!"

### Calm/Peaceful:
> "Sitting by the lake watching the sunset. Everything feels peaceful and serene. Just breathing and being present."

### Melancholic/Sad:
> "Missing someone who moved away. Feeling nostalgic about old memories and wishing things were different."

### Anxious:
> "Big presentation tomorrow. My mind is racing with all the things that could go wrong. Can't stop thinking about it."

## 🔧 Troubleshooting

### If npm install fails:
```bash
# Try clearing npm cache
npm cache clean --force
npm install
```

### If the dev server won't start:
```bash
# Make sure port 3000 is available
# Or specify a different port:
npm run dev -- -p 3001
```

### If OpenAI API errors occur:
- Check that your API key in `.env.local` is valid
- Verify you have credits in your OpenAI account
- Check [https://platform.openai.com/account/usage](https://platform.openai.com/account/usage)

## 📚 Project Structure

```
mood-music/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── analyze-emotion/
│   │   │       └── route.ts          # OpenAI emotion analysis API
│   │   ├── page.tsx                  # Main app page
│   │   ├── layout.tsx                # App layout
│   │   └── globals.css               # Global styles
│   ├── components/
│   │   ├── MoodAnalyzer.tsx          # Text input & analysis
│   │   ├── Visualizer.tsx            # Music visualization
│   │   └── SavedSoundscapes.tsx      # Save/load functionality
│   └── lib/
│       └── audioEngine.ts            # Web Audio API music generator
├── .env.local                        # Environment variables (API key)
├── package.json                      # Dependencies
└── README.md                         # Full documentation
```

## 🎨 Key Features Explained

### Emotion Detection
- Uses OpenAI GPT-4o-mini to analyze your text
- Detects 8 primary emotions
- Generates music parameters automatically

### Music Generation
- Real-time synthesis using Web Audio API
- No external audio files needed
- Dynamic generation based on emotions

### Visualizations
- Canvas-based animations
- Different patterns for each emotion
- Responds to music parameters

### Saved Soundscapes
- Stored in browser localStorage
- Export as JSON
- Share functionality

---

Enjoy creating your emotional soundscapes! 🎵
