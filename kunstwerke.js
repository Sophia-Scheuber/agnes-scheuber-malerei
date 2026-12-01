(() => {
  const toggle = document.getElementById('collection-toggle');
  const more = document.getElementById('collection-more');
  const beginningsToggle = document.getElementById('beginnings-toggle');
  const beginnings = document.getElementById('kunstwerke-kategorien');
  function setBeginnings(opening) {
    if (opening) beginnings.querySelectorAll('img[data-original-src]').forEach(img => {
      img.src = img.dataset.originalSrc;
      delete img.dataset.originalSrc;
    });
    beginnings.hidden = !opening;
    beginningsToggle.setAttribute('aria-expanded', String(opening));
    beginningsToggle.innerHTML = 'Meine Anfänge <span aria-hidden="true">' + (opening ? '−' : '+') + '</span>';
  }
  beginningsToggle.addEventListener('click', () => setBeginnings(beginnings.hidden));
  toggle.addEventListener('click', () => {
    const opening = toggle.getAttribute('aria-expanded') !== 'true';
    if (opening) more.querySelectorAll('img[data-src]').forEach(img => {
      img.srcset = img.dataset.srcset;
      img.src = img.dataset.src;
      delete img.dataset.src;
      delete img.dataset.srcset;
    });
    more.hidden = !opening;
    if (!opening) setBeginnings(false);
    toggle.setAttribute('aria-expanded', String(opening));
    toggle.innerHTML = opening ? 'Weniger <span aria-hidden="true">−</span>' : 'Weitere <span aria-hidden="true">+</span>';
    if (!opening) toggle.scrollIntoView({block:'center'});
  });
  const dialog = document.getElementById('collection-dialog');
  const image = dialog.querySelector('img');
  document.querySelectorAll('.collection-art').forEach(button => button.addEventListener('click', () => {
    image.src = button.dataset.full;
    dialog.showModal();
    document.body.classList.add('collection-modal-open');
  }));
  dialog.querySelector('button').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { document.body.classList.remove('collection-modal-open'); image.removeAttribute('src'); });
})();
