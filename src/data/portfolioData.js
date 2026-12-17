import heroDeveloperImg from '../assets/partha-portrait.jpg';
import projectSatQueryImg from '../assets/project-satquery.jpg';
import projectDiabetesImg from '../assets/project-diabetes.jpg';
import projectTalentGapImg from '../assets/project-talentgap.jpg';
import projectSimonImg from '../assets/project-simon.jpg';
import projectSpotifyImg from '../assets/project-spotify.jpg';
import projectCameraImg from '../assets/project-camera.jpg';

export const PERSONAL_INFO = {
  name: 'PARTHA PRATIM MALLICK',
  college: 'JIS College Of Engineering',
  monogram: 'PPM',
  headline: 'BUILDING IDEAS INTO REALITY.',
  title: 'Full Stack Developer | Software Developer Engineer | Problem Solver',
  roles: [
    'Full Stack Developer',
    'Software Developer Engineer',
    'Competitive Programmer',
    'Problem Solver',
  ],
  intro:
    'I am a passionate Full Stack Developer and Computer Science student who loves transforming ideas into meaningful digital experiences. I enjoy building innovative applications, solving complex problems, and exploring emerging technologies.',
  availabilityBadge: 'OPEN TO INTERNSHIPS & OPPORTUNITIES',
  heroPortrait: heroDeveloperImg,
  ctaQuote: "Have an idea? Let's build something extraordinary together.",
};

export const SOCIAL_LINKS = [
  {
    id: 'github',
    label: 'GitHub',
    handle: 'github.com/Parthapratim-webdev',
    url: 'https://github.com/Parthapratim-webdev',
    placeholderHint: 'Add your GitHub profile URL in src/data/portfolioData.js',
    accent: '#FF5A1F',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'linkedin.com/in/partha-pratim-mallick-5917183a8',
    url: 'https://www.linkedin.com/in/partha-pratim-mallick-5917183a8/',
    placeholderHint: 'Add your LinkedIn profile URL in src/data/portfolioData.js',
    accent: '#F97316',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'leetcode.com/u/pv16ZejYRl',
    url: 'https://leetcode.com/u/pv16ZejYRl/',
    placeholderHint: 'Add your LeetCode profile URL in src/data/portfolioData.js',
    accent: '#FBBF24',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'parthapratimmallick29@gmail.com',
    url: 'mailto:parthapratimmallick29@gmail.com',
    placeholderHint: 'Add your contact email in src/data/portfolioData.js',
    accent: '#FF5A1F',
  },
];

export const ABOUT_STORY_NODES = [
  {
    id: 'foundation',
    tag: '01 / IDENTITY',
    title: 'Computer Science Student',
    subtitle: 'Algorithmic Thinking & Engineering Rigor',
    description:
      'Building a strong foundation in computer science fundamentals, data structures, and systems thinking—turning abstract theory into reliable software.',
    highlights: ['Computer Science & Engineering', 'Core DSA & Logic', 'Clean Architecture'],
  },
  {
    id: 'fullstack',
    tag: '02 / CRAFT',
    title: 'Full Stack Developer',
    subtitle: 'End-to-End Digital Experiences',
    description:
      'Designing responsive, high-craft user interfaces with React and modern CSS while engineering scalable APIs and data-driven backends with Node.js, Express, MongoDB, and SQL.',
    highlights: ['React.js & Modern UI', 'Node.js & Express.js', 'MongoDB & SQL'],
  },
  {
    id: 'solver',
    tag: '03 / MINDSET',
    title: 'Passionate Problem Solver',
    subtitle: 'Competitive Precision Under Pressure',
    description:
      'Sharpening analytical speed and edge-case mastery through algorithmic contests—highlighted by securing 1st position in LeetCode Biweekly Contest 180 and solving 400+ challenges.',
    highlights: ['1st in Biweekly Contest 180', '400+ Problems Solved', '100 Days Streak'],
  },
  {
    id: 'innovation',
    tag: '04 / VISION',
    title: 'Real-World Builder',
    subtitle: 'Exploring Emerging Technology',
    description:
      'From hackathon AI prototypes like SatQuery AI for SIH to full-stack healthcare predictors and proof-of-work talent platforms, I love shipping products that matter.',
    highlights: ['Smart India Hackathon (SIH)', 'AI & Full Stack Apps', 'Continuous Innovation'],
  },
];

