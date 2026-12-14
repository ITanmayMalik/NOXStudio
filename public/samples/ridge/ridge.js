const rail = document.querySelector('.rail'),
  images = [...rail.children],
  captions = ['I', 'II', 'III', 'IV', 'V'];
let index = 0;
function update() {
  const i = images.findIndex(
    (img) =>
      Math.abs(img.getBoundingClientRect().left - rail.getBoundingClientRect().left) <
      rail.clientWidth * 0.44,
  );
  if (i < 0) return;
  index = i;
  document.querySelector('.controls span').textContent = captions[i] + '　' + images[i].dataset.title;
}
rail.addEventListener('scroll', update);
document.querySelectorAll('button').forEach(
  (btn, i) =>
    (btn.onclick = () => {
      index = (index + (i ? 1 : -1) + images.length) % images.length;
      rail.scrollLeft = images[index].offsetLeft - rail.offsetLeft;
      update();
    }),
);
