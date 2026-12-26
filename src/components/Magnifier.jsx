import { Search } from 'lucide-react';

/** Animated magnifying glass: sweeps side to side, with a moving glint on the lens. */
export default function Magnifier({ size = 'lg' }) {
  return (
    <div className={`magnifier magnifier--${size}`} aria-hidden="true">
      <div className="magnifier__glow" />
      <Search className="magnifier__icon" strokeWidth={1.5} />
    </div>
  );
}
