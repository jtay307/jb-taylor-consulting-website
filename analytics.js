const measurementId = 'G-WTS69DZBP0';
const preferenceKey = 'jb-taylor-analytics';
const notice = document.getElementById('analytics-notice');
const preferences = document.getElementById('analytics-preferences');
const allow = document.getElementById('analytics-allow');
const decline = document.getElementById('analytics-decline');
let analyticsActive = false;
let openingPreferences = false;

function readPreference() {
  try {
    return localStorage.getItem(preferenceKey);
  } catch {
    return null;
  }
}

function startAnalytics() {
  if (analyticsActive) return;

  window['ga-disable-' + measurementId] = false;
  if (!window.gtag) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('set', 'allow_google_signals', false);
    window.gtag('set', 'allow_ad_personalization_signals', false);

    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + measurementId;
    document.head.append(tag);
  }
  window.gtag('config', measurementId);
  analyticsActive = true;
}

function stopAnalytics() {
  analyticsActive = false;
  window['ga-disable-' + measurementId] = true;
  for (const name of ['_ga', '_ga_' + measurementId.slice(2)]) {
    document.cookie = `${name}=; Max-Age=0; Path=/; Secure; SameSite=Lax`;
    document.cookie = `${name}=; Max-Age=0; Path=/; Domain=jbtaylorconsulting.com; Secure; SameSite=Lax`;
  }
}

function savePreference(choice) {
  try {
    localStorage.setItem(preferenceKey, choice);
  } catch {
    // The choice still applies to the current page when storage is unavailable.
  }
  if (choice === 'allow') startAnalytics();
  else stopAnalytics();

  notice.hidden = true;
  if (openingPreferences) preferences.focus();
  openingPreferences = false;
}

allow.addEventListener('click', () => savePreference('allow'));
decline.addEventListener('click', () => savePreference('decline'));
preferences.addEventListener('click', () => {
  openingPreferences = true;
  notice.hidden = false;
  allow.focus();
});

for (const link of document.querySelectorAll('[data-analytics-event]')) {
  link.addEventListener('click', () => {
    if (analyticsActive) window.gtag('event', link.dataset.analyticsEvent);
  });
}

preferences.hidden = false;
const preference = readPreference();
if (preference === 'allow') startAnalytics();
else if (preference !== 'decline') notice.hidden = false;
