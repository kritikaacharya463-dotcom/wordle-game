const KEYS = ['QWERTYUIOP', 'ASDFGHJKL', 'ZXCVBNM'];

export default function Keyboard({ onKey, keyStatuses }) {
  return (
    <div className="keyboard" aria-label="On-screen keyboard">
      {KEYS.map((row, index) => (
        <div className="key-row" key={row}>
          {index === 2 && <button className="key wide" onClick={() => onKey('ENTER')}>ENTER</button>}
          {[...row].map((letter) => (
            <button
              className={`key ${keyStatuses[letter] || ''}`}
              key={letter}
              onClick={() => onKey(letter)}
              aria-label={letter}
            >{letter}</button>
          ))}
          {index === 2 && <button className="key wide" onClick={() => onKey('BACKSPACE')} aria-label="Backspace">⌫</button>}
        </div>
      ))}
    </div>
  );
}
