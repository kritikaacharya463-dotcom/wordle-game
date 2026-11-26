import { useCallback, useEffect, useMemo, useState } from 'react';
import GameBoard from './components/GameBoard.jsx';
import Keyboard from './components/Keyboard.jsx';
import GameModal from './components/GameModal.jsx';
import { evaluateGuess } from './gameLogic.js';

const WORDS = ['REACT', 'PLANT', 'CHAIR', 'BRAIN', 'MOUSE', 'LIGHT', 'WATER', 'SMILE'];

function chooseWord() {
  return WORDS[Math.floor(Math.random() * WORDS.length)];
}

export default function App() {
  const [solutionWord, setSolutionWord] = useState(chooseWord);
  const [currentGuess, setCurrentGuess] = useState('');
  const [pastGuesses, setPastGuesses] = useState([]);
  const [gameStatus, setGameStatus] = useState('IN_PROGRESS');
  const [message, setMessage] = useState('');

  const keyboardStatuses = useMemo(() => {
    const statuses = {};
    pastGuesses.forEach((guess) => {
      const results = evaluateGuess(guess, solutionWord);
      [...guess].forEach((letter, index) => {
        const next = results[index];
        const previous = statuses[letter];
        const rank = { absent: 1, present: 2, correct: 3 };
        if (!previous || rank[next] > rank[previous]) statuses[letter] = next;
      });
    });
    return statuses;
  }, [pastGuesses, solutionWord]);

  const handleKey = useCallback((key) => {
    if (gameStatus !== 'IN_PROGRESS') return;
    setMessage('');

    if (key === 'BACKSPACE') {
      setCurrentGuess((guess) => guess.slice(0, -1));
      return;
    }

    if (key === 'ENTER') {
      if (currentGuess.length !== 5) {
        setMessage('Please enter a five-letter word.');
        return;
      }
      const updatedGuesses = [...pastGuesses, currentGuess];
      setPastGuesses(updatedGuesses);
      setCurrentGuess('');
      if (currentGuess === solutionWord) {
        setGameStatus('WON');
      } else if (updatedGuesses.length === 6) {
        setGameStatus('LOST');
      }
      return;
    }

    if (/^[A-Z]$/.test(key) && currentGuess.length < 5) {
      setCurrentGuess((guess) => guess + key);
    }
  }, [currentGuess, gameStatus, pastGuesses, solutionWord]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key === 'Enter') handleKey('ENTER');
      else if (event.key === 'Backspace') handleKey('BACKSPACE');
      else if (/^[a-zA-Z]$/.test(event.key)) handleKey(event.key.toUpperCase());
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleKey]);

  const restartGame = () => {
    setSolutionWord(chooseWord());
    setCurrentGuess('');
    setPastGuesses([]);
    setGameStatus('IN_PROGRESS');
    setMessage('');
  };

  return (
    <main className="app">
      <header className="header">
        <h1>WORDLE</h1>
        <p>Guess the hidden five-letter word</p>
      </header>

      <section className="game-area" aria-label="Wordle game">
        <GameBoard
          pastGuesses={pastGuesses}
          currentGuess={currentGuess}
          solutionWord={solutionWord}
        />
        <p className="message" role="status">{message}</p>
        <Keyboard onKey={handleKey} keyStatuses={keyboardStatuses} />
        <p className="hint">Use your keyboard or click the letters below.</p>
      </section>

      {gameStatus !== 'IN_PROGRESS' && (
        <GameModal status={gameStatus} solution={solutionWord} onRestart={restartGame} />
      )}
    </main>
  );
}
