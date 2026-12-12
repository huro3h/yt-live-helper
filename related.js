(function () {
  'use strict';

  if (window.top !== window) return;

  const STYLE_ID = 'ylh-hide-live-related';
  const CSS = 'ytd-watch-flexy[should-stamp-chat] #secondary #related{display:none!important;}';

  function applyStyle(on) {
    const existing = document.getElementById(STYLE_ID);
    if (on) {
      if (existing) return;
      const s = document.createElement('style');
      s.id = STYLE_ID;
      s.textContent = CSS;
      (document.head || document.documentElement).appendChild(s);
    } else if (existing) {
      existing.remove();
    }
  }

  chrome.storage.local.get(['hideLiveRelated'], (stored) => {
    applyStyle(stored.hideLiveRelated !== false);
  });

  chrome.storage.onChanged.addListener((changes, area) => {
    if (area !== 'local' || !changes.hideLiveRelated) return;
    applyStyle(changes.hideLiveRelated.newValue !== false);
  });
})();