export const SKILL_CATEGORIES = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Core systems, competitive programming & application logic',
    accent: 'from-[#3B82F6] to-[#22D3EE]',
    items: [
      { name: 'C', tag: 'Systems & Memory', symbol: 'C' },
      { name: 'C++', tag: 'Competitive DSA', symbol: 'C++' },
      { name: 'Java', tag: 'Object-Oriented', symbol: 'JV' },
      { name: 'Python', tag: 'AI & Scripting', symbol: 'PY' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Interactive interfaces, responsive layouts & modern motion',
    accent: 'from-[#22D3EE] to-[#3B82F6]',
    items: [
      { name: 'HTML', tag: 'Semantic Markup', symbol: 'HTML' },
      { name: 'CSS', tag: 'Modern Layouts', symbol: 'CSS' },
      { name: 'JavaScript', tag: 'ES6+ & DOM', symbol: 'JS' },
      { name: 'React.js', tag: 'Component UI', symbol: 'RX' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'Server runtime, routing & scalable application architecture',
    accent: 'from-[#9333EA] to-[#3B82F6]',
    items: [
      { name: 'Node.js', tag: 'Runtime Engine', symbol: 'ND' },
      { name: 'Express.js', tag: 'Web Framework', symbol: 'EX' },
    ],
  },
  {
    id: 'database',
    title: 'Database',
    subtitle: 'Structured relational schemas & flexible document stores',
    accent: 'from-[#3B82F6] to-[#9333EA]',
    items: [
      { name: 'MongoDB', tag: 'NoSQL Documents', symbol: 'MG' },
      { name: 'SQL', tag: 'Relational Data', symbol: 'SQL' },
    ],
  },
  {
    id: 'other',
    title: 'Engineering & Other',
    subtitle: 'Collaboration, API architecture & algorithmic mastery',
    accent: 'from-[#22D3EE] to-[#9333EA]',
    items: [
      { name: 'Git', tag: 'Version Control', symbol: 'GIT' },
      { name: 'GitHub', tag: 'Code Collaboration', symbol: 'GH' },
      { name: 'REST APIs', tag: 'Service Integration', symbol: 'API' },
      { name: 'Problem Solving', tag: 'Algorithms & Logic', symbol: 'DSA' },
    ],
  },
];

export const FEATURED_PROJECTS = [
  {
    id: 'satquery-ai',
    index: '01',
    name: 'SATQUERY AI',
    category: 'AI & Hackathon',
    badge: 'Smart India Hackathon (SIH)',
    image: projectSatQueryImg,
    description:
      'An innovative AI-based project developed for the Smart India Hackathon (SIH), designed to transform complex queries into actionable intelligent insights through an intuitive query workflow and clean web interface.',
    techStack: ['AI / ML', 'Full Stack Web', 'REST APIs', 'SIH Prototype'],
    githubUrl: 'https://github.com/Parthapratim-webdev/SatQuery-AI',
  },
  {
    id: 'diabetes-risk-predictor',
    index: '02',
    name: 'DIABETES RISK PREDICTOR',
    category: 'Full Stack & Healthcare',
    badge: 'Healthcare Full Stack',
    image: projectDiabetesImg,
    description:
      'A full-stack healthcare application that helps users assess diabetes risk through an interactive assessment system and integrated prediction model, connecting structured health inputs with end-to-end full-stack processing.',
    techStack: ['Full Stack', 'Prediction Model', 'Frontend UI', 'Backend API'],
    githubUrl: 'https://github.com/Parthapratim-webdev/Diabetes-Risk-Predictor',
  },
  {
    id: 'student-talent-gap',
    index: '03',
    name: 'STUDENT TALENT GAP',
    category: 'Full Stack & Platform',
    badge: 'Proof-of-Work Platform',
    image: projectTalentGapImg,
    description:
      'A full-stack platform designed to connect students and organizations through verified skills, curated portfolios, and authentic proof of work, helping bridge the gap between academic learning and industry readiness.',
    techStack: ['React.js', 'Node.js', 'Database', 'Verification Flow'],
    githubUrl: 'https://github.com/Parthapratim-webdev/Student-TalentGap',
  },
  {
    id: 'simon-says-game',
    index: '04',
    name: 'SIMON SAYS GAME',
    category: 'Interactive Frontend',
    badge: 'Memory Game',
    image: projectSimonImg,
    description:
      'An interactive memory-based browser game featuring dynamic sequence generation, progressive difficulty rounds, and responsive visual feedback built to test pattern recall and user interaction in real time.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Interactive Logic'],
    githubUrl: 'https://github.com/Parthapratim-webdev/Simon-Says-Game',
  },
  {
    id: 'spotify-music-web-app',
    index: '05',
    name: 'SPOTIFY MUSIC WEB APPLICATION',
    category: 'Interactive Frontend',
    badge: 'Media UI Experience',
    image: projectSpotifyImg,
    description:
      'A music streaming-inspired web application crafted with a modern dark-first user interface, clean media navigation hierarchy, and interactive playback-inspired controls designed across desktop and mobile viewports.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Modern UI'],
    githubUrl: 'https://github.com/Parthapratim-webdev/CSS-Project',
  },
  {
    id: 'camera-application',
    index: '06',
    name: 'CAMERA APPLICATION',
    category: 'Interactive Frontend',
    badge: 'Optical Web Interface',
    image: projectCameraImg,
    description:
      'A camera-based web application featuring an interactive frontend designed for intuitive browser capture workflows, responsive optical framing, and clean minimalist controls focused on usability.',
    techStack: ['HTML', 'CSS', 'JavaScript', 'Web Frontend'],
    githubUrl: 'https://github.com/Parthapratim-webdev/Camera-Project',
  },
];

