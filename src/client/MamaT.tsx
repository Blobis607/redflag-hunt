// Mama T: our own drawing, made from simple shapes (SVG).
type MamaTProps = {
  className?: string;
  happy?: boolean;
};

export const MamaT = ({ className, happy = false }: MamaTProps) => {
  return (
    <svg
      className={className}
      viewBox="0 0 120 120"
      role="img"
      aria-label={happy ? 'Mama T smiling' : 'Mama T looking worried'}
    >
      <circle cx="60" cy="60" r="58" fill={happy ? '#2EE6C5' : '#FF7A85'} />
      <ellipse cx="60" cy="64" rx="28" ry="30" fill="#9A5B39" />
      <path
        d="M29 55C20 30 40 14 56 21c8-17 38-12 35 8 12 6 8 19 1 28-7-14-19-19-32-19s-24 4-31 17z"
        fill="#FFD23F"
      />
      {happy ? (
        <>
          <path
            d="M43 61q6-8 12 0M65 61q6-8 12 0"
            fill="none"
            stroke="#1E0F4F"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path d="M46 73q14 20 28 0z" fill="#FFFFFF" />
        </>
      ) : (
        <>
          <circle cx="49" cy="61" r="6.5" fill="#FFFFFF" />
          <circle cx="71" cy="61" r="6.5" fill="#FFFFFF" />
          <circle cx="50" cy="62" r="3" fill="#1E0F4F" />
          <circle cx="70" cy="62" r="3" fill="#1E0F4F" />
          <ellipse cx="60" cy="79" rx="6" ry="5" fill="#3B1309" />
        </>
      )}
    </svg>
  );
};
