import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Privacy policy for mobile applications developed by Ronald Gustavo.',
  alternates: { canonical: '/privacy-policy' },
  openGraph: {
    title: 'Privacy Policy | Ronald Gustavo',
    description: 'Privacy policy for mobile applications developed by Ronald Gustavo.',
    url: '/privacy-policy',
  },
};

export default function PrivacyPolicy() {
  return (
    <div className="min-h-dvh bg-[#09090b] text-zinc-100 px-6 md:px-14 py-16">
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-zinc-400 hover:text-white transition-colors mb-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Portfolio</span>
        </Link>

        <header className="mb-10 pb-6 border-b border-white/10">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400 mb-2">
            Legal
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
            Privacy Policy
          </h1>
          <p className="mt-2 font-mono text-xs text-zinc-500">
            Last updated: December 2026
          </p>
        </header>

        <div className="space-y-8 text-sm sm:text-base text-zinc-300 leading-relaxed">
          <section>
            <h2 className="text-lg font-semibold text-zinc-100 mb-3">1. Introduction</h2>
            <p className="text-zinc-400">
              Welcome to our applications (Belajar Pemrograman IT, Dino No Internet, Film Review
              Track, Tebak Warna Yuk, Kepret Tikus Simulator, Kue Ultah Simulator, Lele Terbang,
              Penalty Football, Tebak Matematika, Tebak Pengetahuan Makanan, Renungan Rohani
              Kristen). We respect your privacy and are committed to protecting your personal data.
              This privacy policy informs you how we handle data across all our applications.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-100 mb-3">2. Data Collection</h2>
            <p className="text-zinc-400 mb-3">
              Our applications utilize Google AdMob for advertising. Google AdMob may collect and
              use data for advertising purposes. This may include:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-zinc-400">
              <li>Device information (such as device model, OS version)</li>
              <li>Advertising identifiers</li>
              <li>Usage data</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-100 mb-3">
              3. Third-Party Services
            </h2>
            <p className="text-zinc-400">
              We use Google AdMob to display advertisements. AdMob uses cookies and mobile device
              identifiers to serve personalized ads based on your interests and usage patterns.
            </p>
            <p className="mt-3 text-zinc-400">
              For more information on how Google uses data when you use our app, please visit:{' '}
              <a
                href="https://policies.google.com/technologies/partner-sites"
                className="text-sky-400 hover:text-sky-300 underline underline-offset-4"
                target="_blank"
                rel="noopener noreferrer"
              >
                Google&apos;s Privacy &amp; Terms
              </a>
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-100 mb-3">
              4. Children&apos;s Privacy
            </h2>
            <p className="text-zinc-400">
              Our application is designed for a general audience. We do not knowingly collect
              personally identifiable information from children under 13 years of age.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-semibold text-zinc-100 mb-3">5. Contact Us</h2>
            <p className="text-zinc-400 mb-3">
              If you have any questions about this Privacy Policy, please contact us at:
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-zinc-400">
              <li>Name: Ronald Gustavo</li>
              <li>Email: ronaldgustavo.rg@gmail.com</li>
              <li>Phone: +62 812-7854-1350</li>
              <li>Website: https://www.ronaldgustavo.my.id</li>
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
}
