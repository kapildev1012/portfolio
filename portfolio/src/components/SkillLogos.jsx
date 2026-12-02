
import reactLogo from '../assets/logos/react.png';
import nextjsLogo from '../assets/logos/Next.png';
import javascriptLogo from '../assets/logos/JS.png';
import typescriptLogo from '../assets/logos/TS.png';
import nodeLogo from '../assets/logos/node.png';
import gitLogo from '../assets/logos/Git.png';
import phpLogo from '../assets/logos/php.png';
import mysqlLogo from '../assets/logos/MySQL.png';
import bootsraplogo from '../assets/logos/bootstrao.png';
import csslogo from '../assets/logos/css.png';
import djangologo from '../assets/logos/django.png';
import figmalogo from '../assets/logos/figma.png';
import htmllogo from '../assets/logos/html.png';
import mongologo from '../assets/logos/mongo.png';
import postgrelogo from '../assets/logos/postgreSQL.png';
import postmanlogo from '../assets/logos/postman.png';


// A generic wrapper for all logos
const Logo = ({ src, alt, className = '' }) => (
  <img
    src={src}
    alt={alt}
    loading="lazy"
    decoding="async"
    draggable="false"
    className={`w-full h-full object-contain ${className}`}
  />
);

export const ReactLogo = () => <Logo src={reactLogo} alt="React" />;
export const Nextjs = () => <Logo src={nextjsLogo} alt="Next.js" />;
export const Javascript = () => <Logo src={javascriptLogo} alt="JavaScript" />;
export const Typescript = () => <Logo src={typescriptLogo} alt="TypeScript" />;
export const Node = () => <Logo src={nodeLogo} alt="Node.js" />;
export const Git = () => <Logo src={gitLogo} alt="Git" />;
export const Tailwind = () => (
  <svg viewBox="0 0 54 33" className="w-full h-full object-contain" role="img" aria-label="Tailwind CSS">
    <path fill="#38bdf8" fillRule="evenodd" clipRule="evenodd" d="M27 0c-7.2 0-11.7 3.6-13.5 10.8 2.7-3.6 5.85-4.95 9.45-4.05 2.054.513 3.522 2.004 5.147 3.653C30.744 13.09 33.808 16.2 40.5 16.2c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C36.756 3.11 33.692 0 27 0zM13.5 16.2C6.3 16.2 1.8 19.8 0 27c2.7-3.6 5.85-4.95 9.45-4.05 2.054.514 3.522 2.004 5.147 3.653C17.244 29.29 20.308 32.4 27 32.4c7.2 0 11.7-3.6 13.5-10.8-2.7 3.6-5.85 4.95-9.45 4.05-2.054-.513-3.522-2.004-5.147-3.653C23.256 19.31 20.192 16.2 13.5 16.2z"/>
  </svg>
);
export const Figma = () => <Logo src={figmalogo} alt="Figma" />;
export const Php = () => <Logo src={phpLogo} alt="PHP" />;
export const Mysql = () => <Logo src={mysqlLogo} alt="MySQL" />;
export const Bootstrap = () => <Logo src={bootsraplogo} alt="Bootstrap" />;
export const Css = () => <Logo src={csslogo} alt="CSS" />;
export const Django = () => <Logo src={djangologo} alt="Django" className="brightness-0 invert opacity-85" />;
export const Html = () => <Logo src={htmllogo} alt="HTML" />;
export const MongoDB = () => <Logo src={mongologo} alt="MongoDB" />;
export const PostgreSQL = () => <Logo src={postgrelogo} alt="PostgreSQL" />;
export const Postman = () => <Logo src={postmanlogo} alt="Postman" />;