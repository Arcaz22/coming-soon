import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Instagram, type LucideIcon } from 'lucide-react';

const LANGUAGES = ['id', 'en'] as const;
type LangType = (typeof LANGUAGES)[number];

const CONTENT = {
  id: {
    title: 'Sesuatu yang Hebat Sedang Dibangun',
    desc: 'Kami sedang bekerja keras untuk menghadirkan sesuatu yang luar biasa. Pantau terus dan berlangganan agar jadi yang pertama tahu saat kami meluncurkan.'
  },
  en: {
    title: 'Something Great is Under Construction',
    desc: "We're working hard to bring you something amazing. Stay tuned and subscribe to be the first to know when we launch."
  }
};

const SOCIAL_LINKS = [
  {
    icon: Instagram,
    href: 'https://www.instagram.com/rampung_space?igsh=MWdrcTRoZXFpY252Yg==',
    label: 'Instagram'
  },
  {
    icon: Mail,
    href: 'mailto:rampung.space@gmail.com',
    label: 'Email'
  }
];

interface SocialLinkProps {
  icon: LucideIcon;
  href: string;
  label: string;
}

const SocialLink = ({ icon: Icon, href, label }: SocialLinkProps) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="p-2 text-[#a8e66e] hover:text-[#a8e66e] transition-all border border-[#a8e66e]/30 hover:border-[#a8e66e] rounded-xl bg-[#a8e66e]/10 hover:bg-[#a8e66e]/20"
  >
    <Icon size={22} />
  </a>
);

function App() {
  const [lang, setLang] = useState<LangType>('id');

  return (
    <div
      className="fixed inset-0 w-screen h-screen flex items-center justify-center bg-[#09090B] text-white selection:bg-[#a8e66e] selection:text-white overflow-hidden font-sans"
      style={{ fontFamily: 'Inter, Geist, Plus Jakarta Sans, sans-serif' }}
    >
      {/* Language Switcher */}
      <nav className="fixed top-6 right-6 z-30 flex gap-2">
        {LANGUAGES.map((lng) => (
          <button
            key={lng}
            onClick={() => setLang(lng)}
            className={`px-4 py-1 rounded-xl font-bold text-sm shadow border transition-all focus:outline-none focus:ring-2 focus:ring-[#a8e66e] ${
              lang === lng
                ? 'bg-[#a8e66e] text-black border-[#a8e66e]'
                : 'bg-[#a8e66e]/10 text-[#a8e66e] border-[#a8e66e]/30 hover:bg-[#a8e66e]/20'
            }`}
          >
            {lng.toUpperCase()}
          </button>
        ))}
      </nav>

      <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#a8e66e]/20 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#a8e66e]/20 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-20 w-full max-w-2xl text-center space-y-12 px-4">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center justify-center px-4 py-1.5 rounded-xl border border-[#27272A] bg-[#18181B]/70 backdrop-blur-sm text-sm font-semibold text-[#a8e66e] shadow-[0_0_16px_0_rgba(168,230,110,0.2)]"
        >
          Coming Soon
        </motion.div>

        <section className="space-y-6">
          <motion.h1
            key={`title-${lang}`}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-5xl md:text-7xl font-extrabold tracking-tight bg-clip-text text-transparent bg-linear-to-b from-white to-[#A1A1AA] leading-tight pb-2"
          >
            {CONTENT[lang].title}
          </motion.h1>

          <motion.p
            key={`desc-${lang}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-lg md:text-xl text-[#A1A1AA] max-w-xl mx-auto leading-relaxed"
          >
            {CONTENT[lang].desc}
          </motion.p>
        </section>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="flex items-center justify-center gap-6"
        >
          {SOCIAL_LINKS.map((social) => (
            <SocialLink key={social.label} {...social} />
          ))}
        </motion.div>
      </main>
    </div>
  );
}

export default App;
