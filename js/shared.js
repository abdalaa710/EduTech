/* ============================================
   EduTech Academy — Shared JavaScript
   ============================================ */

// ── TOAST ──────────────────────────────────
function showToast(message, type = 'info', duration = 3000) {
  let c = document.querySelector('.toast-container');
  if (!c) { c = document.createElement('div'); c.className = 'toast-container'; document.body.appendChild(c); }
  const icons = { success: 'fa-check-circle', error: 'fa-times-circle', info: 'fa-info-circle' };
  const t = document.createElement('div');
  t.className = `toast ${type}`;
  t.innerHTML = `<i class="fas ${icons[type]}"></i><span>${message}</span>`;
  c.appendChild(t);
  setTimeout(() => {
    t.style.animation = 'toastOut 0.3s ease forwards';
    setTimeout(() => t.remove(), 300);
  }, duration);
}

// ── STORAGE ────────────────────────────────
const Storage = {
  get(k)    { try { return JSON.parse(localStorage.getItem('et_' + k)); } catch { return null; } },
  set(k, v) { try { localStorage.setItem('et_' + k, JSON.stringify(v)); } catch {} },
  del(k)    { localStorage.removeItem('et_' + k); }
};

// ── AUTH ────────────────────────────────────
const Auth = {
  login(user)    { Storage.set('user', user); },
  logout()       { Storage.del('user'); window.location.href = 'index.html'; },
  getUser()      { return Storage.get('user'); },
  isLoggedIn()   { return !!this.getUser(); },
  requireLogin() { if (!this.isLoggedIn()) { window.location.href = 'index.html'; return false; } return true; }
};

// ── PROGRESS ────────────────────────────────
const Progress = {
  getCompleted(cid)        { return Storage.get(`prog_${cid}`) || []; },
  markComplete(cid, lid)   {
    const a = this.getCompleted(cid);
    if (!a.includes(lid)) { a.push(lid); Storage.set(`prog_${cid}`, a); }
  },
  getPercent(cid, total)   {
    const n = this.getCompleted(cid).length;
    return total > 0 ? Math.round((n / total) * 100) : 0;
  },
  isCompleted(cid, lid)    { return this.getCompleted(cid).includes(lid); }
};

// ── HEADER ──────────────────────────────────
function renderUserHeader() {
  const user   = Auth.getUser();
  const avatar = document.querySelector('.avatar-btn');
  if (avatar && user) {
    avatar.textContent = user.name.charAt(0).toUpperCase();
    avatar.title       = user.name;
  }
}

function animateProgressBars() {
  document.querySelectorAll('.progress-fill[data-w]').forEach(b => {
    setTimeout(() => { b.style.width = b.dataset.w + '%'; }, 300);
  });
}

