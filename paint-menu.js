(() => {
  const nav = document.getElementById('top-nav');
  const button = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  function sync() {
    const open = nav.classList.contains('menu-open');
    links.inert = !open;
    button.querySelector('.paint-button-label').textContent = open ? 'ZU' : 'MENÜ';
  }
  new MutationObserver(sync).observe(nav, {attributes:true,attributeFilter:['class']});
  sync();
})();
