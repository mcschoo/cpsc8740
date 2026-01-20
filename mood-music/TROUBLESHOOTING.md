# 🔧 Troubleshooting Guide

## Common Issues and Solutions

### 1. Installation Issues

#### Problem: `npm install` fails or hangs
**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json if they exist
rm -rf node_modules package-lock.json

# Try installing again
npm install

# Or use yarn instead
yarn install
```

#### Problem: "Cannot find module 'openai'"
**Solution:**
```bash
npm install openai --save
```

---

### 2. Development Server Issues

#### Problem: Port 3000 is already in use
**Solution:**
```bash
# Use a different port
npm run dev -- -p 3001

# Or find and kill the process using port 3000
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Mac/Linux:
lsof -ti:3000 | xargs kill
```

#### Problem: Server won't start
**Solutions:**
1. Check Node.js version (need 18+):
   ```bash
   node --version
   ```

2. Clear Next.js cache:
   ```bash
   rm -rf .next
   npm run dev
   ```

---

### 3. API/OpenAI Issues

#### Problem: "Failed to analyze emotion" error
**Possible Causes & Solutions:**

1. **Invalid API Key**
   - Check `.env.local` file exists in the `mood-music` folder
   - Verify the API key is correct
   - No spaces or quotes around the key
   - Format: `OPENAI_API_KEY=sk-proj-...`

2. **No OpenAI Credits**
   - Visit https://platform.openai.com/account/billing
   - Add payment method or credits
   - Check usage limits

3. **Network/Firewall**
   - Check internet connection
   - Disable VPN temporarily
   - Check firewall settings

4. **Rate Limiting**
   - Wait a few seconds between requests
   - OpenAI has rate limits on API calls

#### Problem: API key not being read
**Solutions:**
```bash
# Restart the dev server after adding .env.local
# Press Ctrl+C to stop, then:
npm run dev

# Verify environment variable is loaded
# Add this to route.ts temporarily:
console.log('API Key exists:', !!process.env.OPENAI_API_KEY);
```

---

### 4. Audio Issues

#### Problem: No sound plays
**Solutions:**

1. **Browser Audio Context**
   - Chrome/Edge: Click anywhere on page first (user gesture required)
   - Check browser console for errors
   - Try in incognito/private mode

2. **Volume Settings**
   - Check app volume slider (bottom of visualizer)
   - Check system volume
   - Check browser tab isn't muted

3. **Browser Compatibility**
   - Use Chrome, Edge, Firefox, or Safari (latest versions)
   - Web Audio API required
   - Check: https://caniuse.com/audio-api

#### Problem: Audio cuts out or glitches
**Solutions:**
- Close other tabs using audio
- Reduce browser extensions
- Lower audio complexity (try different emotions)
- Check CPU usage

---

### 5. Visualization Issues

#### Problem: Visualizations not showing
**Solutions:**

1. **Canvas Support**
   - Check browser supports Canvas API
   - Try different browser
   - Disable hardware acceleration if glitchy

2. **Performance**
   - Close other applications
   - Reduce browser zoom to 100%
   - Update graphics drivers

#### Problem: Animations are choppy
**Solutions:**
- Close background applications
- Reduce number of saved soundscapes
- Clear browser cache
- Try different emotion (some are more complex)

---

### 6. Save/Share Issues

#### Problem: Saved soundscapes disappear
**Possible Causes:**
- Browser cleared localStorage
- Different browser/incognito mode
- Browser privacy settings

**Solutions:**
```javascript
// Check localStorage in browser console:
localStorage.getItem('savedSoundscapes')

// Export important soundscapes as JSON files (backup)
```

#### Problem: Share button doesn't work
**Note:** Web Share API not supported in all browsers
**Solutions:**
- Try different browser (works best on mobile)
- Use Export button instead
- Manually copy soundscape details

#### Problem: Export downloads weird filename
**This is normal** - browsers may modify filenames
- File contains valid JSON data
- Can be imported back into app (future feature)

---

### 7. TypeScript/Build Errors

#### Problem: Type errors in IDE
**Solutions:**
```bash
# Rebuild TypeScript
npm run build

