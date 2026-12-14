// ==UserScript==
// @name         Hide promoted posts on X
// @namespace    local.x.timeline
// @version      1.0.1
// @updateURL    https://raw.githubusercontent.com/jonasjancarik/x-userscripts/main/hide-x-ads.user.js
// @downloadURL  https://raw.githubusercontent.com/jonasjancarik/x-userscripts/main/hide-x-ads.user.js
// @description  Hide posts marked as promoted on X and Twitter.
// @match        https://x.com/*
// @match        https://twitter.com/*
// @run-at       document-end
// @grant        none
// ==/UserScript==

(() => {
  const style = document.createElement('style');
  style.textContent = 'article:has(a[id$="-promoted"]) { display: none !important; }';
  document.head.append(style);
})();
