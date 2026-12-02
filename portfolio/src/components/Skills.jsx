import { motion } from 'framer-motion';
import { VelocityText } from './ScrollVelocity';
import {
  Figma, Git, Javascript, Mysql, Nextjs, Node, Php, PostgreSQL,
  ReactLogo, Typescript, Bootstrap, Css, Django, Html, MongoDB, Postman, Tailwind
} from './SkillLogos';

const SKILLS_DATA = [
  {
    category: "Frontend & Core",
    skills: [
      { name: "React", logo: <ReactLogo />, color: "#61DAFB" },
      { name: "Next.js", logo: <Nextjs />, color: "#FFFFFF" },
      { name: "JavaScript", logo: <Javascript />, color: "#F7DF1E" },
      { name: "TypeScript", logo: <Typescript />, color: "#3178C6" },
      { name: "Tailwind", logo: <Tailwind />, color: "#06B6D4" },
      { name: "Bootstrap", logo: <Bootstrap />, color: "#7952B3" },
      { name: "HTML5", logo: <Html />, color: "#E34F26" },
      { name: "CSS3", logo: <Css />, color: "#1572B6" },
    ]
  },
  {
    category: "Backend & Systems",
    skills: [
      { name: "Node.js", logo: <Node />, color: "#339933" },
      { name: "Django", logo: <Django />, color: "#092E20" },
      { name: "PHP", logo: <Php />, color: "#777BB4" },
      { name: "Postman", logo: <Postman />, color: "#FF6C37" },
      { name: "Git", logo: <Git />, color: "#F05032" },
      { name: "Figma", logo: <Figma />, color: "#F24E1E" },
    ]
  },
  {
    category: "Databases",
    skills: [
      { name: "MongoDB", logo: <MongoDB />, color: "#47A248" },
      { name: "PostgreSQL", logo: <PostgreSQL />, color: "#4169E1" },
      { name: "MySQL", logo: <Mysql />, color: "#4479A1" },
    ]
  }
];

const SkillCard = ({ name, logo, color }) => {
  return (
    <motion.div
      whileHover={{ scale: 1.08, zIndex: 50 }}
      className="group relative flex flex-col items-center justify-center p-4 md:p-5 min-w-[104px] sm:min-w-[120px] md:min-w-[150px] rounded-2xl md:rounded-3xl bg-white/[0.04] border border-white/[0.08] hover:border-white/20 transition-colors duration-500 mx-1.5 md:mx-3"
    >
      {/* Decorative Glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-2xl md:rounded-3xl opacity-0 group-hover:opacity-30 transition-opacity duration-500 blur-2xl pointer-events-none"
        style={{ backgroundColor: color }}
      />
      
      <div className="w-9 h-9 sm:w-10 sm:h-10 md:w-14 md:h-14 mb-3 md:mb-4 transition-all duration-500 transform group-hover:scale-110">
        {logo}
      </div>
      
      <span className="text-[9px] md:text-[10px] font-black uppercase tracking-[0.2em] md:tracking-[0.3em] text-white/55 group-hover:text-white transition-colors">
        {name}
      </span>
    </motion.div>
  );
};

export default function Skills() {
  return (
    <section
      id="skills"
      className="relative w-full py-20 md:py-32 overflow-hidden bg-[#0c1120]"
    >
      {/* Background Kinetic Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none" aria-hidden="true">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.08)_0%,transparent_60%)]" />
      </div>

      <div className="relative z-10 w-full">
        <header className="px-6 sm:px-10 md:px-16 lg:px-24 max-w-7xl mx-auto mb-12 md:mb-20 text-center md:text-left">
          <motion.p
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="text-indigo-400 text-xs font-black uppercase tracking-[0.4em] md:tracking-[0.6em] mb-4"
          >
            Kinetic_Stack
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[clamp(2.25rem,8vw,6rem)] font-black text-white tracking-tighter uppercase leading-[0.85]"
          >
            Engineering<br /> <span className="text-white/25">The Performance.</span>
          </motion.h2>
        </header>

        <div className="flex flex-col gap-6 md:gap-10">
          <div className="flex flex-col gap-4">
            <VelocityText baseVelocity={-22} numCopies={4}>
              {SKILLS_DATA[0].skills.map((skill, i) => (
                <SkillCard key={skill.name + i} {...skill} />
              ))}
            </VelocityText>
          </div>

          <div className="flex flex-col gap-4">
            <VelocityText baseVelocity={22} numCopies={4}>
              {SKILLS_DATA[1].skills.concat(SKILLS_DATA[2].skills).map((skill, i) => (
                <SkillCard key={skill.name + i} {...skill} />
              ))}
            </VelocityText>
          </div>
        </div>
      </div>
    </section>
  );
}