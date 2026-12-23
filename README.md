<div align="center">

<img src="web/icons/icon-192.png" width="96" alt="">

# Liftledger

**A gym log that keeps out of your way.** Pick a starter plan, tap Done after each set, and a rest timer starts. See whether you are getting stronger over any period you choose.

[**Download for Mac or Windows**](https://github.com/jahirxpikachuu/liftledger/releases/latest) · [**Open on your phone**](https://jahirxpikachuu.github.io/liftledger/)

![License: MIT](https://img.shields.io/badge/license-MIT-1d1b18) ![No account needed](https://img.shields.io/badge/account-not%20needed-c8552d) ![Exercises](https://img.shields.io/badge/exercise%20library-1%2C212-1d1b18)

<br>

<img src="docs/screenshots/0-welcome.jpg" width="200" alt="Choosing a starter plan"> <img src="docs/screenshots/1-exercise.jpg" width="200" alt="An exercise card with sets, reps, rest and last session"> <img src="docs/screenshots/2-log-timer.jpg" width="200" alt="Logging sets with the rest timer running"> <img src="docs/screenshots/3-progress.jpg" width="200" alt="Progress over the last month">

<sub>Screenshots use sample data.</sub>

</div>

## What it does

| | |
|---|---|
| **Starter plans** | 4-day V-taper split, Push / Pull / Legs, Upper / Lower, or start empty. Every exercise can be swapped, reordered or removed. |
| **Set logging** | Your last session's weights fill in for you. Tap Done after each set to save it. |
| **Rest timer** | Starts by itself after each set, sized to the exercise. Beeps when rest is over. |
| **Progress** | Pick last week, month, 3 months, 6 months, year or all time. Each exercise shows whether it is progressing, holding or dropping. Extra reps at the same weight count, in any set. |
| **History and charts** | Every session by date, with a chart of your heaviest set and estimated max per exercise. |
| **Exercise library** | 1,212 exercises with animations, searchable by name, muscle or equipment. |
| **kg or lb** | Switch any time in Settings. Your history converts on screen. |
| **Warm-ups and cool-downs** | Full-body warm-up and stretch routines built into every day. |
| **Private** | No account, no tracking. Everything stays on your device. Backup and restore with one file. |

## Download

**Mac** (macOS 11 or later, Apple Silicon and Intel) and **Windows** (10 and 11, 64-bit): get the latest from [Releases](https://github.com/jahirxpikachuu/liftledger/releases/latest).

- Mac: download the `.dmg`, open it, drag Liftledger to Applications.
- Windows: download the `-setup.exe` and run it.

The desktop app updates itself: when a new version is out, it asks before installing.

**Phone:** open [jahirxpikachuu.github.io/liftledger](https://jahirxpikachuu.github.io/liftledger/) in Safari (iPhone) or Chrome (Android), then Share → **Add to Home Screen**. It opens full screen like an app.

## First launch

Liftledger is free and not signed with a paid developer certificate, so your computer warns you the first time. This happens once.

**Mac (macOS 15 and later)**
1. Open Liftledger. A message says it can't be opened. Click **Done**.
2. Open **System Settings → Privacy & Security** and scroll down.
3. Next to "Liftledger was blocked", click **Open Anyway**, then confirm with your password.

On macOS 14 and earlier: right-click Liftledger in Applications, choose **Open**, then **Open** again.

**Windows**
1. When the blue "Windows protected your PC" box appears, click **More info**.
2. Click **Run anyway**.

## Your data

Logs and plans are saved on your device only: in the app on a computer, in the browser on a phone. Nothing is uploaded. To move to another device, use **History → Download backup**, then **Restore backup** on the other device. Restoring merges, so nothing is lost.

## Build it yourself

You need [Node.js](https://nodejs.org) and [Rust](https://rustup.rs).

```bash
npm install
npm run dev      # opens the desktop app
npm run build    # makes the installer for your system
```

The app itself is plain HTML, CSS and JavaScript in `web/`, with no build step. Open it with any static file server to work on it in a browser.

`npm run privacy` checks that no personal details have slipped into the files or the history. The list of details is kept outside the repo; without it, the check is skipped.

## Credits

- Exercise animations by [Fitness Programer](https://fitnessprogramer.com), loaded from their site. Tap any animation to visit the exercise page.
- Desktop app built with [Tauri](https://tauri.app).

Liftledger is not medical advice. If something hurts, stop and see a professional.

## License

[MIT](LICENSE)
