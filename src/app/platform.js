// Safari can allow pinch zoom despite the viewport metadata.
function cancelGesture(event) {
  if (event.cancelable) event.preventDefault();
}
for (const gesture of ['gesturestart', 'gesturechange']) {
  document.addEventListener(gesture, cancelGesture, { passive: false });
}
document.addEventListener('touchmove', (event) => {
  if (event.touches.length > 1) cancelGesture(event);
}, { passive: false });

export function registerOfflineWorker() {
  if (!import.meta.env.PROD || !('serviceWorker' in navigator)) return;
  const register = () => {
    navigator.serviceWorker.register(new URL('./sw.js', document.baseURI))
      .catch((error) => console.warn('Офлайн-режим недоступен', error));
  };
  if (document.readyState === 'complete') register();
  else window.addEventListener('load', register, { once: true });
}