export const ACHIEVEMENTS = [
  {
    id: 'biweekly-180',
    featured: true,
    rankLabel: '1ST PLACE',
    metric: '#1',
    title: 'Secured 1st Position in LeetCode Biweekly Contest 180',
    subtitle: 'Global Competitive Programming Milestone',
    description:
      'Achieved 1st place in LeetCode Biweekly Contest 180 by solving algorithmic problems with optimal time-space complexity and high execution speed.',
    badge: 'Champion Rank',
    accent: 'cyan',
  },
  {
    id: 'problems-solved',
    featured: false,
    rankLabel: 'CONSISTENCY',
    metric: '400+', // Easily update this number anytime
    title: 'Solved 400+ LeetCode Problems',
    subtitle: 'Algorithmic Breadth & Depth',
    description:
      'Practiced across arrays, graphs, dynamic programming, trees, greedy strategies, and bit manipulation to master technical problem solving.',
    badge: 'Editable Count',
    accent: 'blue',
  },
  {
    id: '100-days',
    featured: false,
    rankLabel: 'DEDICATION',
    metric: '100D',
    title: 'LeetCode 100 Days Coding Achievement',
    subtitle: 'Daily Engineering Discipline',
    description:
      'Maintained daily algorithmic problem-solving momentum for 100 days, demonstrating persistence, speed, and continuous technical growth.',
    badge: '100 Days Badge',
    accent: 'purple',
  },
];

export const EDUCATION_TIMELINE = [
  {
    id: 'cse-degree',
    period: '[Editable: Academic Year, e.g. 2023 – 2027]',
    type: 'Education',
    status: 'Current',
    title: 'Computer Science & Engineering Student',
    degree: '[Editable Placeholder: Degree Name, e.g., B.Tech in Computer Science & Engineering]',
    institution: 'JIS College Of Engineering',
    description:
      'Pursuing undergraduate studies in Computer Science and Engineering with a focus on full-stack web engineering, algorithms, and real-world software creation.',
    tags: ['Computer Science', 'Software Engineering', 'Editable Placeholder'],
  },
  {
    id: 'certifications',
    period: '[Editable: Year / Timeline]',
    type: 'Certifications',
    status: 'Editable',
    title: 'Certifications & Verified Coursework',
    degree: '[Editable Placeholder: Certification Title & Issuing Organization]',
    institution: '[Editable Placeholder: Platform / Institution]',
    description:
      'Dedicated space to list verified technical certifications, hackathon recognitions (such as Smart India Hackathon participation), and specialized coursework.',
    tags: ['SIH Participant', 'Add Certifications', 'Editable Placeholder'],
  },
  {
    id: 'internship-experience',
    period: 'Open to Opportunities',
    type: 'Experience',
    status: 'Available',
    title: 'Internship & Industry Experience',
    degree: '[Editable Placeholder: Software Engineering / Full Stack Intern Role]',
    institution: '[Editable Placeholder: Company / Organization Name]',
    description:
      'Currently open to internships and Software Developer Engineer opportunities. Ready to contribute strong problem-solving skills and full-stack execution to ambitious engineering teams.',
    tags: ['Open to Internships', 'SDE / Full Stack', 'Editable Placeholder'],
  },
];

export const NAV_ITEMS = [
  { id: 'hero', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'education', label: 'Timeline' },
  { id: 'contact', label: 'Connect' },
];
