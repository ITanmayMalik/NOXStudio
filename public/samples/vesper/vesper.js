const month = new Date();
month.setDate(1);
const days = document.querySelector('#days'),
  out = document.querySelector('output');
let selected = '';
function paint() {
  document.querySelector('h3').textContent = month.toLocaleDateString('en-US', {
    month: 'long',
    year: 'numeric',
  });
  days.replaceChildren();
  for (const d of 'SMTWTFS') {
    const s = document.createElement('span');
    s.textContent = d;
    days.append(s);
  }
  for (let i = 0; i < month.getDay(); i++) days.append(document.createElement('span'));
  for (let n = 1; n <= new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate(); n++) {
    const b = document.createElement('button'),
      date = new Date(month.getFullYear(), month.getMonth(), n).toLocaleDateString('en-US', {
        dateStyle: 'full',
      });
    b.textContent = n;
    b.setAttribute('aria-label', date);
    b.setAttribute('aria-pressed', date === selected);
    b.onclick = () => {
      selected = date;
      out.textContent = 'Proposed date · ' + date;
      days.querySelectorAll('button').forEach((t) => t.setAttribute('aria-pressed', t === b));
    };
    days.append(b);
  }
}
document.querySelectorAll('button').forEach(
  (b, i) =>
    (b.onclick = () => {
      month.setMonth(month.getMonth() + (i ? 1 : -1));
      paint();
    }),
);
paint();
