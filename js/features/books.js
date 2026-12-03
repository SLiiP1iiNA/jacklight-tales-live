export function initBooks() {
  const nav = document.querySelector('.site-nav');
  document.addEventListener('jacklight:panel-opening', ({detail}) => {
    nav?.querySelectorAll('[data-panel]').forEach(button => {
      if (button.dataset.panel === detail.panelName && (!button.dataset.panelSection || button.dataset.panelSection === detail.trigger?.dataset.panelSection)) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
  });
  document.addEventListener('jacklight:panel-closed', () => nav?.querySelectorAll('[aria-current]').forEach(b => b.removeAttribute('aria-current')));
  document.addEventListener('jacklight:panel-opened', ({detail}) => {
    if (detail.panelName !== 'books') return;
    const room = detail.content.querySelector('.books-room'), dialog = room.querySelector('dialog');
    let trigger;
    room.querySelectorAll('[data-book-preview]').forEach(button => button.addEventListener('click', () => {
      trigger = button;
      const image = dialog.querySelector('img');
      image.src = button.dataset.bookPreview; image.alt = button.querySelector('img').alt;
      dialog.querySelector('a').href = image.src;
      dialog.showModal();
    }));
    dialog.querySelector('button').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => trigger?.focus());
  });
}
