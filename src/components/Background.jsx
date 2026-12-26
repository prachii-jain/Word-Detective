import { Eye, Fingerprint, KeyRound, Lock, Search } from 'lucide-react';

const FLOATERS = [
  { Icon: Fingerprint, x: 6, y: 14, size: 44, delay: 0 },
  { Icon: Search, x: 88, y: 10, size: 34, delay: 1.2 },
  { Icon: KeyRound, x: 12, y: 72, size: 36, delay: 2.4 },
  { Icon: Eye, x: 90, y: 66, size: 40, delay: 0.8 },
  { Icon: Lock, x: 48, y: 90, size: 30, delay: 3.1 },
  { Icon: Fingerprint, x: 74, y: 38, size: 28, delay: 4 },
];

export default function Background() {
  return (
    <div className="bg" aria-hidden="true">
      <div className="bg-orb bg-orb--cyan" />
      <div className="bg-orb bg-orb--purple" />
      <div className="bg-grid" />
      <div className="bg-beam" />
      {FLOATERS.map(({ Icon, x, y, size, delay }, i) => (
        <Icon
          key={i}
          className="bg-floater"
          size={size}
          strokeWidth={1.4}
          style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${delay}s` }}
        />
      ))}
      {['?', '?', '?'].map((c, i) => (
        <span key={i} className={`bg-mark bg-mark--${i + 1}`}>{c}</span>
      ))}
    </div>
  );
}
