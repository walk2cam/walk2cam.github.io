(() => {
  'use strict';

  const datasetUrl = window.WALK2CAM_CONFIG?.datasetUrl?.trim();
  if (datasetUrl && URL.canParse(datasetUrl)) {
    const url = new URL(datasetUrl);
    if (url.protocol === 'https:') {
      document.querySelectorAll('[data-dataset-link]').forEach(link => {
        link.href = url.href;
        link.hidden = false;
      });
      document.getElementById('zenodo-pending').hidden = true;
    }
  }

  const figureLink = document.getElementById('view-figure');
  const dialog = document.getElementById('figure-dialog');
  if (typeof dialog.showModal === 'function') {
    const closeFigure = dialog.querySelector('.figure-close');
    const image = closeFigure.querySelector('img');

    figureLink.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = figureLink.href;
      dialog.showModal();
      document.body.classList.add('dialog-open');
    });

    closeFigure.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener('close', () => {
      document.body.classList.remove('dialog-open');
      figureLink.focus({ preventScroll: true });
    });
  }

  const copy = document.getElementById('copy-citation');
  const bibtex = document.getElementById('bibtex');
  const status = document.getElementById('copy-status');
  let resetTimer;

  copy.hidden = false;
  copy.addEventListener('click', async () => {
    clearTimeout(resetTimer);
    try {
      await navigator.clipboard.writeText(bibtex.textContent.trim());
      copy.textContent = 'Copied';
      status.textContent = 'BibTeX copied to clipboard.';
    } catch {
      const selection = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(bibtex);
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = 'Selected';
      status.textContent = 'BibTeX selected. Use your browser copy command or download the file.';
    }
    resetTimer = setTimeout(() => {
      copy.textContent = 'Copy BibTeX';
      status.textContent = '';
    }, 2500);
  });
})();
