# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## 重要偏好设置

**所有回答必须使用中文** - 无论是代码解释、问题回答还是对话交流，都必须使用中文。

## Project Overview

This is a **cross-platform desktop Pomodoro timer application** (番茄时钟) built with Electron + Vue 3. It features:
- Circular progress timer display
- 3 stages: Work → Short Break → Long Break
- Customizable duration settings
- System tray integration
- Statistics and history tracking
- Custom alarm music support
- Chinese UI localization

## Architecture

The application follows a standard Electron architecture with clear separation:

```
┌──────────────────────────────────────────────────────────┐
│  Renderer Process (Vue 3 + Pinia)                        │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐ │
│  │  Timer   │  │ Settings │  │  Stats   │  │ History  │ │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘ │
│       │             │             │             │       │
│       └─────────────┴──────┬──────┴─────────────┘       │
│                            │                            │
│                  Pinia Store (src/store/)               │
└────────────────────────────┬─────────────────────────────┘
                             │
                  Preload Context Bridge
                             │
┌────────────────────────────▼─────────────────────────────┐
│  Main Process (Electron + Node.js)                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────────────────┐   │
│  │ main.js  │  │ tray.js  │  │ electron-store (disk)│   │
│  └──────────┘  └──────────┘  └──────────────────────┘   │
└──────────────────────────────────────────────────────────┘
```

**Key architectural patterns:**
- IPC communication for settings/history persistence (Renderer → Main)
- Pinia for global state management in the renderer
- electron-store for persistent disk storage in the main process
- Web Audio API + HTML5 Audio for alarm sounds

## Common Commands

```bash
# Install dependencies
npm install

# Run development mode (icon conversion + Vite dev server + Electron)
npm run dev

# Build for production (Windows installer)
npm run build
# Outputs: dist/, dist-electron/, release/[version]/番茄时钟 Setup [version].exe

# Convert SVG icon to PNG (run automatically before dev/build)
npm run convert-icon
```

## Key Files and Directories

| Path | Purpose |
|------|---------|
| `electron/main.js` | Electron main entry - window, menu, tray, IPC setup |
| `electron/preload.js` | Secure IPC context bridge |
| `electron/tray.js` | System tray configuration |
| `src/App.vue` | Root Vue component - main layout orchestration |
| `src/store/index.js` | Pinia store - timer logic, state, settings |
| `src/components/Timer.vue` | Circular progress timer display |
| `src/components/Settings.vue` | Settings panel UI |
| `src/components/Statistics.vue` | Daily/weekly stats with bar chart |
| `src/utils/audio.js` | Audio playback utilities |
| `src/utils/storage.js` | History persistence via IPC |
| `src/config/defaults.js` | Default application settings |
| `vite.config.js` | Vite + Electron build configuration |

## Default Settings

```javascript
{
  workMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
  longBreakInterval: 4,
  soundEnabled: true,
  volume: 80,
  autoStartNext: false,
  alarmMusic: 'default'
}
```

## Build Output

- `dist/` - Compiled Vue frontend assets
- `dist-electron/` - Compiled Electron main process
- `release/` - Production NSIS installer (Windows)
- `build/icon.png` - Generated application icon

## Important Notes

1. **Localization**: All UI text is in Chinese. Maintain this when adding new features.
2. **IPC Pattern**: Settings and history are persisted via IPC calls to the main process using electron-store.
3. **Custom Music**: Users can place MP3/WAV/OGG files in the `music/` directory for custom alarm sounds.
4. **Tray Behavior**: App minimizes to system tray by default; closing the window does not exit the app.
5. **History Limit**: History is capped at 1000 entries to prevent excessive storage growth.

## From README.md

- MIT License
- Tech stack: Electron 28.2.0, Vue 3.4.15, Pinia 2.1.7, Vite 5.0.12
- Production builds target Windows via NSIS installer
