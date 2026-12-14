const photo = document.querySelector('#menu img'),
  items = [...document.querySelectorAll('input')],
  clear = document.querySelector('button');
document.querySelectorAll('details').forEach(
  (d) =>
    (d.ontoggle = () => {
      if (!d.open) return;
      if (photo.getAttribute('src') !== d.dataset.image + '.webp') {
        photo.srcset = d.dataset.srcset;
        photo.src = d.dataset.image + '.webp';
      }
      photo.alt = d.dataset.alt;
    }),
);
function tally() {
  const chosen = items.filter((item) => item.checked);
  document.querySelector('nav span').textContent = chosen.length;
  document.querySelector('[role=status]').textContent = chosen.length
    ? chosen.length === 1
      ? 'One dish selected'
      : chosen.length + ' dishes selected'
    : 'Your selections will appear here.';
  clear.hidden = !chosen.length;
  document.querySelector('ul').replaceChildren(
    ...chosen.map((item) => {
      const li = document.createElement('li');
      li.textContent = item.value;
      return li;
    }),
  );
}
items.forEach((item) => (item.onchange = tally));
clear.onclick = () => {
  items.forEach((item) => (item.checked = false));
  tally();
  document.querySelector('#selection a').focus();
};
