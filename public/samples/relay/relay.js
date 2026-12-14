const pause = document.querySelector('.ticker button');
pause.onclick = () => {
  pause.textContent = pause.parentElement.classList.toggle('paused') ? 'Play' : 'Pause';
};
const tabs = document.querySelectorAll('#fit button'),
  desc = document.querySelector('#fit p'),
  initial = desc.textContent;
tabs.forEach(
  (b, i) =>
    (b.onclick = () => {
      tabs.forEach((t) => t.setAttribute('aria-pressed', b === t));
      desc.textContent = i
        ? 'Close fit from the hip to the ankle. A high waistband holds the tights in place up the stadium steps.'
        : initial;
    }),
);
// Find the next Friday at 9 in Los Angeles, including across daylight saving changes.
const pacific = new Intl.DateTimeFormat('en-US', {
  timeZone: 'America/Los_Angeles',
  weekday: 'short',
  hour: 'numeric',
  hour12: false,
});
function nextDrop() {
  let target = Math.floor(Date.now() / 3600000) * 3600000;
  for (let hour = 0; hour < 170; hour++) {
    target += 3600000;
    const parts = pacific.formatToParts(target);
    if (
      parts.find((p) => p.type === 'weekday').value === 'Fri' &&
      Number(parts.find((p) => p.type === 'hour').value) === 9
    )
      return target;
  }
  throw new Error('Could not resolve Pacific time');
}
let target = nextDrop();
function tick() {
  if (target <= Date.now()) target = nextDrop();
  const seconds = Math.max(0, Math.floor((target - Date.now()) / 1000));
  document.querySelector('time').textContent = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
}
tick();
setInterval(tick, 1000);
