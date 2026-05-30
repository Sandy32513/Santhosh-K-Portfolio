import { motion, useReducedMotion } from 'framer-motion';
import {
  FaAndroid,
  FaApple,
  FaBell,
  FaChartLine,
  FaClock,
  FaDatabase,
  FaDesktop,
  FaGitAlt,
  FaGithub,
  FaHeadset,
  FaHtml5,
  FaIndustry,
  FaJava,
  FaLinux,
  FaNodeJs,
  FaProjectDiagram,
  FaPython,
  FaSearch,
  FaTools,
  FaWindows
} from 'react-icons/fa';
import { MdApi } from 'react-icons/md';

const categories = [
  {
    title: 'Frontend & Integration',
    skills: [
      { name: 'HTML5', Icon: FaHtml5, color: '#E34F26', glow: 'rgba(227, 79, 38, .36)' },
      { name: 'REST APIs', Icon: MdApi, color: '#22D3EE', glow: 'rgba(34, 211, 238, .34)' }
    ]
  },
  {
    title: 'Backend & Programming',
    skills: [
      { name: 'Node.js', Icon: FaNodeJs, color: '#68A063', glow: 'rgba(104, 160, 99, .36)' },
      { name: 'Python', Icon: FaPython, color: '#FFD43B', glow: 'rgba(255, 212, 59, .32)' },
      { name: 'Java', Icon: FaJava, color: '#F89820', glow: 'rgba(248, 152, 32, .34)' }
    ]
  },
  {
    title: 'Database',
    skills: [
      { name: 'SQL Server / MySQL', Icon: FaDatabase, color: '#5DADE2', glow: 'rgba(93, 173, 226, .34)' }
    ]
  },
  {
    title: 'Version Control',
    skills: [
      { name: 'Git', Icon: FaGitAlt, color: '#F05032', glow: 'rgba(240, 80, 50, .34)' },
      { name: 'GitHub', Icon: FaGithub, color: '#F0F6FC', glow: 'rgba(240, 246, 252, .25)' }
    ]
  },
  {
    title: 'Operating Systems & Support',
    skills: [
      { name: 'Windows Support', Icon: FaWindows, color: '#00A4EF', glow: 'rgba(0, 164, 239, .36)' },
      { name: 'macOS', Icon: FaApple, color: '#E6EDF3', glow: 'rgba(230, 237, 243, .24)' },
      { name: 'iOS', Icon: FaApple, color: '#B9C2CC', glow: 'rgba(185, 194, 204, .24)' },
      { name: 'Android', Icon: FaAndroid, color: '#3DDC84', glow: 'rgba(61, 220, 132, .34)' },
      { name: 'Linux', Icon: FaLinux, color: '#FCC624', glow: 'rgba(252, 198, 36, .3)' }
    ]
  },
  {
    title: 'MES & Operations',
    skills: [
      { name: 'Manufacturing Execution Systems', Icon: FaIndustry, color: '#64B5F6', glow: 'rgba(100, 181, 246, .36)' },
      { name: 'Incident Management', Icon: FaBell, color: '#FB7185', glow: 'rgba(251, 113, 133, .32)' },
      { name: 'Production Support', Icon: FaHeadset, color: '#38D39F', glow: 'rgba(56, 211, 159, .32)' },
      { name: 'Application Support', Icon: FaDesktop, color: '#8A7DFF', glow: 'rgba(138, 125, 255, .34)' },
      { name: 'Traceability Systems', Icon: FaProjectDiagram, color: '#22D3EE', glow: 'rgba(34, 211, 238, .32)' },
      { name: 'Root Cause Analysis', Icon: FaSearch, color: '#F5A524', glow: 'rgba(245, 165, 36, .32)' },
      { name: 'SLA Management', Icon: FaClock, color: '#A78BFA', glow: 'rgba(167, 139, 250, .32)' },
      { name: 'Troubleshooting', Icon: FaTools, color: '#FB923C', glow: 'rgba(251, 146, 60, .32)' },
      { name: 'Monitoring & Alerting', Icon: FaChartLine, color: '#4ADE80', glow: 'rgba(74, 222, 128, .32)' }
    ]
  }
];

const categoryEntrance = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: .5, ease: [0.22, 1, 0.36, 1], staggerChildren: .055 }
  }
};

const cardEntrance = {
  hidden: { opacity: 0, y: 14, scale: .96 },
  visible: { opacity: 1, y: 0, scale: 1 }
};

function SkillCard({ skill, reduceMotion }) {
  const Icon = skill.Icon;

  return (
    <motion.article
      variants={cardEntrance}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      className="group relative isolate flex min-h-28 min-w-0 flex-col items-center justify-center gap-3 overflow-hidden rounded-xl border border-white/[.075] bg-white/[.035] px-2 py-3 text-center shadow-[inset_0_1px_0_rgba(255,255,255,.045),0_12px_30px_rgba(0,0,0,.22)] backdrop-blur-xl transition-colors duration-300 hover:border-[color:var(--skill-color)] hover:bg-white/[.065]"
      style={{
        '--skill-color': skill.color,
        '--skill-glow': skill.glow
      }}
    >
      <span
        aria-hidden="true"
        className="absolute inset-[-35%] -z-10 opacity-[.12] blur-2xl transition-opacity duration-300 group-hover:opacity-70"
        style={{ background: `radial-gradient(circle at 50% 36%, ${skill.glow}, transparent 58%)` }}
      />
      <Icon
        aria-hidden="true"
        className="text-[34px] text-[color:var(--skill-color)] drop-shadow-[0_0_8px_var(--skill-glow)] transition-all duration-300 group-hover:scale-110 group-hover:text-white group-hover:grayscale"
      />
      <h4 className="max-w-full text-xs font-bold leading-4 text-[#e6edf3]">{skill.name}</h4>
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-1/2 h-0.5 w-0 -translate-x-1/2 rounded-full transition-[width] duration-300 group-hover:w-1/2"
        style={{ backgroundColor: skill.color, boxShadow: `0 0 18px ${skill.glow}` }}
      />
    </motion.article>
  );
}

export default function SkillsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" aria-labelledby="skills-title" className="bg-[#080c14] px-4 py-20 text-[#e6edf3] sm:px-6">
      <div className="mx-auto max-w-6xl">
        <h2 id="skills-title" className="text-3xl font-bold sm:text-4xl">Skills</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#7a90a4] sm:text-base">
          Engineering tools, platforms, and production support capabilities.
        </p>

        <div className="mt-8 grid gap-8">
          {categories.map(category => (
            <motion.section
              key={category.title}
              aria-label={category.title}
              variants={categoryEntrance}
              initial={reduceMotion ? false : 'hidden'}
              whileInView={reduceMotion ? undefined : 'visible'}
              viewport={{ once: true, amount: .2 }}
            >
              <div className="mb-3 flex items-end justify-between gap-4 border-b border-white/10 pb-2">
                <h3 className="text-sm font-bold text-[#e6edf3] sm:text-base">{category.title}</h3>
                <span className="shrink-0 text-[10px] font-bold uppercase tracking-[.2em] text-[#7a90a4]">
                  {String(category.skills.length).padStart(2, '0')} {category.skills.length === 1 ? 'skill' : 'skills'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {category.skills.map(skill => (
                  <SkillCard key={skill.name} skill={skill} reduceMotion={reduceMotion} />
                ))}
              </div>
            </motion.section>
          ))}
        </div>
      </div>
    </section>
  );
}
