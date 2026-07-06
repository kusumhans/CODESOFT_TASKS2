// Plain DOM-manipulation toast system (no React state involved).
// Demonstrates document.createElement, appendChild, classList.add/remove,
// and setTimeout-driven enter/exit transitions.

function getContainer() {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }
  return container;
}

/**
 * Show a transient toast notification.
 * @param {string} message
 * @param {'success'|'danger'|'info'} type
 */
export function showToast(message, type = 'success') {
  const container = getContainer();

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  container.appendChild(toast);

  // Force a reflow-triggered transition-in on next frame
  requestAnimationFrame(() => {
    toast.classList.add('toast-show');
  });

  // Auto-dismiss
  setTimeout(() => {
    toast.classList.remove('toast-show');
    toast.classList.add('toast-hide');
    setTimeout(() => {
      if (toast.parentNode === container) {
        container.removeChild(toast);
      }
    }, 260);
  }, 2200);
}
