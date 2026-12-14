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
            <g stroke={spot} fill="none" strokeWidth="3">
              {repeat(10, (i) => (
                <path
                  d={'M-80 ' + (340 + i * 30) + 'Q420 ' + (390 + i * 30) + ' 625 ' + (70 + i * 42)}
                />
              ))}
            </g>
            <g fill={paper}>
              <path d="M336 126C355 86 387 75 412 100L419 118L433 134L418 139L410 160L379 158L365 188L316 163Z" />
              <path d="M333 134Q300 112 259 132L174 167L66 268L86 284L206 208L263 200L196 287L282 319L362 212Q411 173 333 134" />
              <path d="M70 267L29 288L18 314L58 296L92 283ZM294 197L402 278L504 184L482 168L399 221L343 160ZM481 169L498 141L532 124L543 140L506 190" />
              <path d="M196 278Q154 314 163 369L196 468L65 429L48 456L225 533Q256 527 251 496L232 368L365 337L329 480L355 493L432 314Q436 271 389 268L282 290Z" />
              <path d="M330 469L308 509L386 547L417 542L352 481ZM70 425L25 410L3 505L19 516L65 452Z" />
            </g>
            <path fill={spot} d="M314 126Q354 151 375 207L288 302L190 287L256 207Q321 186 293 134Z" />
            <path
              fill={ink}
              d="M256 207L275 172L219 180L270 152Q324 165 256 207M323 205L356 234L343 255L286 221Z"
            />
            <path
              fill={spot}
              d="M177 286L286 296L329 281L349 350L248 378L234 414L159 429Q132 361 177 286Z"
            />
            <path fill={ink} d="M168 350L252 327L211 408L228 352Z" />
            <path stroke={ink} strokeWidth="5" d="M324 111L417 118M368 133L387 148M173 292L275 307" />
            <path fill={spot} d="M90 552L287 552L235 565H49ZM230 578H590L540 588H196Z" />
          </>
        );
      case 'table':
        return (
          <>
            <circle cx="300" cy="340" r="292" fill={paper} />
            {[283, 269, 225].map((r) => (
              <circle key={r} cx="300" cy="340" r={r} stroke={ink} fill="none" strokeWidth="3" />
            ))}
            {repeat(64, (i) => (
              <path
                transform={'rotate(' + (i * 360) / 64 + ' 300 340)'}
                d="M300 80v18"
                stroke={ink}
                strokeWidth="3"
              />
            ))}
            <circle cx="302" cy="354" r="190" fill="#daa052" />
            <path
              d="M205 218Q449 112 464 327L406 490L146 397Z"
              fill="#f1c880"
              stroke={ink}
              strokeWidth="4"
            />
            {repeat(10, (i) => (
              <g transform={'rotate(' + i * 36 + ' 300 340)'}>
                <ellipse
                  cx="304"
                  cy="196"
                  rx="45"
                  ry="94"
                  fill={i % 2 ? '#49703b' : '#94a952'}
                  stroke={ink}
                  strokeWidth="4"
                />
                <path d="M302 126L311 288" stroke={ink} strokeWidth="4" />
              </g>
            ))}
            {repeat(6, (i) => (
              <g transform={'rotate(' + i * 60 + ' 300 340)'}>
                <circle cx="310" cy="222" r="54" fill="#d65631" stroke={ink} strokeWidth="4" />
                <path
                  d="M276 232Q273 195 310 187M310 256Q344 249 345 221"
                  stroke="#f4b797"
                  fill="none"
                  strokeWidth="10"
                />
              </g>
            ))}
            <circle cx="300" cy="340" r="103" fill={paper} stroke={ink} strokeWidth="4" />
            <circle cx="300" cy="340" r="85" fill={spot} />
            <path
              d="M244 357Q266 418 342 382T296 289Q237 312 290 354"
              stroke={paper}
              fill="none"
              strokeWidth="12"
            />
            {repeat(12, (i) => (
              <circle cx={254 + ((i * 49) % 97)} cy={293 + ((i * 73) % 91)} r="6" fill={ink} />
            ))}
          </>
        );
      case 'pipe':
        return (
          <>
            <g transform="rotate(28 300 340)">
              <path d="M214 420V89H118V38H352V221H284V420Z" fill={paper} stroke={ink} strokeWidth="12" />
              {repeat(7, (i) => (
                <path d={'M201 ' + (219 + 23 * i) + 'h98'} stroke={ink} strokeWidth="10" />
              ))}
              <path
                d="M150 107h74M150 120h74M65 206h145v49H65Z"
                fill={ink}
                stroke={ink}
                strokeWidth="10"
              />
              <path
                d="M83 252H319V397L254 430L235 623H133L156 412L106 381Z"
                fill="#ffbe44"
                stroke={ink}
                strokeWidth="12"
              />
              <path d="M140 315H329" stroke={ink} strokeWidth="73" />
              {repeat(13, (i) => (
                <path d={'M' + (143 + i * 14) + ' 288v53'} stroke={paper} strokeWidth="6" />
              ))}
              <circle cx="185" cy="581" r="19" fill={ink} />
              <path
                d="M403 180Q280 350 359 389T483 339Q494 314 403 180"
                fill={spot}
                stroke={ink}
                strokeWidth="12"
              />
              <path d="M369 317Q356 353 394 365" stroke={paper} strokeWidth="12" fill="none" />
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
            {repeat(16, (i) => (
              <ellipse
                cx="300"
                cy="340"
                rx="264"
                ry="98"
                transform={'rotate(' + i * 11.25 + ' 300 340)'}
                stroke={i % 4 === 0 ? paper : ink}
                strokeWidth="6"
                fill="none"
              />
            ))}
            <circle cx="300" cy="340" r="65" fill={ink} />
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
