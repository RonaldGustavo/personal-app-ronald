import {
  CORE_STACK,
  EDUCATION_DATA,
  EXPERIENCE_DATA,
  PUBLICATIONS_DATA,
} from '@/data';

const Experience = () => {
  return (
    <div className="px-6 md:px-14 py-20 md:py-24">
      <div className="max-w-5xl mx-auto space-y-10">
        {/* Header */}
        <header
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4"
          data-aos="fade-up"
        >
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-50">
              Experience
            </h2>
            <p className="mt-2 text-sm text-zinc-400 max-w-[52ch]">
              From frontend intern to leading web CMS and cross-platform mobile architecture.
            </p>
          </div>
          <div className="font-mono text-xs text-zinc-400 tabular-nums shrink-0">
            {EDUCATION_DATA.institution} · {EDUCATION_DATA.gpa}
          </div>
        </header>

        {/* 1-Row Responsive Experience Cards */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 items-stretch"
          data-aos="fade-up"
        >
          {EXPERIENCE_DATA.map((exp, idx) => {
            const isCurrent = idx === 0;
            return (
              <article
                key={`${exp.company}-${exp.role}`}
                className={`flex flex-col justify-between rounded-2xl border p-5 transition-colors duration-200 ${
                  isCurrent
                    ? 'border-sky-400/30 bg-white/[0.04]'
                    : 'border-white/[0.08] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.035]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] text-zinc-400 tabular-nums">
                      {exp.period}
                    </span>
                    {isCurrent && (
                      <span className="rounded-md border border-sky-400/30 bg-sky-400/10 px-2 py-0.5 font-mono text-[10px] font-medium text-sky-300">
                        Current
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-semibold text-zinc-50 leading-snug">
                    {exp.role}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-sky-400">
                    {exp.company}
                  </p>
                  <p className="mt-0.5 text-[11px] text-zinc-500 mb-4">{exp.type}</p>

                  <ul className="space-y-2 text-xs text-zinc-300 leading-relaxed mb-5">
                    {exp.highlights.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex gap-2.5">
                        <span
                          className="mt-1.5 h-1 w-1 rounded-full bg-zinc-500 shrink-0"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/[0.06] mt-auto">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.06] bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        {/* Published Research */}
        <div className="space-y-4" data-aos="fade-up">
          <h3 className="text-lg font-semibold text-zinc-100">Published Research</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {PUBLICATIONS_DATA.map((pub) => (
              <a
                key={pub.url}
                href={pub.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5 transition-all duration-200 hover:border-white/20 hover:bg-white/[0.045] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 font-mono text-[11px] mb-2">
                    <span className="text-sky-400">{pub.venue}</span>
                    <span className="text-zinc-500 tabular-nums">{pub.year}</span>
                  </div>
                  <h4 className="text-sm font-semibold text-zinc-100 group-hover:text-white leading-snug mb-1.5">
                    {pub.title}
                  </h4>
                  <p className="text-xs text-zinc-500">{pub.role}</p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-zinc-300 group-hover:text-sky-400 transition-colors">
                  <span>View on IEEE Xplore</span>
                  <span aria-hidden="true">↗</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* Core Technologies */}
        <div
          className="rounded-2xl border border-white/[0.08] bg-white/[0.02] p-5"
          data-aos="fade-up"
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {CORE_STACK.map((category) => (
              <div key={category.group} className="space-y-2">
                <p className="text-xs font-medium text-zinc-400">{category.group}</p>
                <div className="flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/[0.07] bg-zinc-900/60 px-2.5 py-0.5 font-mono text-[11px] text-zinc-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Experience;
