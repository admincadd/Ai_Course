export function BrandLogo({ variant = 'light' }) {
  const wordmarkColor = variant === 'dark' ? '#FFFFFF' : '#112547';

  return (
    <span className="brand-logo" aria-label="CADD Mantra">
      <svg
        width="120"
        height="52"
        viewBox="0 0 220 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="brand-logo__mark"
      >
        <path
          d="M101 18H57C30 18 13 32 13 53C13 74 30 88 57 88H101"
          stroke="#C61D2C"
          strokeWidth="18"
          strokeLinecap="square"
        />
        <path
          d="M101 88V18H128L151 88L174 18H201V88"
          stroke="#C61D2C"
          strokeWidth="18"
          strokeLinecap="square"
          strokeLinejoin="round"
        />
        <circle cx="211" cy="10" r="7" stroke="#C61D2C" strokeWidth="1.5" />
        <path
          d="M208 14V6H211C212.5 6 213.5 7 213.5 8.3C213.5 9.5 212.5 10.5 211 10.5H208M211 10.5L214 14"
          stroke="#C61D2C"
          strokeWidth="1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="brand-logo__text">
        <span className="brand-logo__name" style={{ color: wordmarkColor }}>
          CADD MANTRA
        </span>
      </span>
    </span>
  );
}