# Check tsconfig.json is present
# Restart TypeScript server in VS Code:
# Cmd/Ctrl + Shift + P > "TypeScript: Restart TS Server"
```

#### Problem: Build fails
**Solutions:**
```bash
# Clear .next folder
rm -rf .next

# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install

# Try building again
npm run build
```

---

### 8. UI/Styling Issues

#### Problem: Styles not loading
**Solutions:**
```bash
# Clear Tailwind cache
rm -rf .next

# Restart dev server
npm run dev
```

#### Problem: Dark mode not working
**Note:** Dark mode follows system preferences
- Change system theme
- Check `prefers-color-scheme` in browser DevTools

#### Problem: Layout broken on mobile
- This app is optimized for desktop/tablet
- Try landscape orientation
- Minimum width ~375px recommended

---

### 9. Performance Issues

#### Problem: App is slow/laggy
**Solutions:**

1. **Reduce Complexity**
   - Try calmer emotions (simpler synthesis)
   - Lower volume
   - Close other browser tabs

2. **Browser Optimization**
   - Update browser to latest version
   - Disable unnecessary extensions
   - Clear browser cache
   - Enable hardware acceleration

3. **System Resources**
   - Close other applications
   - Check CPU/RAM usage
   - Restart browser

---

### 10. Development Issues

#### Problem: Changes not appearing
**Solutions:**
```bash
# Hard refresh
# Windows/Linux: Ctrl + Shift + R
# Mac: Cmd + Shift + R

# Or clear cache and restart
rm -rf .next
npm run dev
```

#### Problem: Hot reload not working
**Solutions:**
- Save file again
- Check file is inside `src/` directory
- Restart dev server
- Check for syntax errors

---

## 🐛 Debugging Tips

### Enable Detailed Logging

1. **Check Browser Console** (F12 or Cmd+Option+I)
   - Look for errors (red text)
   - Check Network tab for API calls
   - Monitor Console for warnings

2. **Add Debug Logging**
   ```typescript
   // In components
   console.log('Current state:', { musicParams, isPlaying });
   
   // In API route
   console.log('Received text:', text);
   console.log('OpenAI response:', result);
   
   // In AudioEngine
   console.log('Generating soundscape:', params);
   ```

### Test API Separately

```bash
# Test emotion analysis API directly:
curl -X POST http://localhost:3000/api/analyze-emotion \
  -H "Content-Type: application/json" \
  -d '{"text":"I am feeling happy today!"}'
```

### Check Environment Variables

Create a test page at `src/app/test/page.tsx`:
```typescript
export default function Test() {
  return (
    <div>
      <h1>Environment Check</h1>
      <p>API Key exists: {process.env.OPENAI_API_KEY ? 'Yes' : 'No'}</p>
    </div>
  );
}
```

---

## 🆘 Still Having Issues?

### Verify Your Setup

1. ✅ Node.js 18+ installed: `node --version`
2. ✅ In correct directory: `cd mood-music`
3. ✅ Dependencies installed: Check for `node_modules/` folder
4. ✅ `.env.local` exists with API key
5. ✅ Dev server running: `npm run dev`
6. ✅ Browser on http://localhost:3000
7. ✅ Internet connection active
8. ✅ OpenAI account has credits

### Quick Reset (Nuclear Option)

```bash
# Stop dev server (Ctrl+C)

# Clear everything
rm -rf node_modules package-lock.json .next

# Reinstall
npm install

# Restart
npm run dev
```

### Check System Requirements

- **Node.js**: 18.0.0 or higher
- **npm**: 8.0.0 or higher
- **Browser**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **RAM**: 4GB minimum
- **Internet**: Active connection required for API calls

---

## 📞 Getting Help

If you're still stuck:

1. **Check the error message** carefully
2. **Search the error** on Google/Stack Overflow
3. **Check OpenAI status**: https://status.openai.com
4. **Review the code** in similar working projects
5. **Try a different browser** or device

---

**Most common fix**: Restart the dev server! 🔄

Many issues are resolved by simply stopping (Ctrl+C) and restarting (`npm run dev`).
