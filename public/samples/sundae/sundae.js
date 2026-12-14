const flavours = [
  [
    'pistachio',
    'Roasted pistachio with a pinch of sea salt.',
    'Try berry ripple on top for a tart finish.',
  ],
  [
    'berry',
    'Strawberry ice cream streaked with raspberry jam.',
    'Add fudge waffle for chocolate and berries.',
  ],
  ['waffle', 'Dark cocoa with crisp bits of waffle cone.', 'Add pistachio crunch for a salty bite.'],
];
let active = 0;
const select = document.querySelector('select'),
  photo = document.querySelector('figure img');
document.querySelectorAll('button').forEach(
  (button, i) =>
    (button.onclick = () => {
      active = (active + (i ? 1 : -1) + flavours.length) % flavours.length;
      photo.src = flavours[active][0] + '.webp';
      photo.alt = select.options[active].textContent + ' ice cream';
      document.querySelector('h3').textContent = select.options[active].textContent;
      document.querySelector('figure p').textContent = flavours[active][1];
    }),
);
select.onchange = () =>
  (document.querySelector('[role=status]').textContent = flavours[select.selectedIndex][2]);
