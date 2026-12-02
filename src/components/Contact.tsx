import {
  FaWhatsapp,
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaGooglePlay,
} from 'react-icons/fa';
import type { ContactItem, ContactId } from '@/data';

const ICON_CONFIG: Record<ContactId, React.ReactNode> = {
  linkedin: <FaLinkedinIn size={14} aria-hidden="true" />,
  github: <FaGithub size={14} aria-hidden="true" />,
  playstore: <FaGooglePlay size={13} aria-hidden="true" />,
  email: <FaEnvelope size={13} aria-hidden="true" />,
  whatsapp: <FaWhatsapp size={14} aria-hidden="true" />,
};

const isExternal = (href: string) =>
  !href.startsWith('mailto:') && !href.startsWith('tel:');

interface ContactProps {
  contacts?: ContactItem[];
}

const Contact = ({ contacts = [] }: ContactProps) => {
  return (
    <div className="pt-6 border-t border-white/[0.08]">
      <div className="flex flex-wrap gap-2.5">
        {contacts.map((contact) => {
          const external = isExternal(contact.href);
          return (
            <a
              key={contact.id}
              href={contact.href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              aria-label={`${contact.label}: ${contact.value}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.07] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
            >
              <span className="text-sky-400">{ICON_CONFIG[contact.id]}</span>
              <span className="font-medium">{contact.label}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default Contact;
