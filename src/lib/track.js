const TOKEN = process.env.NEXT_PUBLIC_MIXPANEL;

const URLS = ['$current_url', '$referrer', '$initial_referrer', '$el_attr__href', 'current_url_search'];

const clean = (url) =>
  url.replace(/\?[^#]*/, (query) => {
    const kept = [...new URLSearchParams(query)].filter(([key]) => key === 'ref' || key.startsWith('utm_'));
    return kept.length ? `?${new URLSearchParams(kept)}` : '';
  });

const scrub = (event) => {
  for (const key of URLS) {
    const url = event.properties[key];
    if (typeof url === 'string' && !url.startsWith('mailto:')) event.properties[key] = clean(url);
  }
  return event;
};

const visit = typeof window === 'undefined' ? new URLSearchParams() : new URLSearchParams(window.location.search);

export const source = (visit.get('ref') || visit.get('utm_source') || '').slice(0, 40);

let ready;

export function start() {
  if (!TOKEN) return null;
  ready ??= import('mixpanel-browser/dist/mixpanel-core.cjs.js').then(({ default: mixpanel }) => {
    mixpanel.init(TOKEN, {
      persistence: 'localStorage',
      hooks: { before_send_events: scrub },
      autocapture: {
        pageview: 'url-with-path',
        click: true,
        rage_click: true,
        dead_click: false,
        scroll: true,
        page_leave: true,
        input: false,
        submit: false,
        capture_text_content: true,
      },
    });
    return mixpanel;
  }).catch(() => null);
  return ready;
}

export function track(name, props) {
  const page = window.location.pathname;
  start()?.then((mixpanel) => mixpanel?.track(name, { page, ...props }, { transport: 'sendBeacon', send_immediately: true }));
}
