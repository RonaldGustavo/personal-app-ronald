import Link from 'next/link';
import { CONTACTS_DATA } from '@/data';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.08] bg-[#09090b] px-6 md:px-14 py-12">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="text-sm font-semibold text-zinc-100">Ronald Gustavo</p>
          <p className="mt-1 text-xs text-zinc-400">
            Section Head Frontend Engineer · Web &amp; Mobile
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs text-zinc-400">
          {CONTACTS_DATA.map((contact) => {
            const external = !contact.href.startsWith('mailto:');
            return (
              <a
                key={contact.id}
                href={contact.href}
                target={external ? '_blank' : undefined}
                rel={external ? 'noopener noreferrer' : undefined}
                className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
              >
                {contact.label}
              </a>
            );
          })}
          <Link
            href="/privacy-policy"
            className="hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 rounded"
          >
            Privacy Policy
          </Link>
        </div>

        <p className="font-mono text-[11px] text-zinc-500 tabular-nums">
          © {currentYear} Ronald Gustavo
        </p>
      </div>
    </footer>
  );
};

export default Footer;
