import Tile from './Tile.jsx';
import { evaluateGuess } from '../gameLogic.js';

export default function Row({ guess, submitted, solutionWord }) {
  const statuses = submitted ? evaluateGuess(guess, solutionWord) : [];
  return (
    <div className="row">
      {Array.from({ length: 5 }, (_, index) => (
        <Tile
          key={index}
          letter={guess[index] || ''}
          status={submitted ? statuses[index] : ''}
        />
      ))}
    </div>
  );
}
