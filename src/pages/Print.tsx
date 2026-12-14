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
      case 'scoop':
        return (
          <>
            <rect width="600" height="680" fill={spot} />
            {repeat(11, (i) => (
              <path d={'M' + (i * 64 - 90) + ' 0l-150 680'} stroke={paper} strokeWidth="18" />
            ))}
            <path d="M149 299H472L304 650Z" />
            {repeat(7, (i) => (
              <path
                transform={'translate(0 ' + i * 35 + ')'}
                d={'M' + (175 + i * 16) + ' 330l' + (260 - i * 32) + ' 0'}
                stroke={paper}
                strokeWidth="6"
              />
            ))}
            <circle cx="191" cy="253" r="121" fill={ink} />
            <circle cx="396" cy="230" r="137" fill={paper} stroke={ink} strokeWidth="9" />
            <circle cx="268" cy="150" r="111" fill={spot} stroke={ink} strokeWidth="9" />
            {repeat(5, (i) => (
              <path
                transform={'rotate(' + i * 24 + ' 268 150)'}
                d="M190 154Q193 83 261 77"
                stroke={ink}
                strokeWidth="5"
                fill="none"
              />
            ))}
            <circle cx="364" cy="68" r="26" />
          </>
        );
      case 'alpine':
        return (
          <>
            <rect width="600" height="680" fill={spot} />
            <circle cx="423" cy="200" r="119" fill={paper} />
            <path d="M0 464L184 120L294 307L348 256L600 512V680H0Z" />
            <path d="M0 466L184 120L158 304L208 268L93 486Z" fill={paper} />
            <path d="M0 521L85 388L164 475L352 288L600 580V680H0Z" fill={paper} />
            <path d="M0 557L95 477L155 515L345 382L419 433L552 280L600 349V680H0Z" />
            {repeat(10, (i) => (
              <path
                d={'M' + i * 28 + ' ' + (667 - i * 11) + 'l' + (530 - i * 28) + ' -90'}
                stroke={spot}
                strokeWidth="3"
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
      case 'hood':
        return (
          <>
            <rect width="600" height="680" fill={spot} />
            <path d="M177 209Q154 38 301 38Q439 38 427 209L526 267L594 534L493 575L447 422V626H153V422L107 575L6 534L76 267Z" />
            <path fill={paper} d="M205 185Q210 79 305 79Q393 79 394 185L302 266Z" />
            <path
              d="M232 208L274 275V380M374 211L327 275V351M183 550L232 444H365L413 550Z"
              fill="none"
              stroke={paper}
              strokeWidth="6"
            />
            {repeat(4, (i) => (
              <path
                transform={'translate(0 ' + i * 8 + ')'}
                d="M175 588H425"
                stroke={spot}
                strokeWidth="3"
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
