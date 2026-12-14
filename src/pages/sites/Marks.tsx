// Original marks for the anonymised portfolio previews.
export const florida = 'M2 2H92L79 20H24V30H57L44 48H24V70H2ZM65 26H87V52H123L109 70H65Z';
export const sprint = 'M0 48L42 0H65L23 48ZM35 48L77 0H99L57 48ZM69 48L111 0H133L91 48Z';
export function Mark({ kind }: { kind: string }) {
  const frame = (viewBox: string, art: React.ReactNode) => (
    <svg className="imprint" viewBox={viewBox} fill="currentColor" aria-hidden="true">
      {art}
    </svg>
  );
  switch (kind) {
    case 'hood':
      return frame('0 0 125 72', <path d={florida} />);
    case 'track':
      return frame('0 0 134 48', <path d={sprint} />);
    case 'coffee':
      return frame(
        '0 0 80 80',
        <>
          <path d="M6 34H62Q62 65 34 65T6 34M5 68H65L59 74H11Z" />
          <path
            d="M57 38Q83 32 72 48Q66 56 52 54M27 29C12 20 32 14 29 5M42 28C30 20 48 14 45 5"
            stroke="currentColor"
            strokeWidth="5"
            fill="none"
          />
        </>,
      );
    case 'loaf':
      return frame(
        '0 0 80 80',
        <g transform="rotate(-35 40 40)">
          <rect x="2" y="17" width="76" height="46" rx="23" />
          {[22, 36, 50].map((x) => (
            <path key={x} d={'M' + x + ' 23q-11 14 -6 24q14-11 6-24'} fill="var(--stock)" />
          ))}
        </g>,
      );
    case 'signal':
      return frame(
        '0 0 80 80',
        <>
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} transform={'rotate(' + i * 30 + ' 40 40)'} d="M36 1H46L42 33H36Z" />
          ))}
        </>,
      );
    case 'table':
      return frame(
        '0 0 80 80',
        <>
          <circle cx="40" cy="40" r="36" stroke="currentColor" fill="none" strokeWidth="3" />
          <path d="M14 36H66Q65 64 40 64T14 36M38 31Q16 34 23 13Q41 13 38 31M42 31Q65 34 58 13Q40 13 42 31" />
        </>,
      );
    case 'network':
      return frame(
        '0 0 64 64',
        <path d="M0 15L32 0L64 15L32 30ZM0 23L32 38L64 23V33L32 48L0 33ZM0 40L32 55L64 40V49L32 64L0 49Z" />,
      );
    case 'pipe':
      return frame(
        '0 0 80 80',
        <>
          <path d="M40 2Q8 39 8 48A32 30 0 1 0 72 48Q72 39 40 2" />
          <path d="M22 44Q19 62 40 65" stroke="white" strokeWidth="6" fill="none" />
        </>,
      );
    case 'arch':
      return frame(
        '0 0 60 72',
        <g fill="none" stroke="currentColor" strokeWidth="4">
          {[3, 11, 19].map((n) => (
            <path
              key={n}
              d={'M' + n + ' 71V31A' + (30 - n) + ' ' + (30 - n) + ' 0 0 1 ' + (60 - n) + ' 31V71'}
            />
          ))}
        </g>,
      );
    default:
      return null;
  }
}
