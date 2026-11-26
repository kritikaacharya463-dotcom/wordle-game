export default function Tile({ letter, status }) {
  const className = ['tile', letter ? 'filled' : '', status].filter(Boolean).join(' ');
  return <div className={className} aria-label={letter ? `Letter ${letter}` : 'Empty tile'}>{letter}</div>;
}
