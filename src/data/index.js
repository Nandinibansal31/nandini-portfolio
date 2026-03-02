// ─── PORTFOLIO DATA ────────────────────────────────────────────────────────────

export const PERSONAL = {
  name: 'Nandini Bansal',
  firstName: 'Nandini',
  lastName: 'Bansal',
  role: 'Software Engineer | Frontend Developer | AI Enthusiast',
  location: 'Meerut, India',
  email: 'nandinibansal84@gmail.com',
  github: 'https://github.com/Nandinibansal31',
  linkedin: 'https://www.linkedin.com/in/nandini-bansal-61ba67273/',
  bio1: "I'm a passionate Software Engineer specializing in frontend development and AI-driven solutions. Currently working as an SDE Trainee at Rapipay, building production-grade React applications.",
  bio2: 'With a B.Tech in Computer Science (AI) from KIET Group of Institutions, I combine strong engineering fundamentals with a love for crafting beautiful, performant user interfaces.',
  bio3: 'Beyond coding, I am passionate about data science, machine learning, and building tools that make real-world impact. I thrive at the intersection of design and technology.',
  typingWords: [
    'Frontend Developer',
    'React Specialist',
    'AI Enthusiast',
    'TypeScript',
    'Problem Solver',
  ],
}

export const STATS = [
  { value: '8.5', label: 'CGPA / 10' },
  { value: '15+', label: 'UI Components Built' },
  { value: '2+',  label: 'Production Apps' },
  { value: '95%', label: 'Class XII Score' },
]

export const EXPERIENCE = [
  {
    role: 'SDE Trainee',
    company: 'Rapipay',
    period: 'July 2025 – Feb 2026',
    type: 'Full Time',
    duties: [
      'Contributed to frontend development of 2+ production applications (nye.money & Admin Portal) using React and TypeScript',
      'Built and maintained 15+ reusable UI components in Nye Shared Library',
      'Revamped Admin Portal UI improving usability and responsiveness by 25–30%',
      'Implemented Feature Management, CUG Management, CRM Ticket Management, AWS S3 Bucket Management modules',
      'Developed Customer Care module and PAN Capture onboarding workflow',
      'Worked in production environment with Git/GitHub, AWS, MongoDB',
    ],
    tech: ['React', 'TypeScript', 'MongoDB', 'AWS', 'Git', 'Tailwind CSS'],
    color: '#00F5D4',
  },
]

export const EDUCATION = [
  {
    degree: 'B.Tech CSE (Artificial Intelligence)',
    school: 'KIET Group of Institutions, Delhi NCR',
    period: '2021 – 2025',
    metric: 'CGPA: 8.5/10',
    color: '#7B61FF',
  },
  {
    degree: 'Class XII',
    school: 'Board of High School & Intermediate Education',
    period: '2021',
    metric: '95%',
    color: '#FF6B6B',
  },
  {
    degree: 'Class X',
    school: 'Board of High School & Intermediate Education',
    period: '2019',
    metric: '94.4%',
    color: '#F59E0B',
  },
]

