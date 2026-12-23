// Basic consent mode. Queue defaults synchronously, before any Google code exists.
(() => {
  'use strict';
  if (window.dabConsentReady) return;
  window.dabConsentReady = true;
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  window.gtag = gtag;
  const denied = {
    analytics_storage: 'denied', ad_storage: 'denied',
    ad_user_data: 'denied', ad_personalization: 'denied',
    personalization_storage: 'denied'
  };
  gtag('consent', 'default', {...denied});
  const key = 'dab-analytics-v2';
  const lifetime = 90 * 86400000;
  const src = 'https://www.googletagmanager.com/gtm.js?id=GTM-TDNKDGRK';
  const hosts = ['https://www.duniaadabaiknya.com','https://duniaadabaiknya.com'];
  // Opt-out flag for the existing destination only. Never issue config or event.
  const disabled = 'ga-disable-G-W6ZX347MRF';
  window[disabled] = true;
  let started = false, timer, status, allow, deny;

  function read() {
    try {
      const saved = JSON.parse(localStorage.getItem(key));
      if (saved && ['yes','no'].includes(saved.value) &&
          Number.isSafeInteger(saved.until) && saved.until > Date.now() &&
          saved.until <= Date.now() + lifetime) return saved;
    } catch {}
    return null;
  }
  function cleanContext() {
    if (!hosts.includes(location.origin) || location.search ||
        !['/','/index.html'].includes(location.pathname) ||
        !['','#beranda','#video','#kabar'].includes(location.hash)) return false;
    if (!document.referrer) return true;
    try {
      const ref = new URL(document.referrer);
      return hosts.includes(ref.origin) && !ref.search && !ref.hash && ref.pathname === '/';
    } catch { return false; }
  }
  // Keep URLs with parameters out of automatic outbound click measurement.
  // This leaves the browser's native link navigation intact.
  function guardLink(event) {
    const link = event.target.closest?.('a[href]');
    if (!started || !link || link.origin === location.origin) return;
    if (link.search || link.hash || link.username || link.password ||
        /%40|%3f|%23|%25|[^/]+@/i.test(link.pathname)) event.stopImmediatePropagation();
  }
  function enable() {
    if (started || read()?.value !== 'yes' || !cleanContext()) return;
    started = true;
    window[disabled] = false;
    gtag('set', {
      allow_google_signals: false, allow_ad_personalization_signals: false,
      ads_data_redaction: true, url_passthrough: false,
      page_location: location.origin + '/', page_referrer: '',
      cookie_domain: 'none', cookie_expires: lifetime / 1000, cookie_update: false
    });
    gtag('consent', 'update', {...denied, analytics_storage: 'granted'});
    gtag('js', new Date());
    const script = document.createElement('script');
    script.async = true;
    script.referrerPolicy = 'no-referrer';
    script.src = src;
    script.onerror = () => {
      status.textContent = 'Izin diberikan. Google Analytics tidak dapat dimuat.';
    };
    document.head.appendChild(script);
  }
  function stop() {
    window[disabled] = true;
    if (started) gtag('consent', 'update', {...denied});
    // Delete only the host-only GA cookies used by this destination.
    for (const name of ['_ga', '_ga_W6ZX347MRF']) {
      try { document.cookie = name + '=; Max-Age=0; Path=/; Secure; SameSite=Lax'; } catch {}
    }
    if (started) location.reload();
  }
  function sync() {
    clearTimeout(timer);
    const saved = read();
    const permitted = saved?.value === 'yes';
    deny.textContent = permitted ? 'Tarik izin' : 'Tolak';
    allow.hidden = permitted;
    status.textContent = permitted
      ? (cleanContext() ? 'Izin analitik diberikan.' : 'Izin tersimpan. Analitik tidak dimuat pada alamat atau rujukan ini.')
      : (saved ? 'Analitik ditolak.' : '');
    if (saved) timer = setTimeout(sync, Math.min(86400000, saved.until - Date.now()));
    if (permitted && started && !cleanContext()) stop();
    else if (permitted) enable();
    else stop();
  }
  function choose(value) {
    try {
      localStorage.setItem(key, JSON.stringify({value, until: Date.now() + lifetime}));
      if (read()?.value !== value) throw Error();
    } catch {
      try { localStorage.removeItem(key); } catch {}
      status.textContent = 'Pilihan tidak dapat disimpan. Analitik dinonaktifkan.';
      stop();
      return;
    }
    sync();
    if (window.Swal?.getPopup()?.contains(status)) Swal.close();
  }
  document.addEventListener('DOMContentLoaded', () => {
    status = document.getElementById('privacy-state');
    deny = document.getElementById('deny-analytics');
    allow = document.getElementById('allow-analytics');
    if (!status || !allow || !deny || !hosts.includes(location.origin)) return;
    deny.addEventListener('click', () => choose('no'));
    allow.addEventListener('click', () => choose('yes'));
    const panel = document.querySelector('.privacy');
    const opener = document.getElementById('privacy-open');
    function showOptions() {
      if (!window.Swal) {
        panel.hidden = !panel.hidden;
        if (!panel.hidden) deny.focus();
        return;
      }
      if (Swal.isVisible()) return;
      panel.querySelector('details').open = false;
      panel.hidden = false;
      Swal.fire({
        titleText: 'Pilihan analitik',
        html: panel,
        customClass: {popup: 'privacy-popup'},
        showConfirmButton: false, showCloseButton: true,
        closeButtonAriaLabel: 'Tutup tanpa mengubah pilihan',
        focusConfirm: false, heightAuto: false,
        animation: !matchMedia('(prefers-reduced-motion: reduce)').matches
      });
    }
    opener.hidden = false;
    opener.addEventListener('click', showOptions);
    window.addEventListener('click', guardLink, true);
    window.addEventListener('auxclick', guardLink, true);
    window.addEventListener('hashchange', sync);
    window.addEventListener('storage', e => { if (e.key === key || e.key === null) sync(); });
    window.addEventListener('pageshow', e => { if (e.persisted) sync(); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) sync(); });
    sync();
    if (!read() && window.Swal) showOptions();
  });
})();
