import { FaWhatsapp, FaEnvelope, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import type { ContactItem, ContactId } from '@/data';

const GooglePlayColorIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true">
    <path
      fill="#4285F4"
      d="M3.61 1.814L13.793 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.34V3.154c0-.51.22-.995.61-1.34z"
    />
    <path
      fill="#34A853"
      d="M17.204 8.59L13.793 12l3.411 3.41 3.854-2.192c.79-.45.79-1.586 0-2.036L17.204 8.59z"
    />
    <path
      fill="#FBBC04"
      d="M13.793 12l3.411 3.41-12.51 7.114c-.396.225-.865.172-1.084-.338L13.793 12z"
    />
    <path
      fill="#EA4335"
      d="M3.61 1.814c.22-.51.688-.563 1.084-.338l12.51 7.114L13.793 12 3.61 1.814z"
    />
  </svg>
);

const ICON_CONFIG: Record<
  ContactId,
  { icon: React.ReactNode; hoverBorderClass: string }
> = {
  linkedin: {
    icon: (
      <span className="inline-flex h-4 w-4 items-center justify-center rounded-[3px] bg-[#0A66C2] text-white">
        <FaLinkedinIn size={10} aria-hidden="true" />
      </span>
    ),
    hoverBorderClass: 'hover:border-[#0A66C2]/70',
  },
  github: {
    icon: <FaGithub size={15} className="text-white" aria-hidden="true" />,
    hoverBorderClass: 'hover:border-white/35',
  },
  playstore: {
    icon: <GooglePlayColorIcon />,
    hoverBorderClass: 'hover:border-[#34A853]/60',
  },
  email: {
    icon: <FaEnvelope size={14} className="text-[#EA4335]" aria-hidden="true" />,
    hoverBorderClass: 'hover:border-[#EA4335]/60',
  },
  whatsapp: {
    icon: <FaWhatsapp size={15} className="text-[#25D366]" aria-hidden="true" />,
    hoverBorderClass: 'hover:border-[#25D366]/60',
  },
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
          const { icon, hoverBorderClass } = ICON_CONFIG[contact.id];
          return (
            <a
              key={contact.id}
              href={contact.href}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              aria-label={`${contact.label}: ${contact.value}`}
              className={`inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1.5 text-xs text-zinc-300 transition-all duration-200 hover:bg-white/[0.08] hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${hoverBorderClass}`}
            >
              {icon}
              <span className="font-medium">{contact.label}</span>
            </a>
          );
        })}
      </div>
    </div>
  );
};

export default Contact;
