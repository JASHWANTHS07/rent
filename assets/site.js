// Gallery: hide photo slots whose file doesn't exist yet, open photos in a lightbox.
const figs = [...document.querySelectorAll('.gallery figure:not(.tour-tile)')];
const empty = document.querySelector('.gallery-empty');
const box = document.querySelector('.lightbox');
const big = box?.querySelector('img');
let shown = [];
let i = 0;

function drop(fig) {
  fig.remove();
  if (!document.querySelector('.gallery figure') && empty) empty.hidden = false;
}

function open(n) {
  shown = [...document.querySelectorAll('.gallery img')];
  i = (n + shown.length) % shown.length;
  big.src = shown[i].src;
  big.alt = shown[i].alt;
  if (!box.open) box.showModal();
}

figs.forEach(fig => {
  const img = fig.querySelector('img');
  if (img.complete && img.naturalWidth === 0) drop(fig);
  else img.addEventListener('error', () => drop(fig));
  fig.querySelector('button').addEventListener('click', () =>
    open([...document.querySelectorAll('.gallery img')].indexOf(img)));
});

box?.addEventListener('click', e => {
  if (e.target === box || e.target.matches('[data-close]')) box.close();
  if (e.target.matches('[data-prev]')) open(i - 1);
  if (e.target.matches('[data-next]')) open(i + 1);
});
box?.addEventListener('keydown', e => {
  if (e.key === 'ArrowLeft') open(i - 1);
  if (e.key === 'ArrowRight') open(i + 1);
});
