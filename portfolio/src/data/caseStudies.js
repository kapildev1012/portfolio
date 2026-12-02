// Case studies for the featured projects.
// Facts here come from the project descriptions and resume already in this
// repo. Add metrics (load time, users, uptime…) only if you can back them up.
import wellfireImg from '../assets/projects/Project4.webp';
import hotspotImg from '../assets/projects/hotspot.webp';
import portfolioImg from '../assets/projects/project7.webp';

export const CASE_STUDIES = [
  {
    slug: 'wellfire-ecommerce',
    title: 'Wellfire Ecommerce',
    client: 'Wellfire',
    headline: 'A full-stack MERN storefront with real-time inventory, cart management and secure checkout.',
    image: wellfireImg,
    role: 'Founder & Lead Developer, Zippin Full-Stack Solutions',
    type: 'Client project · E-commerce',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'REST APIs'],
    liveUrl: 'https://wellfire-new2.vercel.app',
    repoUrl: 'https://github.com/kapildev1012/wellfire.new2',
    overview:
      'Wellfire needed an online storefront that could take orders directly and stay in sync with what was actually in stock. I designed and built the platform end to end on the MERN stack through Zippin Full-Stack Solutions.',
    built: [
      'Product catalogue backed by MongoDB, with stock levels kept up to date in real time',
      'Cart management that persists across the shopping session',
      'Secure checkout flow on top of a Node.js / Express REST API',
      'Admin-side order management so the business can track and fulfil orders',
    ],
    learnings:
      'Keeping inventory and the cart consistent while several customers shop at once shaped most of the backend design, from the data model to how orders reserve stock.',
  },
  {
    slug: 'hotspot-smartstock',
    title: 'Hotspot — SmartStock',
    client: 'Café Hotspot',
    headline: 'A multi-store inventory and order management system with real-time updates and role-based access.',
    image: hotspotImg,
    role: 'Founder & Lead Developer, Zippin Full-Stack Solutions',
    type: 'Client project · Operations software',
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'Socket.IO', 'JWT'],
    liveUrl: null,
    repoUrl: 'https://github.com/kapildev1012/hotspot.new',
    overview:
      'Café Hotspot runs more than one outlet, and stock, orders and revenue were tracked separately for each. SmartStock brings every store into one system, so owners and staff work from the same live data.',
    built: [
      'Store-wise dashboards with inventory levels for each outlet',
      'Order management with live updates pushed over Socket.IO',
      'Revenue analytics across stores',
      'JWT-based authentication with separate roles for owners and staff',
    ],
    learnings:
      'Designing roles and permissions first made the rest easier: each screen only had to show what that person was allowed to see and change.',
  },
  {
    slug: 'portfolio-website',
    title: 'Portfolio Website',
    client: 'Personal',
    headline: 'This portfolio: an interactive 3D hero, smooth scrolling and motion, tuned to stay fast on phones.',
    image: portfolioImg,
    role: 'Design & development',
    type: 'Personal project · Frontend',
    stack: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion', 'GSAP', 'Spline', 'Lenis'],
    liveUrl: '/',
    repoUrl: 'https://github.com/kapildev1012/portfolio',
    overview:
      'I wanted a portfolio that feels alive without being slow. It combines a Spline 3D scene, scroll-driven motion and a custom cursor, built with React and Vite.',
    built: [
      'Interactive 3D hero that follows the cursor and pauses itself when off screen',
      'Smooth scrolling with Lenis, synced with GSAP ScrollTrigger',
      'Responsive layouts for phones, tablets and desktop, with touch-friendly fallbacks',
      'Lazy-loaded sections, WebP images and a resolution cap on the 3D canvas for performance',
    ],
    learnings:
      'Most of the work went into performance: pausing the 3D scene off screen and swapping blur effects for gradients took scrolling from about 26 fps to 60.',
  },
];

export const getCaseStudy = (slug) => CASE_STUDIES.find((c) => c.slug === slug);

// Map a featured project title (Projects.jsx) to its case study slug
export const caseStudySlugFor = (title) =>
  CASE_STUDIES.find((c) => c.title === title)?.slug ?? null;
