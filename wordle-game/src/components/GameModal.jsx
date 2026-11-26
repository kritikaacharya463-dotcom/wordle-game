export default function GameModal({ status, solution, onRestart }) {
  const won = status === 'WON';
  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="result-title">
      <div className="modal">
        <h2 id="result-title">{won ? 'Congratulations!' : 'Game Over'}</h2>
        <p>{won ? 'You guessed the word correctly.' : 'You used all six attempts.'}</p>
        <p>The correct word was <strong>{solution}</strong>.</p>
        <button className="restart-button" onClick={onRestart}>Play Again</button>
      </div>
    </div>
  );
}
