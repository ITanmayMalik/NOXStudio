document.querySelector('#day').textContent = new Intl.DateTimeFormat('en-US', {
  weekday: 'long',
  month: 'long',
  day: 'numeric',
  timeZone: 'America/Chicago',
}).format(new Date());
const slots = document.querySelectorAll('button'),
  bread = [...document.querySelectorAll('li')].map((li) => li.firstChild.textContent.trim());
slots.forEach(
  (b, i) =>
    (b.onclick = () => {
      slots.forEach((t) => t.setAttribute('aria-pressed', t === b));
      document.querySelector('[role=status]').textContent = bread.slice(0, i + 1).join(' • ');
    }),
);
