# 🧠 Memory Game
- An interactive **Memory Game** built with **TypeScript** and **Tailwind CSS**,
    designed to train your memory and focus skills through a clean and engaging user interface.


## 🚀 Features
- 🎨 **Responsive and modern UI** built with Tailwind CSS  
- ⚡ **TypeScript-based architecture** for strong typing and modularity  
- 🔄 **Smart shuffle algorithm** ensures a unique game each round  
- 🔊 **Sound effects** for correct and incorrect matches  
- 🧩 **Smooth card flip animations** using 3D CSS transforms  
- 🏁 **End screen** with replay option  
- 👋 **Welcome screen** with player name input  

---

## 🧱 Project Structure
Memory_Game/
│
├── index.html # Main HTML file
├── output.css # Compiled Tailwind CSS
│
├── src/
│ ├── main.ts # Entry point of the app
│ └── models/
│ ├── card.model.ts # Handles card creation and display
│ ├── showCard.model.ts # Controls flipping logic and matching
│ ├── shuffleCards.model.ts # Shuffles card IDs randomly
│ ├── progress.model.ts # Updates progress bar
│ ├── endGame.module.ts # Displays end game screen + replay option
│ ├── welcome.model.ts # Handles the welcome screen
│ ├── resetTheGame.model.ts # Resets and reshuffles cards
│ └── createElement.model.ts # Helper for creating HTML elements dynamically
│
├── dist/
│ ├── main.js # Compiled JavaScript output
│ ├── check.js # Live-server check script
│
├── assets/
│ ├── *.png, *.jpg, *.wav, *.mp3 # Game images and sound effects
│
└── package.json


🎮 How to Play
- Enter your name on the welcome screen and click Start Game.
- Flip two cards at a time.
- If the two cards match, they remain open.
- Each correct pair fills the progress bar.
- Once all cards are matched, the Congratulations screen appears.
- Click Play Again to restart with a new shuffle!

🔉 Sounds
✅ good.wav — Played when a correct match is made
❌ error.mp3 — Played when two cards do not match

🧠 Technical Highlights
- Built entirely with TypeScript for modular and strongly-typed code.
- CSS 3D transforms used for flip animations.
- Dynamic DOM manipulation via a helper function createElement().
- Organized logic into reusable modules (models/).
- Uses progress tracking and event-driven structure.

🧩 Possible Future Enhancements
- Add multiple difficulty levels (Easy / Medium / Hard)
- Add a timer and high-score tracker
- Store best results in LocalStorage
- Add theme customization
- Support mobile vibration feedback

👨‍💻 Author
Mostafa Youns
