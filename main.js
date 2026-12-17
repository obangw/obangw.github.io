'use strict';
// All author names are present even when JavaScript is unavailable.
for (const button of document.querySelectorAll('.reveal')) {
  const byline = document.getElementById(button.getAttribute('aria-controls'));
  const etc = button.previousElementSibling;
  function toggle(open) {
    button.setAttribute('aria-expanded', String(open));
    byline.hidden = !open;
    etc.hidden = open;
    button.textContent = open ? button.dataset.less : button.dataset.more;
  }
  button.hidden = false;
  toggle(false);
  button.addEventListener('click', () => toggle(byline.hidden));
}
const dialog = document.querySelector('dialog');
if (dialog && typeof dialog.showModal === 'function') {
  const photo = dialog.querySelector('img');
  for (const link of document.querySelectorAll('.preview')) {
    link.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      photo.src = link.href;
      photo.alt = link.querySelector('img').alt;
      dialog.showModal();
    });
  }
  dialog.addEventListener('click', event => {
    if (event.target === dialog || event.target === photo) dialog.close();
  });
  dialog.addEventListener('close', () => photo.removeAttribute('src'));
}