// ── COURSES DATA ────────────────────────────
const COURSES = [
  {
    id: 'ai-fundamentals',
    title: 'Artificial Intelligence Fundamentals',
    description: 'Master core AI concepts, neural networks, and machine learning through hands-on university-level content.',
    category: 'AI & ML',
    duration: '2h 58m',
    totalLessons: 10,
    instructor: 'Andrew Ng — DeepLearning.AI',
    rating: 4.9, students: 8200,
    icon: 'fa-brain', color: '#1B6CF2',
    tags: ['Python', 'ML', 'Neural Networks', 'NLP'],
    lessons: [
      { id: 'l1',  title: 'What is AI? — Introduction & Overview',       duration: '15:52', videoId: 'ad79nYk2keg' },
      { id: 'l2',  title: 'Neural Networks Visual Explanation',           duration: '19:13', videoId: 'aircAruvnKk' },
      { id: 'l3',  title: 'Gradient Descent — How Models Learn',         duration: '21:03', videoId: 'IHZwWFHWa-w' },
      { id: 'l4',  title: 'Backpropagation Step by Step',                duration: '14:00', videoId: 'Ilg3gGewQ5U' },
      { id: 'l5',  title: 'Convolutional Neural Networks',               duration: '22:00', videoId: 'YRhxdVk_sIs' },
      { id: 'l6',  title: 'Natural Language Processing Fundamentals',    duration: '26:18', videoId: 'fOvTtapxa9c' },
      { id: 'l7',  title: 'Transformers & Attention Mechanism',          duration: '18:00', videoId: '4Bdc55j80l8' },
      { id: 'l8',  title: 'Reinforcement Learning Basics',               duration: '20:00', videoId: 'nIgIv4IfJ0o' },
      { id: 'l9',  title: 'AI Ethics & Bias',                            duration: '15:00', videoId: 'gV0_raKR2UQ' },
      { id: 'l10', title: 'AI in Real Life — Applications & Trends',     duration: '27:00', videoId: 'mJeNghZXtMo' },
    ]
  },
  {
    id: 'fullstack-web',
    title: 'Full-Stack Web Development',
    description: 'Build production-ready web apps from scratch with HTML, CSS, JavaScript, and Node.js.',
    category: 'Web Dev',
    duration: '5h 12m',
    totalLessons: 10,
    instructor: 'Beau Carnes — freeCodeCamp',
    rating: 4.9, students: 12400,
    icon: 'fa-code', color: '#00C2A8',
    tags: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    lessons: [
      { id: 'l1',  title: 'HTML5 Structure & Semantic Elements',         duration: '46:00', videoId: 'kUMe1FH4CHE' },
      { id: 'l2',  title: 'CSS3 Layouts, Flexbox & Grid',               duration: '37:00', videoId: '1Rs2ND1ryYc' },
      { id: 'l3',  title: 'JavaScript Essentials for the Web',          duration: '48:00', videoId: 'PkZNo7MFNFg' },
      { id: 'l4',  title: 'DOM Manipulation & Events',                  duration: '31:00', videoId: '5fb2aPlgoys' },
      { id: 'l5',  title: 'Async JavaScript & Fetch API',               duration: '28:00', videoId: 'ZYb_ZU8LNxs' },
      { id: 'l6',  title: 'React.js Full Crash Course',                 duration: '60:00', videoId: 'bMknfKXIFA8' },
      { id: 'l7',  title: 'Node.js & Express Fundamentals',             duration: '32:00', videoId: 'fBNz5xF-Kx4' },
      { id: 'l8',  title: 'REST APIs & JSON',                           duration: '25:00', videoId: '-MTSQjw5DrM' },
      { id: 'l9',  title: 'SQL & Databases Basics',                     duration: '35:00', videoId: 'HXV3zeQKqGY' },
      { id: 'l10', title: 'Deploying Your App to the Web',              duration: '20:00', videoId: 'l134cBAJCuc' },
    ]
  },
  {
    id: 'data-science',
    title: 'Data Science with Python',
    description: 'Analyze real-world data, build visualizations, and create predictive models using Python.',
    category: 'Data Science',
    duration: '4h 32m',
    totalLessons: 10,
    instructor: 'Keith Galli — Data Scientist',
    rating: 4.8, students: 6700,
    icon: 'fa-chart-line', color: '#FF4757',
    tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib'],
    lessons: [
      { id: 'l1',  title: 'Python for Data Science Crash Course',       duration: '34:00', videoId: '_uQrJ0TkZlc' },
      { id: 'l2',  title: 'NumPy Complete Tutorial',                    duration: '35:00', videoId: 'QUT1VHiLmmI' },
      { id: 'l3',  title: 'Pandas for Data Analysis',                  duration: '40:00', videoId: 'vmEHCJofslg' },
      { id: 'l4',  title: 'Data Visualization with Matplotlib',        duration: '29:00', videoId: 'DAQNHzOcO5A' },
      { id: 'l5',  title: 'Seaborn — Advanced Visualization',          duration: '20:00', videoId: 'ooqXQ37XHMM' },
      { id: 'l6',  title: 'Scikit-Learn — Machine Learning Basics',    duration: '38:00', videoId: 'pqNCD_5r0IU' },
      { id: 'l7',  title: 'Exploratory Data Analysis (EDA)',            duration: '25:00', videoId: 'xi0vhXFPegw' },
      { id: 'l8',  title: 'Statistical Analysis with Python',          duration: '28:00', videoId: 'MdHtK4fC8YQ' },
      { id: 'l9',  title: 'Building Predictive Models',                duration: '30:00', videoId: 'M9Itm95JzL0' },
      { id: 'l10', title: 'Data Science Project Walkthrough',          duration: '33:00', videoId: 'r-uOLxNPyGg' },
    ]
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity Essentials',
    description: 'Protect systems and networks from attacks. Learn ethical hacking and InfoSec fundamentals.',
    category: 'Security',
    duration: '3h 45m',
    totalLessons: 10,
    instructor: 'NetworkChuck',
    rating: 4.7, students: 5100,
    icon: 'fa-shield-alt', color: '#FFB300',
    tags: ['Networking', 'Linux', 'Ethical Hacking'],
    lessons: [
      { id: 'l1',  title: 'Cybersecurity for Beginners Overview',       duration: '31:00', videoId: 'inWWhr5tnEA' },
      { id: 'l2',  title: 'How the Internet & Networking Work',         duration: '25:00', videoId: 'qiQR5rTSshw' },
      { id: 'l3',  title: 'Phishing & Social Engineering Attacks',     duration: '27:00', videoId: 'u9dBGWVwMMA' },
      { id: 'l4',  title: 'Linux for Hackers — Getting Started',       duration: '29:00', videoId: 'VbEx7B_PTOE' },
      { id: 'l5',  title: 'Ethical Hacking Full Introduction',         duration: '30:00', videoId: '3Kq1MIfTWCE' },
      { id: 'l6',  title: 'Cryptography & Encryption Basics',          duration: '22:00', videoId: 'AQDCe585Lnc' },
      { id: 'l7',  title: 'Network Scanning with Nmap',                duration: '18:00', videoId: '4t4kBkMsDbQ' },
      { id: 'l8',  title: 'Web Application Security (OWASP Top 10)',   duration: '35:00', videoId: 'rWHvp7rUMnk' },
      { id: 'l9',  title: 'Penetration Testing Fundamentals',          duration: '28:00', videoId: '86_TE-gQnTE' },
      { id: 'l10', title: 'Building a Career in Cybersecurity',        duration: '20:00', videoId: 'lpa8uy4DyMo' },
    ]
  },
  {
    id: 'mobile-dev',
    title: 'Mobile App Development',
    description: 'Build cross-platform mobile apps using React Native from zero to deployed.',
    category: 'Mobile',
    duration: '4h 10m',
    totalLessons: 10,
    instructor: 'Maximilian Schwarzmüller — Academind',
    rating: 4.8, students: 7300,
    icon: 'fa-mobile-alt', color: '#9B59B6',
    tags: ['React Native', 'JavaScript', 'iOS', 'Android'],
    lessons: [
      { id: 'l1',  title: 'React Native Introduction & Setup',         duration: '20:00', videoId: '0-S5a0eXPoc' },
      { id: 'l2',  title: 'Core Components & Styling',                 duration: '28:00', videoId: 'ur6I5m2nTvk' },
      { id: 'l3',  title: 'Navigation in React Native',               duration: '35:00', videoId: '28Xr22XDcDg' },
      { id: 'l4',  title: 'State Management with Redux',              duration: '30:00', videoId: 'poQXNp9ItL4' },
      { id: 'l5',  title: 'Working with APIs & Fetch',                duration: '22:00', videoId: '-H3oSEFGEDM' },
      { id: 'l6',  title: 'Camera, Location & Device APIs',           duration: '25:00', videoId: 'iMSCXMm9s4s' },
      { id: 'l7',  title: 'Push Notifications',                       duration: '18:00', videoId: 'w9n7_WdOFKc' },
      { id: 'l8',  title: 'Animations in React Native',              duration: '20:00', videoId: 'IOJCXHj3Lxo' },
      { id: 'l9',  title: 'Firebase Integration',                     duration: '30:00', videoId: 'RRQuyAKNOnk' },
      { id: 'l10', title: 'Publishing to App Store & Play Store',     duration: '22:00', videoId: 'oBWBDaqNuws' },
    ]
  },
  {
    id: 'cloud-aws',
    title: 'Cloud Computing with AWS',
    description: 'Master Amazon Web Services — from basics to deploying scalable cloud infrastructure.',
    category: 'Cloud',
    duration: '3h 55m',
    totalLessons: 10,
    instructor: 'freeCodeCamp — AWS Certified',
    rating: 4.7, students: 4800,
    icon: 'fa-cloud', color: '#E67E22',
    tags: ['AWS', 'Cloud', 'DevOps', 'S3', 'EC2'],
    lessons: [
      { id: 'l1',  title: 'Cloud Computing Fundamentals',              duration: '20:00', videoId: 'M988_fsOSWo' },
      { id: 'l2',  title: 'AWS Overview & Core Services',             duration: '25:00', videoId: 'a9__D53WsUs' },
      { id: 'l3',  title: 'EC2 — Virtual Servers on AWS',            duration: '28:00', videoId: 'iHX-jtKIVNA' },
      { id: 'l4',  title: 'S3 — Object Storage Deep Dive',           duration: '22:00', videoId: 'tfU0JEZjcsg' },
      { id: 'l5',  title: 'IAM — Identity & Access Management',      duration: '18:00', videoId: 'SXSqhTn2DuE' },
      { id: 'l6',  title: 'RDS — Managed Databases on AWS',          duration: '20:00', videoId: 'eMzCI7S1P9M' },
      { id: 'l7',  title: 'Lambda — Serverless Computing',           duration: '24:00', videoId: 'eOBq__h4OJ4' },
      { id: 'l8',  title: 'VPC & Networking on AWS',                 duration: '26:00', videoId: 'hiKPPy584Mg' },
      { id: 'l9',  title: 'CloudFormation & Infrastructure as Code', duration: '22:00', videoId: 'Ompco_Slhq0' },
      { id: 'l10', title: 'AWS Cost Optimization & Best Practices',  duration: '20:00', videoId: 'YzHKcvwAFtY' },
    ]
  },
  {
    id: 'uiux-design',
    title: 'UI/UX Design Masterclass',
    description: 'Learn design thinking, Figma, wireframing, and prototyping to build beautiful products.',
    category: 'Design',
    duration: '4h 20m',
    totalLessons: 10,
    instructor: 'Gary Simon — DesignCourse',
    rating: 4.8, students: 9100,
    icon: 'fa-paint-brush', color: '#E91E8C',
    tags: ['Figma', 'UX', 'Prototyping', 'Design Thinking'],
    lessons: [
      { id: 'l1',  title: 'UI/UX Design Fundamentals',               duration: '22:00', videoId: 'c9Wg6Cb_YlU' },
      { id: 'l2',  title: 'Design Thinking Process',                 duration: '18:00', videoId: '_r0VX-aU_T8' },
      { id: 'l3',  title: 'Figma Complete Beginners Guide',         duration: '60:00', videoId: 'FTFaQWZBqQ8' },
      { id: 'l4',  title: 'Color Theory for UI Designers',          duration: '20:00', videoId: 'AvgCkHrcj90' },
      { id: 'l5',  title: 'Typography in UI Design',               duration: '18:00', videoId: 'yom0nogFN3k' },
      { id: 'l6',  title: 'Wireframing & Low Fidelity Prototypes', duration: '25:00', videoId: 'rIehsqqYFEM' },
      { id: 'l7',  title: 'Component Libraries & Design Systems',  duration: '28:00', videoId: 'EK-pHkc5EL4' },
      { id: 'l8',  title: 'User Research & Usability Testing',     duration: '22:00', videoId: 'SAUGhFe3AXE' },
      { id: 'l9',  title: 'Micro-interactions & Animations',       duration: '20:00', videoId: 'GrIF6OA_Qu0' },
      { id: 'l10', title: 'Building a UX Portfolio',              duration: '27:00', videoId: 'vM3ETscBqnQ' },
    ]
  },
  {
    id: 'devops',
    title: 'DevOps Engineering',
    description: 'Master CI/CD pipelines, Docker, Kubernetes, and modern DevOps practices.',
    category: 'DevOps',
    duration: '4h 48m',
    totalLessons: 10,
    instructor: 'TechWorld with Nana',
    rating: 4.8, students: 5600,
    icon: 'fa-cogs', color: '#1ABC9C',
    tags: ['Docker', 'Kubernetes', 'CI/CD', 'Linux'],
    lessons: [
      { id: 'l1',  title: 'DevOps Introduction & Culture',           duration: '18:00', videoId: 'Xrgk023l4lI' },
      { id: 'l2',  title: 'Linux Command Line for DevOps',          duration: '35:00', videoId: 'ZtqBQ68cfJc' },
      { id: 'l3',  title: 'Git & Version Control Deep Dive',        duration: '30:00', videoId: 'RGOj5yH7evk' },
      { id: 'l4',  title: 'Docker Complete Tutorial',              duration: '60:00', videoId: 'fqMOX6JJhGo' },
      { id: 'l5',  title: 'Docker Compose & Multi-Container Apps', duration: '28:00', videoId: 'SXwC9fSwct8' },
      { id: 'l6',  title: 'Kubernetes for Beginners',             duration: '60:00', videoId: 'X48VuDVv0do' },
      { id: 'l7',  title: 'CI/CD with GitHub Actions',            duration: '25:00', videoId: 'R8_veQiYBjI' },
      { id: 'l8',  title: 'Jenkins Pipelines',                    duration: '22:00', videoId: 'FX322RVNGj4' },
      { id: 'l9',  title: 'Infrastructure as Code with Terraform', duration: '30:00', videoId: 'SLB_c_ayRMo' },
      { id: 'l10', title: 'Monitoring with Prometheus & Grafana',  duration: '20:00', videoId: 'h4Sl21AKiDg' },
    ]
  },
  {
    id: 'game-dev',
    title: 'Game Development with Unity',
    description: 'Create 2D and 3D games using Unity engine and C# from complete beginner to published game.',
    category: 'Game Dev',
    duration: '5h 30m',
    totalLessons: 10,
    instructor: 'Brackeys (Unity Expert)',
    rating: 4.9, students: 11200,
    icon: 'fa-gamepad', color: '#8E44AD',
    tags: ['Unity', 'C#', '2D', '3D', 'Game Design'],
    lessons: [
      { id: 'l1',  title: 'Unity Interface & Setup',                  duration: '18:00', videoId: 'IlKaB1etrik' },
      { id: 'l2',  title: 'C# Scripting for Unity Beginners',        duration: '35:00', videoId: 'Z0Z2kCgADIY' },
      { id: 'l3',  title: 'Creating Your First 2D Game',            duration: '40:00', videoId: 'on9nwbZngyw' },
      { id: 'l4',  title: 'Physics & Rigidbody in Unity',           duration: '20:00', videoId: 'sMekzfTTjfc' },
      { id: 'l5',  title: 'UI & HUD Design in Unity',              duration: '25:00', videoId: 'zc8ac_qUXQY' },
      { id: 'l6',  title: 'Animations & Animator Controller',      duration: '28:00', videoId: 'vApG8aYD5aI' },
      { id: 'l7',  title: 'Audio in Unity — Sound Effects & Music', duration: '15:00', videoId: '6OT43pvUyfY' },
      { id: 'l8',  title: 'Lighting & Visual Effects',             duration: '22:00', videoId: 'WWe_TQFCpEg' },
      { id: 'l9',  title: '3D Game Development Basics',           duration: '45:00', videoId: 'j48LtUkZRjU' },
      { id: 'l10', title: 'Building & Publishing Your Game',      duration: '22:00', videoId: '7nxKAtxGSn8' },
    ]
  },
  {
    id: 'automation-rpa',
    title: 'Automation (RPA)',
    description: 'Automate repetitive business processes using UiPath, Python scripting, and modern RPA tools.',
    category: 'Automation',
    duration: '3h 20m',
    totalLessons: 10,
    instructor: 'Automation Anywhere Academy',
    rating: 4.6, students: 3400,
    icon: 'fa-robot', color: '#2ECC71',
    tags: ['UiPath', 'Python', 'RPA', 'Automation'],
    lessons: [
      { id: 'l1',  title: 'What is RPA? — Introduction',              duration: '15:00', videoId: 'Kd0OZ9pDMoA' },
      { id: 'l2',  title: 'Python Automation for Beginners',          duration: '30:00', videoId: 's8XjEuplx_U' },
      { id: 'l3',  title: 'Web Scraping with Python',                duration: '28:00', videoId: 'XVv6mJpFOb0' },
      { id: 'l4',  title: 'Automating Excel with Python',            duration: '25:00', videoId: '7l5SBHDnMaM' },
      { id: 'l5',  title: 'UiPath Studio — Getting Started',         duration: '20:00', videoId: 'lSfpGPSKdLY' },
      { id: 'l6',  title: 'Building Your First UiPath Bot',          duration: '22:00', videoId: 'R7yMUPTXJEU' },
      { id: 'l7',  title: 'Working with Selectors & Activities',    duration: '18:00', videoId: 'yJHkf24FX-Q' },
      { id: 'l8',  title: 'Email Automation & Outlook Integration', duration: '20:00', videoId: 'O5Yd0JFsqcw' },
      { id: 'l9',  title: 'Error Handling & Debugging in UiPath',  duration: '15:00', videoId: 'Z9tVZHnBT-w' },
      { id: 'l10', title: 'RPA Best Practices & Deployment',        duration: '17:00', videoId: 'R7Ohfy32w6A' },
    ]
  }
];

// ── DOMContentLoaded ─────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  renderUserHeader();
  animateProgressBars();
});
