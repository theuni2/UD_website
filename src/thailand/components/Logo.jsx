// Sun and sprout mark: the brand's gold and green in one symbol.
export default function Logo({ inverse = false }) {
  return (
    <span className={`logo${inverse ? " logo--inverse" : ""}`}>
      <svg viewBox="0 0 48 48" width="42" height="42" aria-hidden="true">
        <path d="M4 30a20 20 0 0 1 40 0z" fill="#F2B705" />
        <path className="logo__leaf" d="M24 44V27" fill="none" strokeWidth="2.4" strokeLinecap="round" />
        <path className="logo__leaf-fill" d="M24 33c0-7 4.5-11.5 12-12 .3 7.500-4.500 12-12 12z" />
        <path className="logo__leaf-fill" d="M24 37.500c0-5.500-3.600-9-9.600-9.400-.2 6 3.600 9.400 9.600 9.400z" />
      </svg>
      <span className="logo__word">Uni Discovery</span>
    </span>
  );
}
