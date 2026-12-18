'use strict';
/**
 * Arcadia Dual-Mode Controller (Synchronous <head> loader — zero flicker).
 * Maintains two visual modes across the shared https://steveniotech.github.io origin:
 *   - Standalone Mode (default for direct visits): original io Tech blue-and-white branding.
 *   - Arcadia Mode (entered from Legends of Arcadia): approved RPG Academy visual design.
 * Persists Arcadia Mode across page navigation and browser refreshes via sessionStorage.
 */
(function () {
  var STORAGE_MODE = 'io_tech_visual_mode';
  var STORAGE_RETURN = 'io_tech_arcadia_return_url';
  var DEFAULT_ARCADIA_URL = 'https://io-tech-arcadia.netlify.app/';
  var params = new URLSearchParams(window.location.search);
  var explicit = (params.get('mode') || '').toLowerCase();
  var from = (params.get('from') || '').toLowerCase();
  var rawReturn = params.get('returnUrl');

  function sanitizeReturnUrl(urlStr) {
    if (!urlStr) return null;
    try {
      var parsed = new URL(urlStr);
      if (
        (parsed.protocol === 'https:' && parsed.hostname.endsWith('.netlify.app')) ||
        (parsed.protocol === 'http:' && (parsed.hostname === '127.0.0.1' || parsed.hostname === 'localhost'))
      ) {
        return parsed.toString();
      }
    } catch {
      return null;
    }
    return null;
  }

  var safeReturn = sanitizeReturnUrl(rawReturn);
  var mode = 'standalone';

  try {
    if (explicit === 'standalone') {
      sessionStorage.removeItem(STORAGE_MODE);
      sessionStorage.removeItem(STORAGE_RETURN);
      mode = 'standalone';
    } else if (explicit === 'arcadia' || from === 'arcadia') {
      sessionStorage.setItem(STORAGE_MODE, 'arcadia');
      if (safeReturn) sessionStorage.setItem(STORAGE_RETURN, safeReturn);
      mode = 'arcadia';
    } else if (sessionStorage.getItem(STORAGE_MODE) === 'arcadia') {
      mode = 'arcadia';
    }
  } catch {
    if (explicit === 'arcadia' || from === 'arcadia') mode = 'arcadia';
  }

  var html = document.documentElement;
  html.setAttribute('data-visual-mode', mode);
  if (mode === 'arcadia') {
    html.setAttribute('data-arcadia-theme', 'academy');
  }

  window.__IO_TECH_MODE__ = {
    mode: mode,
    isArcadia: mode === 'arcadia',
    getReturnUrl: function () {
      try {
        return safeReturn || sessionStorage.getItem(STORAGE_RETURN) || DEFAULT_ARCADIA_URL;
      } catch {
        return safeReturn || DEFAULT_ARCADIA_URL;
      }
    },
    withArcadiaParam: function (href) {
      if (mode !== 'arcadia' || !href) return href;
      try {
        var u = new URL(href, window.location.href);
        if (
          u.origin === window.location.origin ||
          u.hostname === 'steveniotech.github.io'
        ) {
          u.searchParams.set('mode', 'arcadia');
          return u.toString();
        }
      } catch {
        return href;
      }
      return href;
    },
    returnToArcadia: function () {
      var target = this.getReturnUrl();
      try {
        if (window.opener && !window.opener.closed) {
          window.opener.focus();
          window.close();
          return;
        }
      } catch {
        // Cross-origin opener blocked; navigate directly to saved Arcadia URL
      }
      window.location.assign(target);
    }
  };
})();
