interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  variant?: 'dark' | 'light';
}

export default function Logo({ className = '', size = 'md', variant = 'dark' }: LogoProps) {
  const color = variant === 'dark' ? '#1C1C1C' : '#FFFFFF';
  const svgWidth = size === 'sm' ? 36 : size === 'lg' ? 56 : 44;
  const svgHeight = Math.round(svgWidth * 1.45);
  const textSizeName = size === 'sm' ? 'text-[9px]' : size === 'lg' ? 'text-[13px]' : 'text-[11px]';
  const textSizeFlowers = size === 'sm' ? 'text-[7px]' : size === 'lg' ? 'text-[10px]' : 'text-[8px]';

  return (
    <div className={`flex flex-col items-center gap-1 ${className}`}>
      {/* Botanical pinecone SVG mark */}
      <svg
        width={svgWidth}
        height={svgHeight}
        viewBox="0 0 50 72"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Stem */}
        <line x1="25" y1="72" x2="25" y2="56" stroke={color} strokeWidth="1.5" strokeLinecap="round" />
        {/* Leaf */}
        <path
          d="M25 63 Q16 58 15 50 Q21 52 25 63"
          stroke={color}
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
        {/* Pinecone scales — stacked ellipses narrowing to tip */}
        <ellipse cx="25" cy="51" rx="12" ry="6.5" stroke={color} strokeWidth="1.2" fill="none" />
        <ellipse cx="25" cy="44.5" rx="10.5" ry="5.8" stroke={color} strokeWidth="1.2" fill="none" />
        <ellipse cx="25" cy="38.5" rx="9" ry="5.2" stroke={color} strokeWidth="1.2" fill="none" />
        <ellipse cx="25" cy="33" rx="7.5" ry="4.5" stroke={color} strokeWidth="1.2" fill="none" />
        <ellipse cx="25" cy="28" rx="6" ry="3.8" stroke={color} strokeWidth="1.2" fill="none" />
        <ellipse cx="25" cy="23.5" rx="4.5" ry="3" stroke={color} strokeWidth="1.2" fill="none" />
        <ellipse cx="25" cy="19.5" rx="3" ry="2.3" stroke={color} strokeWidth="1.2" fill="none" />
        <ellipse cx="25" cy="16.5" rx="1.5" ry="1.5" stroke={color} strokeWidth="1.2" fill="none" />
      </svg>

      {/* Wordmark */}
      <div className="text-center leading-none">
        <div
          className={`${textSizeName} font-bold uppercase tracking-widest`}
          style={{ color, fontFamily: 'Playfair Display, Georgia, serif', letterSpacing: '0.22em' }}
        >
          SARAH TYNAN
        </div>
        <div
          className={`${textSizeFlowers} font-normal uppercase mt-0.5`}
          style={{ color, fontFamily: 'Lato, sans-serif', letterSpacing: '0.38em' }}
        >
          FLOWERS
        </div>
      </div>
    </div>
  );
}
