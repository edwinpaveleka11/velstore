'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Shield, ChevronDown, ChevronUp, Mail } from 'lucide-react';

const sections = [
  {
    id: 'collect',
    title: '1. Information We Collect',
    content: [
      'We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support:',
      '• Full name, email address, phone number, and physical / shipping address.',
      '• Account credentials — your email and a hashed version of your password (we never store plain-text passwords in production).',
      '• Payment details processed securely through our payment provider. We do not store full card numbers on our servers.',
      '• Messages and feedback you send to our support team.',
      'We also collect information automatically when you use our platform:',
      '• Pages visited, time spent, search queries, and products you interact with.',
      '• Device type, operating system, browser version, and IP address.',
      '• General geographic location inferred from your IP address.',
      '• Cookie and session data — see our Cookie Policy for full details.',
    ],
  },
  {
    id: 'use',
    title: '2. How We Use Your Information',
    content: [
      '• Order Fulfillment — processing purchases, arranging shipping, and sending order status updates.',
      '• Account Management — creating your account, verifying your identity, and personalizing recommendations.',
      '• Communication — transactional emails such as receipts and password resets, plus optional promotional newsletters (only with your consent).',
      '• Site Improvement — analyzing usage patterns to fix bugs and improve the shopping experience.',
      '• Security — detecting fraud, preventing unauthorized access, and protecting your account.',
      '• Legal Compliance — meeting obligations under applicable laws and regulations.',
    ],
  },
  {
    id: 'share',
    title: '3. How We Share Your Information',
    content: [
      'We do not sell your personal data. We may share it only in these situations:',
      '• Service Providers — trusted partners who help us operate (payment processors, shipping carriers, cloud hosts). They receive only what is necessary.',
      '• Business Transfers — if LuxeShop is acquired or merged, your data may transfer to the new entity.',
      '• Legal Obligations — when required by a court order or government authority.',
      '• Safety — to protect the rights, property, or safety of LuxeShop, our users, or the public.',
      '• With Your Consent — for any other purpose, we will always ask first.',
    ],
  },
  {
    id: 'retention',
    title: '4. Data Retention',
    content: [
      'We keep your data only as long as needed:',
      '• Active accounts — retained for the lifetime of the account plus up to 7 years after closure for legal / financial compliance.',
      '• Accounts inactive for more than 24 months — we will notify you and may eventually delete the data.',
      '• Transaction records — kept for 7 years as required by financial regulations.',
      '• Anonymized analytics data — may be kept indefinitely for business insights.',
      'When retention periods expire we securely delete or fully anonymize the data.',
    ],
  },
  {
    id: 'rights',
    title: '5. Your Rights',
    content: [
      'Depending on your location you may have the right to:',
      '• Access — request a copy of the personal data we hold.',
      '• Correction — ask us to fix inaccurate information.',
      '• Deletion — request removal of your data (subject to legal retention rules).',
      '• Portability — receive your data in a structured, machine-readable format.',
      '• Opt-Out — unsubscribe from marketing emails at any time via the link in the email.',
      'Contact privacy@luxeshop.com to exercise any of these rights. We will respond within 30 days.',
    ],
  },
  {
    id: 'security',
    title: '6. Security',
    content: [
      'We implement appropriate technical and organizational safeguards:',
      '• SSL / TLS encryption on all data in transit.',
      '• Passwords stored using industry-standard hashing algorithms.',
      '• Strict access controls — only authorized staff can view user data, and every access is logged.',
      '• Periodic security audits and penetration testing.',
      '• Two-Factor Authentication (2FA) support on every account.',
      'No system is 100 % secure. In the unlikely event of a breach we will notify affected users promptly.',
    ],
  },
  {
    id: 'children',
    title: '7. Children\'s Privacy',
    content: [
      'Our services are for users aged 18 and older. We do not knowingly collect data from children under 18.',
      'If you believe we have accidentally collected a child\'s information, please contact us immediately and we will delete it.',
    ],
  },
  {
    id: 'changes',
    title: '8. Changes to This Policy',
    content: [
      'We may update this policy at any time. When we do we will:',
      '• Post the new version here with an updated date.',
      '• Email registered users if the change is significant.',
      'Continuing to use LuxeShop after the update means you accept the new policy.',
    ],
  },
  {
    id: 'contact',
    title: '9. Contact Us',
    content: [
      'LuxeShop Privacy Team',
      'Email: privacy@luxeshop.com',
      'Phone: +1 (555) 987-6543',
      'Address: 456 Commerce Blvd, Suite 200, San Francisco, CA 94105',
      'We aim to respond to all inquiries within 5 business days.',
    ],
  },
];

export default function PrivacyPage() {
  const [open, setOpen] = useState<string | null>('collect');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white">
        <div className="container-custom py-14">
          <div className="flex items-center gap-4">
            <div className="bg-white bg-opacity-20 p-3 rounded-xl">
              <Shield className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Privacy Policy</h1>
              <p className="text-primary-200 mt-1">Last updated — February 1, 2025</p>
            </div>
          </div>
          <p className="text-primary-100 max-w-2xl mt-5 text-sm md:text-base">
            We are committed to protecting your personal information and being fully transparent about how we collect, use, and share your data.
          </p>
        </div>
      </div>

      <div className="container-custom py-10">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar TOC */}
          <aside className="lg:w-64 flex-shrink-0">
            <div className="bg-white rounded-2xl shadow-sm border p-5 sticky top-24">
              <p className="font-bold text-gray-900 text-xs uppercase tracking-wide mb-3">Contents</p>
              <nav className="space-y-0.5">
                {sections.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setOpen(s.id);
                      document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className={`w-full text-left text-sm px-3 py-1.5 rounded-lg transition-colors ${
                      open === s.id ? 'bg-primary-50 text-primary-700 font-semibold' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    {s.title}
                  </button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Accordion */}
          <div className="flex-1 max-w-3xl space-y-3">
            {sections.map((s) => {
              const isOpen = open === s.id;
              return (
                <div key={s.id} id={s.id} className="bg-white rounded-xl shadow-sm border overflow-hidden">
                  <button
                    onClick={() => setOpen(isOpen ? null : s.id)}
                    className="w-full flex items-center justify-between px-6 py-4 hover:bg-gray-50 transition-colors text-left"
                  >
                    <h2 className="font-bold text-gray-900">{s.title}</h2>
                    {isOpen
                      ? <ChevronUp className="w-5 h-5 text-primary-600 flex-shrink-0" />
                      : <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 border-t pt-4 space-y-2">
                      {s.content.map((line, i) => (
                        <p key={i} className="text-sm text-gray-600 leading-relaxed">{line}</p>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            {/* CTA */}
            <div className="mt-8 bg-primary-50 border border-primary-200 rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-bold text-gray-900">Questions about your privacy?</h3>
                <p className="text-sm text-gray-600 mt-1">Our team is happy to help with any data-related concerns.</p>
              </div>
              <a
                href="mailto:privacy@luxeshop.com"
                className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors flex-shrink-0"
              >
                <Mail className="w-4 h-4" /> Contact Us
              </a>
            </div>

            <div className="pt-4 flex flex-wrap gap-4 text-sm border-t">
              <Link href="/terms" className="text-primary-600 hover:text-primary-700 font-medium">Terms of Service →</Link>
              <Link href="/cookies" className="text-primary-600 hover:text-primary-700 font-medium">Cookie Policy →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}