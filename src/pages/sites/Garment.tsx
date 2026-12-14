import { florida, sprint } from './Marks';
export function Garment({ product, colour, kind }: { product: string; colour: string; kind: string }) {
  const hoodie = product.includes('hood'),
    tank = product.includes('singlet'),
    shorts = product.includes('shorts'),
    tee = product.toLowerCase().includes('tee');
  const shape = shorts
    ? 'M87 124H410L455 449L281 475L248 326L220 475L40 449Z'
    : tank
      ? 'M152 60L202 44Q251 174 300 44L349 60Q336 206 411 214L391 523Q247 550 111 523L91 214Q165 198 152 60Z'
      : tee
        ? 'M172 57L82 87L10 240L103 282L130 234L118 525H382L370 234L397 282L490 240L418 87L328 57Q250 118 172 57Z'
        : 'M156 102L88 125Q28 194 7 449L74 488L124 323L107 524H393L376 323L427 488L493 449Q473 194 413 125L344 102Q250 176 156 102Z';
  return (
    <svg role="img" aria-label={product + ' illustration'} viewBox="0 0 500 570">
      <g fill={colour} stroke="#161616" strokeWidth="3">
        {hoodie && <path d="M137 124Q126 14 250 14Q374 14 363 124L254 198Z" />}
        <path d={shape} />
        {!shorts && !tank && !tee && (
          <path
            fill="#000"
            opacity=".16"
            stroke="none"
            d="M87 125Q145 188 124 323L106 519L131 513L158 449L134 453L147 427L128 434L150 326L146 196ZM405 125Q358 177 376 323L396 520L365 500L343 477L371 482L354 436L369 438L348 321L356 210Z"
          />
        )}
        <g fill="none" strokeWidth="2" opacity=".52">
          {shorts ? (
            <>
              <path d="M83 155H415M48 425L212 445M292 447L447 425M245 141L263 272M239 141L224 251" />
              {Array.from({ length: 25 }, (_, i) => (
                <path key={i} d={'M' + (94 + i * 13) + ' 126v26'} />
              ))}
            </>
          ) : tank ? (
            <path d="M144 119Q195 240 110 220M355 119Q304 240 389 220M108 502Q246 530 393 502M188 51Q250 211 314 51" />
          ) : (
            <>
              <path
                d={
                  tee
                    ? 'M161 63Q250 158 339 63M81 90L130 230M422 90L369 230M17 225L107 265M483 225L393 265'
                    : 'M87 125Q154 165 124 323M414 125Q346 165 376 323M18 400L83 449M483 400L417 449M143 112Q250 230 357 112'
                }
              />
              <path d="M116 498H385M141 219L166 247M360 219L337 247M127 398L166 423M372 398L332 423" />
            </>
          )}
        </g>
        {hoodie && (
          <>
            <path d="M176 110Q188 37 250 37Q312 37 324 110L251 164Z" fill="#1a1c18" />
            <path d="M220 139V234M277 139V251M147 457L185 350H315L353 457Z" fill="none" />
            <path d="M153 446L185 362H315L347 446" strokeDasharray="4 3" fill="none" />
          </>
        )}
      </g>
      <g fill={['#33342e', '#242820', '#63354e', '#626846'].includes(colour) ? '#fffbe8' : '#23201c'}>
        <g transform={shorts ? 'translate(285 367)' : 'translate(282 192)'}>
          {kind === 'textile' ? (
            <text fontFamily="Georgia, serif" fontStyle="italic" fontSize="30">
              E.
            </text>
          ) : (
            <path transform="scale(.46)" d={kind === 'hood' ? florida : sprint} />
          )}
        </g>
      </g>
    </svg>
  );
}
