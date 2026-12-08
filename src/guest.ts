// Guest name logic shared by the admin link generator and the invitation.
// Personal links look like /{name}?prefix={prefix} (older links: /?prefix=..&name=..).

// "Dear" is only a greeting style, so it adds nothing to the name itself.
export const getDisplayName = (prefix: string, name: string) => {
  const n = name.trim().replace(/\s+/g, ' ');
  if (!n) return '';
  switch (prefix) {
    case 'Family': return `${n} and Family`;
    case 'Dear':
    case '': return n;
    default: return `${prefix} ${n}`;
  }
};

const safeDecode = (s: string) => {
  try { return decodeURIComponent(s); } catch { return s; }
};

// The guest's display name from the current URL, or '' when there is none.
export const getGuestDisplayName = () => {
  if (typeof window === 'undefined') return '';
  const params = new URLSearchParams(window.location.search);
  const prefix = (params.get('prefix') || '').trim();
  const path = window.location.pathname.replace(/^\/+|\/+$/g, '');
  const name = path && path !== 'admin' && !path.includes('/') ? safeDecode(path) : params.get('name') || '';
  return getDisplayName(prefix, name);
};
