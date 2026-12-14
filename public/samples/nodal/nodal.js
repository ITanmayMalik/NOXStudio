const answers = [
  [
    'Account setup',
    'Have the start date, device type and shared folders ready. An office manager can confirm access.',
  ],
  [
    'Network support',
    'Check whether the issue affects Wi-Fi, wired desks or both. Record the floor and room where the connection drops.',
  ],
  [
    'Backup recovery',
    'Note the last working version, the original folder and the file name. Avoid saving over the file.',
  ],
];
document.querySelector('select').onchange = function () {
  const [title, copy] = answers[this.selectedIndex];
  document.querySelector('h3').textContent = title;
  document.querySelector('#finder p').textContent = copy;
};
function markCurrent() {
  document.querySelectorAll('nav a').forEach((a) => {
    if (a.hash === (location.hash || '#top')) a.setAttribute('aria-current', 'location');
    else a.removeAttribute('aria-current');
  });
}
window.addEventListener('hashchange', markCurrent);
markCurrent();
