# 🎵 Music Player

A sleek, modern web-based music player with an intuitive interface and rich features for an enhanced listening experience.

## 📋 Overview

Music Player is a responsive, feature-rich audio player built with vanilla HTML, CSS, and JavaScript. It provides a smooth and visually appealing interface with dynamic backgrounds that adapt to the currently playing track. Perfect for web developers looking for a customizable music player solution or music enthusiasts who want to enjoy their playlists.

## ✨ Features

- **Play/Pause Controls** – Easily control music playback with dedicated play and pause buttons
- **Track Navigation** – Skip to previous or next tracks in your playlist
- **Shuffle Mode** – Randomize playback order for variety
- **Repeat Modes** – Loop all tracks or repeat the current track
- **Autoplay** – Automatically play the next track when the current one ends
- **Volume Control** – Adjust volume with an interactive volume slider
- **Progress Bar** – Seek to any position in the currently playing track
- **Like/Favorite Tracks** – Mark favorite songs with a heart button (favorites saved locally)
- **Dynamic Backgrounds** – Animated backgrounds that change color based on the current track's theme
- **Track Information** – Display current song title and artist
- **Time Display** – Shows current playback time and total track duration
- **Responsive Design** – Beautifully adapts to different screen sizes
- **Playlist Sidebar** – Browse and switch between available tracks
- **Track Count Badge** – Visual indicator showing total number of songs

## 🚀 Getting Started

### Installation

1. Clone this repository:
   ```bash
   git clone https://github.com/fajrshaheen31/code_alpha_musicplayer.git
   cd code_alpha_musicplayer
   ```

2. Open `index.html` in your web browser:
   - Simply double-click the `index.html` file, or
   - Use a local server (recommended for better performance):
     ```bash
     # Using Python 3
     python -m http.server 8000
     
     # Using Python 2
     python -m SimpleHTTPServer 8000
     
     # Using Node.js (if you have http-server installed)
     npx http-server
     ```

3. Navigate to `http://localhost:8000` in your browser

## 🎯 Usage

1. **Select a Track** – Click on any track in the sidebar to load it
2. **Play/Pause** – Click the play button to start or pause playback
3. **Skip Tracks** – Use previous/next buttons or click tracks in the sidebar
4. **Adjust Volume** – Drag the volume slider or click to set volume
5. **Seek in Track** – Click or drag on the progress bar to jump to a specific time
6. **Shuffle** – Click the shuffle button to randomize playback
7. **Repeat** – Click the repeat button to cycle between repeat modes (all, one, off)
8. **Like Tracks** – Click the heart icon to add tracks to favorites
9. **Enable/Disable Autoplay** – Toggle automatic progression to next track

## 📁 Project Structure

```
code_alpha_musicplayer/
├── index.html          # Main HTML file with player structure
├── style.css           # Styling and responsive design
├── script.js           # Core player logic and functionality
└── README.md           # This file
```

## 🛠️ Technologies Used

- **HTML5** – Semantic markup for the audio player interface
- **CSS3** – Modern styling with gradients, animations, and responsive design
- **Vanilla JavaScript** – Pure JS logic without dependencies
- **Web Audio API** – Browser's native audio element for playback

## 🎨 Customization

### Adding New Tracks

Edit the `tracks` array in `script.js` to add your own songs:

```javascript
const tracks = [
  {
    title: "Song Title",
    artist: "Artist Name",
    src: "path/to/audio/file.mp3",
    c1: "#color1",    // Primary color for background
    c2: "#color2"     // Secondary color for background
  },
  // Add more tracks...
];
```

### Styling

Modify `style.css` to customize:
- Color schemes
- Layout and spacing
- Fonts and typography
- Animations and transitions

## 📱 Browser Compatibility

- Chrome/Chromium (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📝 Notes

- Audio tracks in the default playlist use Creative Commons-licensed music from Free Music Archive
- Favorites are stored in browser's local storage
- Works best on modern browsers with HTML5 audio support
- Data is stored locally in your browser; no server-side storage

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📄 License

This project is open source and available under the MIT License.

## 👨‍💻 Author

Created by [fajrshaheen31](https://github.com/fajrshaheen31)

## 🙏 Acknowledgments

- Music tracks provided by [Free Music Archive](https://freemusicarchive.org/)
- Font provided by [Google Fonts](https://fonts.google.com/)

---

**Enjoy your music! 🎶**
