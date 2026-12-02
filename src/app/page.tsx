import { Footer, Navbar } from '@/components';
import AOSInit from '@/components/AOSInit';
import { Experience, Home, MobileApps, Project } from '@/partials';

export default function Page() {
  return (
    <div className="relative bg-[#09090b] text-zinc-100 min-h-dvh overflow-x-hidden">
      {/* Subtle studio top light and fine film grain */}
      <div
        className="pointer-events-none fixed inset-0 bg-[radial-gradient(ellipse_75%_45%_at_50%_-10%,rgba(255,255,255,0.045),transparent)]"
        aria-hidden="true"
      />
      <div className="pointer-events-none fixed inset-0 bg-noise" aria-hidden="true" />

      <AOSInit />
      <Navbar />

      <main id="main-content" className="relative z-10">
        <section id="home" aria-label="Introduction">
          <Home />
        </section>

        <div className="max-w-5xl mx-auto px-6 md:px-14">
          <div className="h-px bg-white/[0.07]" />
        </div>

        <section id="experience" aria-label="Experience and Technical Stack">
          <Experience />
        </section>

        <div className="max-w-5xl mx-auto px-6 md:px-14">
          <div className="h-px bg-white/[0.07]" />
        </div>

        <section id="projects" aria-label="Web Projects">
          <Project />
        </section>

        <div className="max-w-5xl mx-auto px-6 md:px-14">
          <div className="h-px bg-white/[0.07]" />
        </div>

        <section id="mobile-apps" aria-label="Published Mobile Apps">
          <MobileApps />
        </section>
      </main>

      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
}
