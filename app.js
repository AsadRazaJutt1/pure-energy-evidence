// Tab switching with ARIA support
const tabButtons = Array.from(document.querySelectorAll('.tab-btn'));
const tabPanels = Array.from(document.querySelectorAll('.tab-panel'));

function activateTab(targetId) {
  tabButtons.forEach((btn) => {
    const isSelected = btn.getAttribute('aria-controls') === targetId;
    btn.setAttribute('aria-selected', String(isSelected));
  });
  tabPanels.forEach((panel) => {
    panel.hidden = panel.id !== targetId;
  });
  // Pause playing audio/video when switching tabs
  document.querySelectorAll('audio, video').forEach((media) => {
    if (!media.paused) media.pause();
  });
}

tabButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    activateTab(btn.getAttribute('aria-controls'));
    window.scrollTo({ top: document.querySelector('.tabs-nav').offsetTop - 4, behavior: 'smooth' });
  });
});

// Ensure only one audio player plays at a time
document.querySelectorAll('audio').forEach((player) => {
  player.addEventListener('play', () => {
    document.querySelectorAll('audio, video').forEach((other) => {
      if (other !== player && !other.paused) other.pause();
    });
  });
});

// Native <dialog> lightbox with progressive-enhancement light dismiss fallback
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxTitle = document.getElementById('lightbox-title');
const lightboxCaption = document.getElementById('lightbox-caption');

document.querySelectorAll('[data-lightbox-src]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    lightboxImg.src = trigger.getAttribute('data-lightbox-src');
    lightboxImg.alt = trigger.getAttribute('data-lightbox-title') || 'Evidence Photo';
    lightboxTitle.textContent = trigger.getAttribute('data-lightbox-title') || 'ثبوت کی تصویر';
    lightboxCaption.textContent = trigger.getAttribute('data-lightbox-caption') || '';
    lightbox.showModal();
  });
});

lightbox.addEventListener('close', () => {
  lightbox.returnValue = '';
});

// Fallback for browsers without <dialog closedby="any"> (e.g. Safari)
if (!('closedBy' in HTMLDialogElement.prototype)) {
  const outside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  lightbox.addEventListener('pointerdown', (e) => {
    pressedOutside = outside(e, lightbox);
  });
  lightbox.addEventListener('pointerup', (e) => {
    if (pressedOutside && outside(e, lightbox)) lightbox.close();
  });
}
