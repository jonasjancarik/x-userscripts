// ==UserScript==
// @name         X.com Muted Post Hider
// @namespace    http://tampermonkey.net/
// @version      0.7.1
// @updateURL    https://raw.githubusercontent.com/jonasjancarik/x-userscripts/main/hide-muted-posts.user.js
// @downloadURL  https://raw.githubusercontent.com/jonasjancarik/x-userscripts/main/hide-muted-posts.user.js
// @description  Hide X's English muted-account notices in conversations and timelines.
// @match        https://x.com/*
// @match        https://twitter.com/*
// @grant        none
// ==/UserScript==

(() => {
  const notice = 'This Post is from an account you muted.';
  const marker = 'data-muted-notice';
  const style = document.createElement('style');
  style.textContent = '[' + marker + '] { display: none !important; }';
  document.head.append(style);

  function update() {
    const matches = new Set();
    for (const button of document.querySelectorAll('button, [role="button"]')) {
      if (button.textContent.trim() !== 'View') continue;
      let row;
      for (let el = button.parentElement; el && el !== document.body; el = el.parentElement) {
        const text = el.textContent.trim();
        if (text === 'View') continue;
        if (text.replace(/\s*View$/, '') !== notice) break;
        row = el;
        if (el.matches('article, li, [role="listitem"]')) break;
      }
      if (row) matches.add(row);
    }
    // X can reuse a timeline row for a different post.
    for (const row of document.querySelectorAll('[' + marker + ']')) {
      if (!matches.has(row)) row.removeAttribute(marker);
    }
    for (const row of matches) row.toggleAttribute(marker, true);
  }

  let pending = false;
  new MutationObserver(() => {
    if (pending) return;
    pending = true;
    requestAnimationFrame(() => {
      pending = false;
      update();
    });
  }).observe(document.body, { childList: true, subtree: true, characterData: true });
  update();
})();