export const PROJECTS = [
  {
    id: 1,
    emoji: '📊',
    title: 'Salary Prediction Model',
    shortDesc: 'Machine learning model using Simple Linear Regression to predict salaries based on years of experience.',
    longDesc: 'Built a complete end-to-end ML pipeline using Scikit-learn\'s Linear Regression. Dataset preprocessing with Pandas, visualization with Matplotlib/Seaborn, model evaluation with R² score and MSE. Demonstrated real-world applicability with clear documentation and reproducible results.',
    tech: ['Python', 'Scikit-learn', 'Matplotlib', 'Seaborn', 'Pandas'],
    github: 'https://github.com/Nandinibansal31/Simple_linear_regression',
    color: '#00F5D4',
  },
  {
    id: 2,
    emoji: '⚡',
    title: 'Blinkit Power BI Dashboard',
    shortDesc: 'Interactive BI dashboard for Blinkit with advanced DAX calculations and real-time KPI tracking.',
    longDesc: 'Developed a comprehensive Power BI dashboard analyzing Blinkit\'s sales, inventory, and customer trends. Used Power Query for data transformation, DAX for complex measures, and implemented drill-through functionality for granular analysis. Presented 10+ KPIs with dynamic filtering.',
    tech: ['Power BI', 'Excel', 'Power Query', 'DAX'],
    github: 'https://github.com/Nandinibansal31/PowerBI_dashboard',
    color: '#7B61FF',
  },
  {
    id: 3,
    emoji: '🏥',
    title: 'Multiple Disease Prediction',
    shortDesc: 'AI-powered web app predicting diabetes, heart disease, and Parkinson\'s using trained ML models.',
    longDesc: 'Full-stack ML web app with Streamlit UI. Trained separate classifiers for Diabetes (SVM), Heart Disease (Logistic Regression), and Parkinson\'s (SVM) using Scikit-learn. Achieved high accuracy on test sets. Deployed with pickle serialization for model persistence and real-time prediction.',
    tech: ['Python', 'Scikit-learn', 'Streamlit', 'SVM', 'Pickle'],
    github: 'https://github.com/Nandinibansal31/public_ml_web_app',
    color: '#FF6B6B',
  },
  {
    id: 4,
    emoji: '🎬',
    title: 'AI Frame Interpolation App',
    shortDesc: 'AI-based video enhancement app generating intermediate frames to smooth video playback.',
    longDesc: 'Leveraged OpenCV\'s optical flow algorithms and AI-based interpolation to generate smooth intermediate frames between video frames. Built an intuitive Streamlit interface allowing users to upload videos, select interpolation strength, and download enhanced output with significant FPS improvement.',
    tech: ['Python', 'Streamlit', 'OpenCV', 'AI/ML', 'NumPy'],
    github: 'https://github.com/Nandinibansal31/AI-Based-Frame-Interpolation',
    color: '#F59E0B',
  },
]

export const SKILLS = [
  {
    category: 'Languages',
    color: '#00F5D4',
    items: ['JavaScript', 'TypeScript', 'Python', 'C++', 'C', 'SQL'],
  },
  {
    category: 'Frontend',
    color: '#7B61FF',
    items: ['React.js', 'Tailwind CSS', 'HTML/CSS', 'Responsive Design', 'Next.js'],
  },
  {
    category: 'Data & ML',
    color: '#FF6B6B',
    items: ['Pandas', 'NumPy', 'Scikit-learn', 'Power BI', 'Tableau', 'Matplotlib'],
  },
  {
    category: 'Databases',
    color: '#F59E0B',
    items: ['MongoDB', 'MySQL', 'Firebase'],
  },
  {
    category: 'Tools & DevOps',
    color: '#10B981',
    items: ['Git/GitHub', 'Docker', 'Postman', 'CI/CD', 'AWS', 'Streamlit'],
  },
]

export const ACHIEVEMENTS = [
  {
    icon: '🏆',
    title: 'Naukri Campus Young Turks 2024',
    subtitle: 'A national competitive assessment for engineering graduates',
    stats: [
      { value: 95,      suffix: 'th',  label: 'Percentile Secured', color: '#00F5D4', format: false },
      { value: 23156,   suffix: '',    label: 'All India Rank',      color: '#7B61FF', format: true  },
      { value: 500000,  suffix: '+',   label: 'Total Participants',  color: '#FF6B6B', format: true  },
    ],
  },
]

export const CERTIFICATIONS = [
  { icon: '🎯', name: 'Data Analytics',      issuer: 'Deloitte',            color: '#00F5D4' },
  { icon: '🐍', name: 'Python for Data Science', issuer: 'GUVI',           color: '#7B61FF' },
  { icon: '📊', name: 'Power BI',             issuer: 'Infosys SpringBoard', color: '#FF6B6B' },
  { icon: '🤖', name: 'AI and Data Skills',   issuer: 'YBI Foundation',     color: '#F59E0B' },
]
