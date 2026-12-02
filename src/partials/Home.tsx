import { Contact, Intro, Profile } from '@/components';
import { CONTACTS_DATA } from '@/data';

const Home = () => {
  return (
    <div className="min-h-dvh w-full px-6 md:px-14 pt-24 pb-16 flex items-center">
      <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 w-full gap-10 lg:gap-12 items-center">
        <div className="lg:col-span-7 order-2 lg:order-1">
          <div className="space-y-8" data-aos="fade-up" data-aos-duration="700">
            <Intro
              roleLabel="Section Head Frontend Engineer · Jakarta, ID"
              nameSequence={[
                'Ronald Gustavo',
                2200,
                'Frontend Architect',
                1800,
                'Web & Mobile Lead',
                1800,
              ]}
              summary="Architecting scalable React & Next.js web platforms, offline-first React Native apps, and cross-platform Flutter products. Leading frontend standards and shipping 10+ published Android apps."
            />
            <Contact contacts={CONTACTS_DATA} />
          </div>
        </div>

        <div className="lg:col-span-5 flex items-center justify-center lg:justify-end order-1 lg:order-2">
          <Profile
            src="/assets/image/profile-ronald.webp"
            alt="Ronald Gustavo, Section Head Frontend Engineer"
          />
        </div>
      </div>
    </div>
  );
};

export default Home;
