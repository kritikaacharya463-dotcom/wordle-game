import Row from './Row.jsx';

export default function GameBoard({ pastGuesses, currentGuess, solutionWord }) {
  return (
    <div className="board" aria-label="Six rows of five letter tiles">
      {Array.from({ length: 6 }, (_, index) => {
        const submittedGuess = pastGuesses[index];
        const isCurrent = index === pastGuesses.length;
        return (
          <Row
            key={index}
            guess={submittedGuess ?? (isCurrent ? currentGuess : '')}
            submitted={Boolean(submittedGuess)}
            solutionWord={solutionWord}
          />
        );
      })}
    </div>
  );
}
