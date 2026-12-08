// Single source of truth for every technology shown on the site
// (home marquee + Skills page). Brand icons come from simple-icons
// (CC0 SVG paths); tools without an icon use a short letter mark.
import {
  siJavascript, siTypescript, siPython, siPhp,
  siReact, siNextdotjs, siRedux, siTailwindcss, siBootstrap, siHtml5, siCss,
  siFramer, siGsap, siVite,
  siNodedotjs, siExpress, siSocketdotio, siJsonwebtokens, siLaravel, siDjango,
  siMongodb, siMongoose, siMysql, siPostgresql,
  siNumpy, siPandas, siOpencv,
  siWebrtc, siFlask, siScikitlearn, siOpenjdk, siC, siChartdotjs, siJupyter, siGooglecolab, siEjs,
  siGit, siGithub, siDocker, siPostman, siFigma, siVercel, siNetlify, siRender, siCloudinary, siNpm,
} from 'simple-icons';

const icon = (name, si) => ({ name, path: si.path, hex: `#${si.hex}` });
const mark = (name, text, hex) => ({ name, mark: text, hex });

export const SKILL_GROUPS = [
  {
    group: 'Languages & Core',
    items: [
      icon('JavaScript', siJavascript),
      icon('TypeScript', siTypescript),
      icon('Python', siPython),
      icon('PHP', siPhp),
      icon('Java', siOpenjdk),
      icon('C', siC),
      mark('DSA', '{ }', '#10b981'),
    ],
  },
  {
    group: 'Frontend & UI',
    items: [
      icon('React', siReact),
      icon('Next.js', siNextdotjs),
      icon('Redux', siRedux),
      icon('Tailwind CSS', siTailwindcss),
      icon('Bootstrap', siBootstrap),
      icon('HTML5', siHtml5),
      icon('CSS3', siCss),
      icon('Vite', siVite),
      icon('Chart.js', siChartdotjs),
    ],
  },
  {
    group: 'Motion & 3D',
    items: [
      icon('Framer Motion', siFramer),
      icon('GSAP', siGsap),
      mark('Spline', 'Sp', '#6d5dfc'),
      mark('Lenis', 'Ln', '#ff6b9d'),
    ],
  },
  {
    group: 'Backend & APIs',
    items: [
      icon('Node.js', siNodedotjs),
      icon('Express.js', siExpress),
      mark('REST APIs', 'API', '#6366f1'),
      icon('Socket.IO', siSocketdotio),
      icon('JWT', siJsonwebtokens),
      icon('WebRTC', siWebrtc),
      icon('EJS', siEjs),
      icon('Laravel', siLaravel),
      icon('Django', siDjango),
      icon('Flask', siFlask),
    ],
  },
  {
    group: 'Databases',
    items: [
      icon('MongoDB', siMongodb),
      icon('Mongoose', siMongoose),
      icon('MySQL', siMysql),
      icon('PostgreSQL', siPostgresql),
    ],
  },
  {
    group: 'Data & AI',
    items: [
      icon('NumPy', siNumpy),
      icon('Pandas', siPandas),
      icon('OpenCV', siOpencv),
      icon('Scikit-learn', siScikitlearn),
      icon('Jupyter', siJupyter),
      icon('Google Colab', siGooglecolab),
    ],
  },
  {
    group: 'Tools & Deployment',
    items: [
      icon('Git', siGit),
      icon('GitHub', siGithub),
      icon('Docker', siDocker),
      icon('Postman', siPostman),
      icon('Figma', siFigma),
      icon('npm', siNpm),
      icon('Vercel', siVercel),
      icon('Netlify', siNetlify),
      icon('Render', siRender),
      icon('Cloudinary', siCloudinary),
    ],
  },
];

export const ALL_SKILLS = SKILL_GROUPS.flatMap((g) => g.items);
export const SKILL_COUNT = ALL_SKILLS.length;
