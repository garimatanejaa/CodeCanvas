interface Props {
  length: number;
  name: string;
  className?: string;
}

/** A little cartoon boat, one square long per board cell, with the project's name on the hull. */
export function ShipArt({ length, name, className }: Props) {
  const w = length * 60;
  const mast = Math.round(w * 0.39);
  const cabinX = Math.round(w * 0.22);
  const cabinW = Math.round(w * 0.34);
  const windows = Math.max(2, Math.floor((cabinW - 6) / 12));
  return (
    <svg className={className} viewBox={`0 0 ${w} 60`} aria-hidden="true" overflow="visible">
      <circle cx={w - 10} cy="12" r="3" fill="none" stroke="#fff" strokeWidth="2" />
      <circle cx={w - 18} cy="5" r="2" fill="none" stroke="#fff" strokeWidth="1.5" />
      <line x1={mast} y1="2" x2={mast} y2="15" stroke="#13225A" strokeWidth="3" strokeLinecap="round" />
      <path d={`M${mast + 1} 3 l12 4 l-12 4 z`} fill="#FF5A4E" stroke="#13225A" strokeWidth="1.5" strokeLinejoin="round" />
      <rect x={cabinX} y="13" width={cabinW} height="16" rx="3" fill="#fff" stroke="#13225A" strokeWidth="2.5" />
      {Array.from({ length: windows }, (_, i) => (
        <rect key={i} x={cabinX + 6 + i * 12} y="18" width="7" height="6" rx="1" fill="#36C5B7" />
      ))}
      <path
        d={`M5 28 H${w - 3} Q${w - 12} 54 ${w - 30} 54 H18 Q8 54 5 28 Z`}
        fill="#13225A"
        stroke="#13225A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <rect x="9" y="31" width={w - 22} height="4" fill="#FF5A4E" />
      <text
        x={(14 + w - 26) / 2}
        y="48"
        textAnchor="middle"
        fill="#F4C97A"
        fontFamily="'Courier Prime', ui-monospace, monospace"
        fontWeight="700"
        fontSize="12"
      >
        {name}
      </text>
    </svg>
  );
}
