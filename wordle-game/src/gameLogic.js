// Returns one status per letter, while correctly handling repeated letters.
export function evaluateGuess(guess, solution) {
  const result = Array(5).fill('absent');
  const remaining = solution.split('');

  // First pass: mark exact matches and remove them from available letters.
  for (let i = 0; i < 5; i += 1) {
    if (guess[i] === solution[i]) {
      result[i] = 'correct';
      remaining[i] = null;
    }
  }

  // Second pass: mark letters that occur elsewhere in the remaining solution.
  for (let i = 0; i < 5; i += 1) {
    if (result[i] === 'correct') continue;
    const matchIndex = remaining.indexOf(guess[i]);
    if (matchIndex !== -1) {
      result[i] = 'present';
      remaining[matchIndex] = null;
    }
  }
  return result;
}
