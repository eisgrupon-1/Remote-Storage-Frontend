// Unregister any previous service worker controlling this page.
export function unregister() {
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.ready
      .then(registration => registration.unregister())
      .catch(console.error);
  }
}
