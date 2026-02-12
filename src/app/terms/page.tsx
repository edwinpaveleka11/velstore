'use client';

import Link from 'next/link';
import { useState } from 'react';
import { FileText, ChevronDown, ChevronUp, Mail } from 'lucide-react';

const sections = [
  {
    id: 'acceptance',
    title: '1. Acceptance of Terms',
    content: [
      'By accessing or using the LuxeShop platform — website, mobile app, or any other service — you agree to be bound by these Terms of Service and all applicable laws.',
      'If you do not agree to these terms please do not use our services.',
      'By continuing to use our platform you confirm that you are at least 18 years of age and have the legal capacity to enter into this agreement.',
    ],
  },
  {
    id: 'accounts',
    title: '2. User Accounts',
    content: [
      'To access certain features you will need to create an account. When doing so you must:',
      '• Provide accurate, complete, and current information at all times.',
      '• Maintain the confidentiality of your account credentials.',
      '• Not share your account with anyone or allow others to access it on your behalf.',
      '• Notify us immediately of any suspected unauthorized access.',
      'You are responsible for all activities that occur under your account. We reserve the right to suspend or terminate an account used in violation of these Terms.',
    ],
  },
  {
    id: 'purchases',
    title: '3. Purchases & Payments',
    content: [
      'When you make a purchase you agree to the following:',
      '• All prices are in USD unless otherwise stated. Applicable taxes are shown at checkout.',
      '• Payment is required in full at the time of purchase.',
      '• All sales are final unless the item is defective or arrives damaged — see our Return Policy.',
      '• We may cancel your order if there is a stock or payment issue; you will be fully refunded.',
      '• An order-confirmation email with a unique order number is sent upon successful payment.',
      'For billing errors or disputes please contact support within 30 days of the transaction.',
    ],
  },
  {
    id: 'shipping',
    title: '4. Shipping & Delivery',
    content: [
      '• Estimated delivery times are provided at checkout but are not guaranteed.',
      '• Free shipping on orders over $100; standard shipping is $10 below that threshold.',
      '• You are responsible for providing a valid shipping address. Re-shipping fees may apply for returned packages.',
      '• Tracking information is emailed once the order ships.',
      '• International orders may be subject to customs duties paid by the recipient.',
      'Contact us if your order is lost or significantly delayed and we will investigate.',
    ],
  },
  {
    id: 'returns',
    title: '5. Returns & Refunds',
    content: [
      '• Items may be returned within 30 days of delivery in original, unopened condition.',
      '• To start a return contact support with your order number and reason.',
      '• Refunds are processed within 5–7 business days after we inspect the returned item.',
      '• Return shipping costs are the customer\'s responsibility unless the item arrived damaged or defective.',
      '• Items marked "Final Sale" are not eligible for returns.',
      '• Exchanges are available for items of equal or lesser value.',
    ],
  },
  {
    id: 'ip',
    title: '6. Intellectual Property',
    content: [
      'All content on the LuxeShop platform — logos, brand names, images, text, graphics, and software — is owned by or licensed to LuxeShop and protected by intellectual-property laws.',
      'You may not reproduce, copy, distribute, reverse-engineer, or create derivative works from our content without written permission.',
      'Unauthorized use may result in legal action.',
    ],
  },
  {
    id: 'prohibited',
    title: '7. Prohibited Activities',
    content: [
      'You agree not to:',
      '• Create fake accounts or impersonate another user.',
      '• Post false, misleading, or fraudulent reviews.',
      '• Use bots or scrapers to access our platform.',
      '• Attempt to hack or compromise our security.',
      '• Harass, abuse, or discriminate against other users.',
      '• Sell or distribute illegal products through our platform.',
      'Violations may result in account suspension and may be reported to the appropriate authorities.',
    ],
  },
  {
    id: 'warranty',
    title: '8. Disclaimer of Warranties',
    content: [
      'LuxeShop provides its services on an "as is" and "as available" basis.',
      'To the fullest extent permitted by law we disclaim all warranties — express or implied — including warranties of merchantability or fitness for a particular purpose.',
      'We do not guarantee that the services will be uninterrupted, error-free, or secure.',
    ],
  },
  {
    id: 'liability',
    title: '9. Limitation of Liability',
    content: [
      'We shall not be liable for any indirect, incidental, special, consequential, or punitive damages — including loss of profits or data — arising from your use of our platform.',
      'Our total liability shall not exceed the total amount you have paid to LuxeShop in the 12 months preceding the event.',
      'Some jurisdictions do not allow certain liability limitations; those limitations may not fully apply to you.',
    ],
  },
  {
    id: 'law',
    title: '10. Governing Law & Disputes',
    content: [
      'These Terms are governed by the laws of the State of California, USA.',
      'Disputes shall be resolved through binding arbitration in San Francisco, California. You waive any right to a jury trial or class action.',
      'If any provision is unenforceable the remaining provisions remain in effect.',
    ],
  },
  {
    id: 'changes',
    title: '11. Changes to These Terms',
    content: [
      'We reserve the right to modify these Terms at any time.',
      'Material changes will be communicated with at least 14 days\' notice.',
      'Continuing to use the platform after changes take effect means you accept the revised Terms.',
    ],
  },
  {
    id: 'contact',
    title: '12. Contact',
    content: [
      'LuxeShop Legal Team',
      'Email: legal@luxeshop.com',
      'Phone: +1 (555) 987-6543',
      'Address: 456 Commerce Blvd, Suite 200, San Francisco, CA 94105',
    ],
  },
];

export default function TermsPage() {
  const [open, setOpen] = useState<string | null>('acceptance');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <div className="bg-gradient-to-r from-gray-800 to-gray-950 text-white">
        <div className="container-custom py-14">
          <div className="flex items-center gap-4">
            <div className="bg-white bg-opacity-10 p-3 rounded-xl">
              <FileText className="w-7 h-7" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Terms of Service</h1>
              <p className="text-gray-400 mt-1">Last updated — February 1, 2025</p>
            </div>
          </div>
          <p className="text-gray-300 max-w-2xl mt-5 text-sm md:text-base">
            Please read these terms carefully before using our platform. By using LuxeShop you agree to be bound by the terms and conditions set out below.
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
            <div className="mt-8 bg-gray-900 text-white rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-bold">Questions about our Terms?</h3>
                <p className="text-sm text-gray-400 mt-1">Our legal team is available to clarify any doubts.</p>
              </div>
              <a
                href="mailto:legal@luxeshop.com"
                className="flex items-center gap-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold px-5 py-2.5 rounded-lg transition-colors flex-shrink-0"
              >
                <Mail className="w-4 h-4" /> Contact Legal
              </a>
            </div>

            <div className="pt-4 flex flex-wrap gap-4 text-sm border-t">
              <Link href="/privacy" className="text-primary-600 hover:text-primary-700 font-medium">Privacy Policy →</Link>
              <Link href="/cookies" className="text-primary-600 hover:text-primary-700 font-medium">Cookie Policy →</Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}