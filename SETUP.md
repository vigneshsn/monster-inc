# Monster Math - Web Application

This is a fun, interactive math learning application for young children (6+ years old).

## Features

✨ **Interactive Monster Character** - Click on the monster to start math challenges
🎨 **Colorful Graphics** - Engaging visual design using PixiJS
📊 **Multiple Difficulty Levels**:
  - **Easy**: Basic addition, subtraction, multiplication (numbers 1-10)
  - **Medium**: Advanced operations with larger numbers, division, and fractions
  - **Hard**: Complex calculations, mixed operations, geometry, fraction addition

🏆 **Reward System** - Earn points and level up
📈 **Progress Tracking** - Keep track of points and level
🔊 **Voice Feedback** - Text-to-speech audio that cheers for correct answers and encourages on wrong answers

## How to Run

### Option 1: Using Python (Recommended for macOS)

```bash
# Navigate to the application directory
cd /Users/vignesh.sattanathan/playground/monster-inc

# Start a simple HTTP server
python3 -m http.server 8000
```

Then open your browser and go to: `http://localhost:8000`

### Option 2: Using Node.js

If you have Node.js installed:

```bash
# Install http-server globally (if not already installed)
npm install -g http-server

# Run the server
http-server
```

### Option 3: Direct File Access

Simply open `index.html` directly in your web browser.

## How to Play

1. Click the **"Start Game"** button or select a difficulty level
2. Click on the **Monster character** to receive a math problem
3. Type your answer in the input field
4. Press **"Check Answer"** or press **Enter**
5. The monster will celebrate if you're correct or encourage you to try again
6. The application will **speak encouraging words** for feedback (Voice can be toggled with the 🔊 button)
7. Earn 10 points for each correct answer
8. Level up as you progress!

## Voice Feedback Feature

### Overview
The Monster Math application includes a built-in voice feedback system using the browser's Web Speech API (Text-to-Speech).

### What It Does
- **Success Cheers** (on correct answers):
  - "Excellent! You got it right!"
  - "Fantastic job! Way to go!"
  - "Wonderful! Keep it up!"
  - "Amazing! You're doing great!"
  - "Incredible! Super smart!"
  - "Perfect! That's correct!"
  - And more!

- **Encouragement** (on incorrect answers):
  - "Not quite right, but keep trying!"
  - "Good effort! Try again!"
  - "Close one! You can do it!"
  - "Don't give up! Try once more!"
  - "Let's try again! You've got this!"
  - "Almost there! Give it another shot!"

### Voice Control
- **🔊 Voice ON**: Click the button in the top-right corner to enable/disable voice feedback
- The button toggles between:
  - 🔊 Voice ON (orange button) - Voice enabled
  - 🔇 Voice OFF (gray button) - Voice disabled

### Browser Compatibility
Voice feedback works on all modern browsers that support the Web Speech API:
- Chrome ✅
- Firefox ✅
- Safari ✅
- Edge ✅

## Technologies Used

- **HTML5** - Page structure
- **CSS3** - Styling with animations and gradients
- **JavaScript** - Game logic and interactivity
- **PixiJS** - Graphics rendering for the monster character
- **Web Speech API** - Text-to-speech voice feedback

## File Structure

```
monster-inc/
├── index.html       # Main HTML file
├── styles.css       # Styling and animations
├── app.js          # Game logic and PixiJS implementation
├── README.MD       # Project requirements
└── SETUP.md        # This file
```

## Customization

You can easily customize the application by editing:

- **Colors**: Modify the CSS variables in `styles.css`
- **Math Problems**: Add more problem generators in the `problemGenerator` object in `app.js`
- **Monster Design**: Customize the monster in the `MonsterCharacter.draw()` method
- **Points System**: Change point values in the `checkAnswer()` function
- **Voice Messages**: Modify the arrays in `voiceModule.playSuccessCheer()` and `voiceModule.playWrongAnswer()`

### Customizing Voice Messages

Edit the arrays in `app.js`:

```javascript
const cheerMessages = [
    "Excellent! You got it right!",
    // Add your own messages here
];

const encouragingMessages = [
    "Not quite right, but keep trying!",
    // Add your own messages here
];
```

### Adjusting Voice Settings

In the `voiceModule.speak()` function, you can adjust:
- `utterance.pitch` - Voice pitch (1.0 = normal, higher = more high-pitched)
- `utterance.rate` - Speech rate (1.0 = normal, higher = faster)
- `utterance.volume` - Volume (0.0 to 1.0)

## Browser Compatibility

Works on all modern browsers including:
- Chrome
- Firefox
- Safari
- Edge

## Tips for Parents

- Start with "Easy" mode for ages 4-6
- Progress to "Medium" mode around ages 6-8
- "Hard" mode is suitable for ages 8+
- The voice feedback helps reinforce learning through positive audio cues
- You can toggle voice on/off based on your preference
- Encourage your child to solve problems independently
- The reward system helps motivate learning through positive feedback

Enjoy learning math with your daughter! 🎮📚🔊


