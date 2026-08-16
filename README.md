# Umesh AI

A modern AI chat application powered by NVIDIA Nemotron 3 Super.

## Features

✨ **One-Time Email Login/Signup** - Simple authentication with email  
💬 **Real-Time Chat** - Stream responses from AI in real-time  
📜 **Chat History** - All conversations are automatically saved and searchable  
🎨 **Modern UI** - Clean, dark-themed interface with smooth animations  
⚡ **NVIDIA Nemotron** - Powered by cutting-edge NVIDIA models  

## Quick Start (Easiest Way)

### Option 1: Windows Batch File (Simplest)
1. Download and unzip the app
2. **Double-click** `start-umesh-ai.bat`
3. Wait for the browser to open automatically
4. Login with your email and start chatting!

### Option 2: Node.js Launcher (Windows/Mac/Linux)
```bash
node start.js
```

### Option 3: Manual Start
```bash
npm install
npm start
```

Then open **http://localhost:3000**

## Installation Requirements

- **Node.js v16+** - [Download here](https://nodejs.org/)
- **npm** (comes with Node.js)
- **Modern web browser** (Chrome, Firefox, Safari, Edge)

## System Requirements

- Windows 10+ / macOS 10.12+ / Linux
- 200MB disk space
- 512MB RAM minimum
- Internet connection (for NVIDIA API)

## How to Use

1. **Login/Signup**: Enter your email (one-time setup)
2. **Chat**: Type your questions and get AI responses
3. **History**: View all previous conversations in the left sidebar
4. **New Chat**: Click "+ New Chat" to start a fresh conversation
5. **Logout**: Click "Logout" in the sidebar when done

## Environment Variables (Optional)

Set your NVIDIA API key:
```bash
set NVIDIA_API_KEY=your_api_key_here
```

Or edit `server.js` to add your API key directly.

## Project Structure

```
.
├── start-umesh-ai.bat     # Windows launcher (double-click to run)
├── start.js               # Node.js launcher (cross-platform)
├── server.js              # Express server with API proxy
├── index.HTML             # Chat interface (HTML + CSS + JS)
├── package.json           # NPM configuration
└── node_modules/          # Dependencies
```

## Technologies

- **Frontend**: Vanilla JavaScript, HTML5, CSS3
- **Backend**: Node.js, Express.js
- **API**: NVIDIA Nemotron 3 Super
- **Storage**: Browser LocalStorage

## Troubleshooting

**"Node.js not found"**
- Download and install Node.js from https://nodejs.org/

**"Port 3000 already in use"**
```bash
# Windows
taskkill /FI "IMAGENAME eq node.exe" /F

# Mac/Linux
pkill -f "node server.js"
```

**"API Key Error"**
- Make sure you have a valid NVIDIA API key set in `server.js`

**Server starts but page won't load**
- Wait 2-3 seconds for the server to fully initialize
- Refresh your browser (F5 or Cmd+R)
- Check that http://localhost:3000 is accessible

## Distribution

### Share with Others:
1. Create a folder with:
   - `start-umesh-ai.bat` (Windows users)
   - `start.js` (Mac/Linux users)
   - All other files from this project
   - `README.md` (instructions)

2. Users can then:
   - Extract the folder
   - Double-click `start-umesh-ai.bat` (Windows)
   - Or run `node start.js` (Mac/Linux)
   - Or run `npm start`

### Create Desktop Shortcut (Windows):
1. Right-click `start-umesh-ai.bat`
2. Send to → Desktop (create shortcut)
3. Users can double-click shortcut to launch

## License

ISC
