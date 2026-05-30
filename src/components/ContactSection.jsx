import { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { FaGithub, FaGlobe, FaInstagram, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import { MdEmail } from 'react-icons/md';

const contacts = [
  {
    label: 'LinkedIn',
    href: 'https://linkedin.com/in/santhoshkumar2024',
    Icon: FaLinkedin,
    color: '#0A66C2',
    glow: 'rgba(10, 102, 194, .48)'
  },
  {
    label: 'GitHub',
    href: 'https://github.com/Sandy32513',
    Icon: FaGithub,
    color: '#F0F6FC',
    glow: 'rgba(240, 246, 252, .34)'
  },
  {
    label: 'Outlook',
    href: 'mailto:santhosh.k0104@outlook.com',
    Icon: MdEmail,
    color: '#0078D4',
    glow: 'rgba(0, 120, 212, .5)'
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/__darkness_healer__/',
    Icon: FaInstagram,
    color: '#E4405F',
    glow: 'rgba(228, 64, 95, .48)',
    glowBackground: 'radial-gradient(circle at 30% 15%, rgba(254,218,117,.5), transparent 30%), radial-gradient(circle at 55% 52%, rgba(214,41,118,.58), transparent 48%), radial-gradient(circle at 82% 85%, rgba(79,91,213,.52), transparent 62%)'
  },
  {
    label: 'WhatsApp',
    href: 'https://wa.me/918428069874',
    Icon: FaWhatsapp,
    color: '#25D366',
    glow: 'rgba(37, 211, 102, .46)'
  },
  {
    label: 'Website',
    href: 'https://yourwebsite.com',
    Icon: FaGlobe,
    color: '#22D3EE',
    glow: 'rgba(34, 211, 238, .48)'
  }
];

const entrance = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: .55, ease: [0.22, 1, 0.36, 1], staggerChildren: .065 }
  }
};

const itemEntrance = {
  hidden: { opacity: 0, y: 14, scale: .94 },
  visible: { opacity: 1, y: 0, scale: 1 }
};

function MagneticContactLink({ contact }) {
  const linkRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const Icon = contact.Icon;
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 260, damping: 18, mass: .45 });
  const springY = useSpring(y, { stiffness: 260, damping: 18, mass: .45 });
  const isExternal = contact.href.startsWith('http');

  function handlePointerMove(event) {
    if (reduceMotion || event.pointerType === 'touch') return;

    const rect = linkRef.current.getBoundingClientRect();
    x.set((event.clientX - rect.left - rect.width / 2) * .18);
    y.set((event.clientY - rect.top - rect.height / 2) * .18 - 4);
  }

  function handlePointerEnter(event) {
    if (reduceMotion || event.pointerType === 'touch') return;
    y.set(-4);
  }

  function resetMagnet() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.a
      ref={linkRef}
      variants={itemEntrance}
      href={contact.href}
      target={isExternal ? '_blank' : undefined}
      rel={isExternal ? 'noopener noreferrer' : undefined}
      aria-label={contact.label}
      className="group relative isolate grid min-h-16 place-items-center overflow-visible rounded-xl border border-white/10 bg-white/[.045] text-2xl shadow-[inset_0_1px_0_rgba(255,255,255,.07),0_12px_32px_rgba(0,0,0,.28)] backdrop-blur-xl transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4"
      style={{ x: springX, y: springY, color: contact.color, outlineColor: contact.color }}
      whileHover={reduceMotion ? undefined : { scale: 1.09 }}
      whileFocus={reduceMotion ? undefined : { scale: 1.06 }}
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetMagnet}
      onBlur={resetMagnet}
    >
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 rounded-xl opacity-30 blur-xl transition-opacity duration-300 group-hover:opacity-80 group-focus-visible:opacity-80"
        style={{ background: contact.glowBackground || `radial-gradient(circle at 50% 35%, ${contact.glow}, transparent 68%)` }}
      />
      <Icon
        aria-hidden="true"
        className="drop-shadow-[0_0_12px_var(--contact-glow)] transition-transform duration-300 group-hover:scale-110"
        style={{ '--contact-glow': contact.glow }}
      />
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full transition-[width] duration-300 group-hover:w-1/2 group-focus-visible:w-1/2"
        style={{ backgroundColor: contact.color, boxShadow: `0 0 16px ${contact.glow}` }}
      />
      <span className="pointer-events-none absolute -top-11 left-1/2 -translate-x-1/2 translate-y-1 rounded-md border border-white/10 bg-[#070b12]/95 px-2 py-1 text-[10px] font-bold uppercase tracking-[.16em] text-white opacity-0 shadow-xl transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
        {contact.label}
      </span>
    </motion.a>
  );
}

export default function ContactSection() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id="contact"
      aria-labelledby="contact-title"
      variants={entrance}
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: .3 }}
      className="bg-[#080c14] px-4 py-20 text-[#e6edf3] sm:px-6"
    >
      <div className="mx-auto max-w-6xl">
        <p className="text-xs font-bold uppercase tracking-[.24em] text-[#64b5f6]">Connect</p>
        <h2 id="contact-title" className="mt-3 text-3xl font-bold sm:text-4xl">Let&apos;s build something reliable.</h2>
        <p className="mt-3 max-w-2xl text-sm leading-6 text-[#7a90a4] sm:text-base">
          Reach out for MES support roles, manufacturing IT work, or a thoughtful technical conversation.
        </p>

        <motion.div
          variants={entrance}
          className="mt-8 rounded-2xl border border-white/10 bg-[linear-gradient(145deg,rgba(15,22,35,.86),rgba(13,19,32,.94))] p-4 shadow-[0_24px_70px_rgba(0,0,0,.38)] backdrop-blur-2xl sm:p-6"
        >
          <div className="grid grid-cols-3 gap-3 sm:grid-cols-6 sm:gap-4">
            {contacts.map(contact => (
              <MagneticContactLink key={contact.label} contact={contact} />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
