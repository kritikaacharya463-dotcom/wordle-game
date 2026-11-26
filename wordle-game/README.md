# Wordle Game (React)

A simple Wordle-style game built with React and Vite.

## Requirements
- Node.js LTS
- npm

## Run locally
```bash
npm install
npm run dev
```
Open the local URL shown in the terminal (usually http://localhost:5173).

## Build
```bash
npm run build
```

## Features
- Six rows with five tiles per row
- Physical keyboard and clickable on-screen keyboard
- Backspace and Enter handling
- Green, yellow and gray evaluation
- Keyboard color synchronization
- Win/loss modal and restart button

## Important implementation note
The starter project uses a small built-in list of five-letter words. For a classroom demonstration, the selected solution is intentionally kept in React state and is not shown on the game screen.
