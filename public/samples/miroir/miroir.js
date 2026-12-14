const items = [...document.querySelectorAll('article')],
  filters = document.querySelectorAll('.filters button'),
  drawer = document.querySelector('dialog'),
  openBag = document.querySelector('#open'),
  list = document.querySelector('ul');
filters.forEach(
  (b, i) =>
    (b.onclick = () => {
      filters.forEach((btn) => btn.setAttribute('aria-pressed', btn === b));
      items.forEach((item) => (item.hidden = i !== 0 && Number(item.dataset.group) !== i));
      document.querySelector('[role=status]').textContent =
        items.filter((item) => !item.hidden).length + ' styles';
    }),
);
openBag.onclick = () => drawer.showModal();
document.querySelectorAll('dialog>button').forEach((b) => (b.onclick = () => drawer.close()));
function count() {
  openBag.textContent = 'Bag (' + list.children.length + ')';
  document.querySelector('#empty').hidden = !!list.children.length;
}
items.forEach(
  (item) =>
    (item.querySelector('button').onclick = () => {
      const li = document.createElement('li'),
        remove = document.createElement('button');
      li.textContent = item.querySelector('h2').textContent + ' / ' + item.querySelector('select').value;
      remove.textContent = 'Remove';
      remove.onclick = () => {
        li.remove();
        count();
        document.querySelector('#back').focus();
      };
      li.append(remove);
      list.append(li);
      count();
      drawer.showModal();
    }),
);
