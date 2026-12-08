import React, { useState } from 'react';
import { Check, Link as LinkIcon, FileText, Sparkles } from 'lucide-react';

// Same couple as the engagement invitation (see groomName / brideName in i18n.tsx).
const GROOM_NAME = 'Shashika';
const BRIDE_NAME = 'Hasini';

const PREFIXES = ['Mr.', 'Mrs.', 'Miss', 'Mr. & Mrs.', 'Family', 'Dear'] as const;

// Name shown on the invitation itself. "Dear" adds nothing here: it is only a greeting style.
const getDisplayName = (prefix: string, name: string) => {
  const n = name.trim().replace(/\s+/g, ' ');
  if (!n) return '';
  switch (prefix) {
    case 'Family': return `${n} and Family`;
    case 'Dear': return n;
    default: return `${prefix} ${n}`;
  }
};

// The message already opens with "Dear", so this never produces "Dear Dear …".
const getGreeting = (displayName: string) => `Dear ${displayName} ❤️`;

const buildMessage = (displayName: string, link: string) => `${getGreeting(displayName)}

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our engagement invitation and all the event details through the link below 🌐:

${link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${GROOM_NAME} & ${BRIDE_NAME}`;

type Generated = { link: string; displayName: string; message: string };

const fieldClass =
  'w-full h-12 px-4 rounded-xl border border-stone-200 bg-stone-50 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition-all';
const labelClass = 'text-sm font-medium text-stone-600 uppercase tracking-widest';

export const Admin: React.FC = () => {
  const [prefix, setPrefix] = useState<string>('Mr.');
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<Generated | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const generate = (e?: React.FormEvent) => {
    e?.preventDefault();
    const name = guestName.trim().replace(/\s+/g, ' ');
    if (!name) return;
    const link = `${window.location.origin}/${encodeURIComponent(name)}?prefix=${encodeURIComponent(prefix)}`;
    const displayName = getDisplayName(prefix, name);
    setGenerated({ link, displayName, message: buildMessage(displayName, link) });
  };

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToast(label);
      setTimeout(() => setToast(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
      setToast('Copy failed. Select and copy manually.');
      setTimeout(() => setToast(null), 3000);
    }
  };

  return (
    <div className="min-h-screen bg-brand-ivory text-stone-800 p-6 md:p-12 font-sans flex items-center justify-center">
      <div className="max-w-2xl w-full bg-white rounded-3xl shadow-xl p-8 border border-[#D4AF37]/30">
        <h1 className="text-3xl font-serif text-center mb-8 text-stone-800">Engagement Invitation Link Generator</h1>

        <form onSubmit={generate} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label htmlFor="prefix" className={labelClass}>Prefix</label>
              <select id="prefix" value={prefix} onChange={(e) => { setPrefix(e.target.value); setGenerated(null); }} className={fieldClass}>
                {PREFIXES.map((p) => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
            </div>

            <div className="md:col-span-2 space-y-2">
              <label htmlFor="guestName" className={labelClass}>Guest Name</label>
              <input
                id="guestName"
                type="text"
                placeholder="e.g. Sanjaya"
                value={guestName}
                onChange={(e) => { setGuestName(e.target.value); setGenerated(null); }}
                className={fieldClass}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!guestName.trim()}
            className="w-full h-12 flex items-center justify-center gap-2 bg-stone-800 hover:bg-black text-[#D4AF37] disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-medium transition-all"
          >
            <Sparkles className="w-4 h-4" />
            Generate Link
          </button>
        </form>

        <div className="pt-6 mt-6 border-t border-stone-100 space-y-5">
          <div className="space-y-2">
            <span className={labelClass}>Greeting</span>
            <p className="font-serif text-xl text-stone-800 min-h-[1.75rem]">
              {generated ? getGreeting(generated.displayName) : <span className="text-stone-300 text-base">Generate a link to see the preview</span>}
            </p>
            {generated && (
              <p className="text-sm text-stone-500">
                On the invitation: <span className="italic">We cordially invite</span>{' '}
                <span className="font-medium text-stone-700">{generated.displayName}</span>
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label htmlFor="link" className={labelClass}>Generated Link</label>
            <div className="flex flex-col sm:flex-row gap-2">
              <input
                id="link"
                type="text"
                readOnly
                value={generated?.link ?? ''}
                onFocus={(e) => e.currentTarget.select()}
                className="w-full h-12 px-4 rounded-xl border border-stone-200 bg-stone-50 text-stone-600 text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => generated && copy(generated.link, 'Link copied!')}
                disabled={!generated}
                className="h-12 px-6 flex items-center justify-center gap-2 bg-stone-800 hover:bg-black text-[#D4AF37] disabled:opacity-50 disabled:cursor-not-allowed rounded-xl font-medium transition-all sm:min-w-[160px]"
              >
                <LinkIcon className="w-4 h-4" />
                Copy Link Only
              </button>
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="message" className={labelClass}>Full Message</label>
            <textarea
              id="message"
              readOnly
              value={generated?.message ?? ''}
              rows={14}
              className="w-full p-4 rounded-xl border border-stone-200 bg-stone-50 text-stone-600 text-sm outline-none resize-none"
            />
            <button
              type="button"
              onClick={() => generated && copy(generated.message, 'Message copied!')}
              disabled={!generated}
              className="w-full h-12 flex items-center justify-center gap-2 bg-[#D4AF37] hover:bg-[#C5A030] disabled:opacity-50 disabled:cursor-not-allowed text-white rounded-xl font-medium shadow-lg hover:shadow-xl transition-all"
            >
              <FileText className="w-5 h-5" />
              Copy Full Message
            </button>
          </div>
        </div>
      </div>

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-stone-800 text-white text-sm px-5 py-3 rounded-full shadow-xl"
        >
          <Check className="w-4 h-4 text-[#D4AF37]" />
          {toast}
        </div>
      )}
    </div>
  );
};
