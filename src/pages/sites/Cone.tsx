export function Cone({ colour }: { colour: string }) {
  return (
    <svg viewBox="0 0 260 385" aria-hidden="true">
      <path d="M34 164h192L130 372Z" fill="#edae4c" stroke="currentColor" strokeWidth="7" />
      {Array.from({ length: 6 }, (_, i) => (
        <g key={i} stroke="currentColor" strokeWidth="4">
          <path
            d={'M' + (54 + i * 11) + ' ' + (201 + i * 24) + ' l' + (90 - i * 13) + ' -' + (34 - i * 4)}
          />
          <path
            d={'M' + (205 - i * 11) + ' ' + (201 + i * 24) + ' l-' + (90 - i * 13) + ' -' + (34 - i * 4)}
          />
        </g>
      ))}
      <path
        d="M27 129C18 -12 231 -35 235 126C262 157 245 198 217 187Q189 182 188 237Q163 265 158 222Q163 166 126 185Q94 201 85 180Q53 204 28 181Q1 165 27 129Z"
        fill={colour}
        stroke="currentColor"
        strokeWidth="7"
      />
      <path d="M56 109Q59 56 119 44" fill="none" stroke="#fff7dd" strokeWidth="11" />
      {Array.from({ length: 9 }, (_, i) => (
        <path
          key={i}
          d={'M' + (72 + ((i * 37) % 123)) + ' ' + (65 + ((i * 49) % 89)) + 'l12 ' + (i % 2 ? 10 : -10)}
          stroke="currentColor"
          strokeWidth="5"
        />
      ))}
    </svg>
  );
}
