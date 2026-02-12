'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Cookie, Info, Check } from 'lucide-react';

type CookieCategory = {
  id: string;
  icon: string;
  title: string;
  summary: string;
  required: boolean;
  details: string;
  names: string[];
};

const categories: CookieCategory[] = [
  {
    id: 'essential',
    icon: '🔒',
    title: 'Essential',
    summary: 'Required for the site to work. Cannot be disabled.',
    required: true,
    details:
      'Essential cookies are set automatically when you visit our site. They power login sessions, the shopping cart, and CSRF security tokens. Without them the site will not function at all.',
    names: ['session_id', 'csrf_token', 'auth_token'],
  },
  {
    id: 'preferences',
    icon: '⚙️',
    title: 'Preferences',
    summary: 'Remember your settings so you do not have to re-enter them.',
    required: false,
    details:
      'Preference cookies store choices such as your language, display theme (dark / light), and default sort order. Disabling them means you may need to re-select those options each visit.',
    names: ['theme_mode', 'language', 'sort_pref'],
  },
  {
    id: 'analytics',
    icon: '📊',
    title: 'Analytics',
    summary: 'Help us understand how visitors use the site so we can improve it.',
    required: false,
    details:
      'Analytics cookies collect anonymised data about page views, session duration, and traffic sources. The data is aggregated and cannot be linked back to you personally. It helps us identify which features to build next.',
    names: ['_ga', '_gid', 'page_views'],
  },
  {
    id: 'marketing',
    icon: '📣',
    title: 'Marketing',
    summary: 'Used to show you relevant ads and measure campaign results.',
    required: false,
    details:
      'Marketing cookies may be set by third-party ad networks. They track whether you clicked an ad and help us measure campaign ROI. Turning them off does not stop ads from appearing — they will simply be less relevant.',
    names: ['ad_click_id', 'campaign_src', 'retarget'],
  },
];

export default function CookiesPage() {
  const [enabled, setEnabled] = useState<Record<string, boolean>>({
    essential: true,
    preferences: true,
    analytics: true,
    marketing: false,
  });
  const [expandedId, setExpandedId] = useState<string | null>('essential');
  const [savedMsg, setSavedMsg] = useState(false);

  const toggle = (id: string) => {
    if (id === 'essential') return;
    setEnabled((prev) => ({ ...prev, [id]: !prev[id] }));
    setSavedMsg(false);
  };

  const showSaved = () => {
    setSavedMsg(true);
    setTimeout(() => setSavedMsg(false), 3000);
  };

  const acceptAll = () => {
    setEnabled({ essential: true, preferences: true, analytics: true, marketing: true });
    showSaved();
  };

  const rejectAll = () => {
    setEnabled({ essential: true, preferences: false, analytics: false, marketing: false });
    showSaved();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white">
        <div className="container-custom py-14">
          <div className="flex items-center gap-4">
            <div className="bg-white bg-opacity-20 p-3 rounded-xl">
              <Cookie className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Cookie Policy</h1>
              <p className="text-amber-100 mt-1">Last updated — February 1, 2025</p>
            </div>
          </div>
          <p className="text-amber-100 max-w-2xl mt-5 text-sm md:text-base">
            We use cookies to improve your experience, analyse traffic, and personalise content. Use the controls below to choose which cookies you allow.
          </p>
        </div>
      </div>

      <div className="container-custom py-10">
        <div className="max-w-3xl mx-auto space-y-6">

          {/* What are cookies */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-5 flex gap-4">
            <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-800">
              <p className="font-semibold mb-1">What are cookies?</p>
              <p>
                Cookies are small text files stored on your device when you visit a website. They help sites remember information such as your login state, cart contents, and preferences. They do not contain personal data unless you provide it directly.
              </p>
            </div>
          </div>

          {/* Quick actions */}
          <div className="bg-white rounded-2xl shadow-sm border p-5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-gray-600 font-medium">Quickly update all cookie preferences:</p>
            <div className="flex gap-3">
              <button
                onClick={rejectAll}
                className="px-4 py-2 text-sm font-semibold border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Reject All
              </button>
              <button
                onClick={acceptAll}
                className="px-4 py-2 text-sm font-semibold bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Accept All
              </button>
            </div>
          </div>

          {/* Saved confirmation toast */}
          {savedMsg && (
            <div className="bg-green-50 border border-green-200 rounded-xl p-4 flex items-center gap-3">
              <Check className="w-5 h-5 text-green-600 flex-shrink-0" />
              <p className="text-sm text-green-800 font-medium">Your cookie preferences have been saved.</p>
            </div>
          )}

          {/* Category cards */}
          {categories.map((cat) => {
            const isOpen = expandedId === cat.id;
            const on = enabled[cat.id];

            return (
              <div key={cat.id} className="bg-white rounded-xl shadow-sm border overflow-hidden">
                {/* Row */}
                <div className="flex items-center gap-4 px-5 py-4">
                  <span className="text-2xl">{cat.icon}</span>

                  <div
                    className="flex-1 min-w-0 cursor-pointer"
                    onClick={() => setExpandedId(isOpen ? null : cat.id)}
                  >
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-bold text-gray-900">{cat.title}</h3>
                      {cat.required && (
                        <span className="text-xs font-semibold bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                          Required
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500 mt-0.5">{cat.summary}</p>
                  </div>

                  {/* Toggle */}
                  <button
                    onClick={() => toggle(cat.id)}
                    disabled={cat.required}
                    className={`relative w-12 h-6 rounded-full transition-colors duration-200 flex-shrink-0 ${
                      on ? 'bg-primary-600' : 'bg-gray-300'
                    } ${cat.required ? 'opacity-70 cursor-not-allowed' : 'cursor-pointer'}`}
                  >
                    <span
                      className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform duration-200 ${
                        on ? 'translate-x-6' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Expanded details */}
                {isOpen && (
                  <div className="border-t px-5 py-4 bg-gray-50">
                    <p className="text-sm text-gray-600 leading-relaxed">{cat.details}</p>
                    <div className="mt-3">
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Cookie names</p>
                      <div className="flex flex-wrap gap-2">
                        {cat.names.map((n) => (
                          <span key={n} className="text-xs bg-white border rounded-full px-3 py-1 text-gray-700 font-mono">
                            {n}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {/* Save button */}
          <div className="flex justify-center pt-2">
            <button
              onClick={showSaved}
              className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-8 py-3 rounded-lg transition-colors shadow-sm"
            >
              Save My Preferences
            </button>
          </div>

          {/* How we protect */}
          <div className="bg-white rounded-2xl shadow-sm border p-6">
            <h2 className="font-bold text-gray-900 text-lg mb-4">🛡️ How We Protect Your Data</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {[
                { title: 'Encrypted Storage', desc: 'Cookie data is encrypted using industry-standard TLS.' },
                { title: 'No PII Stored', desc: 'We never place personally identifiable information inside cookies.' },
                { title: 'Auto Cleanup', desc: 'Non-essential cookies are cleared automatically after 30 days.' },
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 rounded-xl p-4">
                  <p className="font-semibold text-gray-900 text-sm">{item.title}</p>
                  <p className="text-xs text-gray-500 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related */}
          <div className="pt-2 flex flex-wrap gap-4 text-sm border-t">
            <Link href="/privacy" className="text-primary-600 hover:text-primary-700 font-medium">Privacy Policy →</Link>
            <Link href="/terms" className="text-primary-600 hover:text-primary-700 font-medium">Terms of Service →</Link>
          </div>
        </div>
      </div>
    </div>
  );
}