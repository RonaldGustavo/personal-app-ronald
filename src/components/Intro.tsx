'use client';
import { TypeAnimation } from 'react-type-animation';

type IntroProps = {
  roleLabel: string;
  nameSequence: (string | number)[];
  summary: string;
};

const Intro: React.FC<IntroProps> = ({ roleLabel, nameSequence, summary }) => {
  return (
    <div>
      <p className="font-mono text-xs tracking-wide text-sky-400 mb-5">
        {roleLabel}
      </p>

      <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-tight text-zinc-50 leading-[1.1]">
        <span className="block text-zinc-400 font-medium text-2xl sm:text-3xl mb-2">
          Hi, I&apos;m
        </span>
        <span className="sr-only">Ronald Gustavo</span>
        <span
          aria-hidden="true"
          className="inline-block min-h-[1.15em] text-white"
        >
          <TypeAnimation
            sequence={nameSequence}
            wrapper="span"
            cursor
            repeat={Infinity}
            speed={55}
            deletionSpeed={65}
          />
        </span>
      </h1>

      <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed max-w-[54ch]">
        {summary}
      </p>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <a
          href="#projects"
          className="group inline-flex items-center gap-3 rounded-full bg-zinc-100 pl-5 pr-2 py-2 text-sm font-semibold text-zinc-950 transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-sky-400 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <span>View Projects</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-zinc-950/10 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.2"
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M7 7h10v10" />
            </svg>
          </span>
        </a>

        <a
          href="#mobile-apps"
          className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-200 hover:border-white/25 hover:bg-white/[0.07] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
        >
          <span>Play Store Apps</span>
        </a>
      </div>
    </div>
  );
};

export default Intro;
