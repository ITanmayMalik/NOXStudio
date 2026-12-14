// Artwork for the client redesigns. Each print uses the page's ink, ground and spot colours.
export default function Print({ kind }: { kind: string }) {
  const ink = 'var(--print)',
    paper = 'var(--stock)',
    spot = 'var(--spot)';
  const repeat = (count: number, draw: (i: number) => React.ReactNode) =>
    Array.from({ length: count }, (_, i) => <g key={i}>{draw(i)}</g>);
  function artwork() {
    switch (kind) {
      case 'coffee':
        return (
          <>
            <path fill={spot} d="M0 0H600V570H0z" />
            <path d="M0 465L600 358V680H0Z" />
            <ellipse cx="298" cy="491" rx="260" ry="82" fill={paper} />
            <ellipse cx="298" cy="484" rx="191" ry="54" />
            <ellipse cx="455" cy="346" rx="85" ry="76" fill="none" stroke={paper} strokeWidth="32" />
            <path d="M92 256H467Q465 487 281 497Q92 494 92 256" fill={paper} />
            <ellipse cx="279" cy="255" rx="187" ry="72" fill={paper} />
            <ellipse cx="279" cy="254" rx="165" ry="57" />
            <path
              d="M154 253Q231 194 366 232Q286 280 242 237Q200 259 341 270Q225 310 154 253"
              fill={paper}
            />
            {repeat(3, (i) => (
              <path
                transform={'translate(' + i * 60 + ' 0)'}
                d="M205 159Q157 119 194 80L228 46Q189 105 226 124Z"
              />
            ))}
            {repeat(9, (i) => (
              <path
                transform={'translate(' + i * 35 + ' 0)'}
                d="M14 655l62 -58"
                stroke={spot}
                strokeWidth="5"
              />
            ))}
          </>
        );
      case 'track':
        return (
          <>
            <rect width="600" height="680" fill={ink} />
            {repeat(12, (i) => (
              <path
                transform={'translate(' + -i * 27 + ' 0)'}
                d="M80 735V394Q80 60 420 60H1190"
                fill="none"
                stroke={i === 6 ? spot : paper}
                strokeWidth={i === 6 ? 24 : 9}
              />
            ))}
            <path fill={spot} d="M166 640L516 163H558L215 640ZM251 640L560 218V281L300 640Z" />
          </>
        );
      case 'table':
        return (
          <>
            <rect width="600" height="680" fill={ink} />
            <circle cx="340" cy="326" r="265" fill={paper} />
            <circle cx="340" cy="326" r="223" fill="none" stroke={ink} strokeWidth="3" />
            <circle cx="340" cy="326" r="166" fill={spot} />
            <path d="M176 231L373 142L477 448L285 521Z" />
            <path fill={spot} d="M176 231L330 357L285 521Z" />
            <g stroke={spot} strokeWidth="9" fill="none">
              <path d="M44 562V245Q16 228 16 197V120M44 245Q72 228 72 197V120M44 212V120" />
            </g>
          </>
        );
      case 'network':
        return (
          <>
            <rect width="600" height="680" fill={spot} />
            {repeat(7, (i) => (
              <g transform={'translate(0 ' + i * 54 + ')'}>
                <path
                  d="M54 202L284 52L551 175L328 317Z"
                  stroke={ink}
                  fill={i === 3 ? ink : paper}
                  strokeWidth="6"
                />
                <path d="M160 203L286 125L431 185L304 260Z" fill={i === 3 ? paper : spot} />
              </g>
            ))}
          </>
        );
      case 'loaf':
        return (
          <>
            <rect width="600" height="680" fill={ink} />
            {repeat(14, (i) => (
              <path
                transform={'rotate(' + i * 15 + ' 300 315)'}
                d="M300 31V601"
                stroke={spot}
                strokeWidth="3"
              />
            ))}
            <g transform="rotate(-33 300 342)">
              <rect
                x="39"
                y="174"
                width="522"
                height="327"
                rx="162"
                fill={spot}
                stroke={paper}
                strokeWidth="12"
              />
              {repeat(4, (i) => (
                <path
                  transform={'translate(' + i * 88 + ' 0)'}
                  d="M194 210Q87 302 92 400Q193 317 194 210"
                  fill={ink}
                />
              ))}
              <path d="M140 446Q339 520 489 395" stroke={paper} strokeWidth="8" fill="none" />
            </g>
          </>
        );
      case 'textile':
        return (
          <>
            <rect width="600" height="680" fill={spot} />
            {repeat(22, (i) => (
              <path
                transform={'translate(' + i * 42 + ' 0)'}
                d="M-120 0Q125 166 -80 311T-217 680"
                fill="none"
                stroke={i % 4 ? ink : paper}
                strokeWidth={i % 4 ? 32 : 11}
              />
            ))}
          </>
        );
      case 'pipe':
        return (
          <>
            <rect width="600" height="680" fill={paper} />
            {repeat(3, (i) => (
              <path
                transform={'translate(' + i * 125 + ' 0)'}
                d="M-300 92H71Q155 92 155 175V420Q155 557 42 557H-300"
                stroke={i === 1 ? ink : spot}
                strokeWidth="88"
                fill="none"
              />
            ))}
            <path d="M-50 94H180Q273 94 273 197V300" fill="none" stroke={ink} strokeWidth="88" />
            <path d="M0 94H58V460H0Z" fill={paper} />
            <path d="M0 92H67M0 558H69" stroke={spot} strokeWidth="88" />
          </>
        );
      case 'arch':
        return (
          <>
            <rect width="600" height="680" fill={spot} />
            {repeat(9, (i) => (
              <path
                transform={'translate(' + i * 29 + ' ' + i * 27 + ') scale(' + (1 - i * 0.071) + ' 1)'}
                d="M31 710V321a260 260 0 0 1 520 0V710"
                fill={i % 2 ? spot : ink}
              />
            ))}
            <circle cx="324" cy="489" r="77" fill={paper} />
          </>
        );
      case 'signal':
        return (
          <>
            <rect width="600" height="680" fill={ink} />
            {repeat(16, (i) => (
              <ellipse
                cx="300"
                cy="340"
                rx="264"
                ry="98"
                transform={'rotate(' + i * 11.25 + ' 300 340)'}
                stroke={i % 4 === 0 ? paper : spot}
                strokeWidth="6"
                fill="none"
              />
            ))}
            <circle cx="300" cy="340" r="65" fill={spot} />
          </>
        );
    }
  }
  return (
    <svg className="print" viewBox="0 0 600 680" fill={ink} aria-hidden="true">
      {artwork()}
    </svg>
  );
}
