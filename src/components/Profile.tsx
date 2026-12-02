import Image from 'next/image';

interface ProfileProps {
  src: string;
  alt: string;
}

const Profile = ({ src, alt }: ProfileProps) => {
  return (
    <div
      data-aos="fade-left"
      data-aos-duration="700"
      className="relative w-full max-w-[260px] sm:max-w-[310px] lg:max-w-[350px]"
    >
      {/* Double-Bezel nested frame */}
      <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-2 shadow-[0_24px_80px_-20px_rgba(0,0,0,0.85)]">
        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[calc(2rem-0.5rem)] bg-zinc-900 shadow-[inset_0_1px_1px_rgba(255,255,255,0.14)] group">
          <Image
            src={src}
            alt={alt}
            fill
            sizes="(max-width: 640px) 260px, (max-width: 1024px) 310px, 350px"
            className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-[1.03]"
            priority
          />
          <div
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-zinc-950/50 via-transparent to-transparent"
            aria-hidden="true"
          />
        </div>
      </div>
    </div>
  );
};

export default Profile;
