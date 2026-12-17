export const person = {
  name: 'Fathima Fida C',
  shortName: 'Fathima Fida',
  title: 'Computer Science Graduate | Aspiring Software Developer',
  location: 'Manjeri, Kerala, India',
  email: 'fathimafida.cf@gmail.com',
  github: 'https://github.com/fida-fei',
  linkedin: 'https://www.linkedin.com/in/fathima-fida-286086448',
  resume: '/Fathima-Fida-C-Resume.pdf',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const skillGroups = [
  { title: 'Languages', items: ['Python', 'PHP', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Frontend', items: ['React', 'Vite', 'Tailwind CSS'] },
  { title: 'Backend and Database', items: ['PHP', 'Node.js (Vercel serverless)', 'MySQL', 'REST APIs'] },
  { title: 'AI and Data', items: ['Machine Learning fundamentals', 'Pandas', 'Scikit-learn', 'API integration'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'XAMPP'] },
]

export const projectFilters = ['All', 'Full-Stack', 'AI & Data', 'Python']

export const projects = [
  {
    id: 'trailo',
    title: 'TrailO',
    kind: 'AI-powered travel planning application',
    categories: ['Full-Stack', 'AI & Data'],
    summary:
      'A trip planner that builds a one-day itinerary from your time, transport, energy, budget and up to three vibes.',
    tech: ['React', 'JavaScript', 'Vite', 'Tailwind CSS', 'Vercel', 'Gemini API'],
    features: [
      'Multi-step form with loading and error states',
      'Serverless API on Vercel that calls the Gemini API',
      'Input validation and rate limiting to protect the API',
      'Responsive, component-based interface',
    ],
    github: 'https://github.com/fida-fei/trailo',
    live: 'https://trailo-three.vercel.app',
  },
  {
    id: 'breezy',
    title: 'Breezy',
    kind: 'Weather data analysis and machine learning',
    tagline: 'Predict the wind. Visualize the flow.',
    categories: ['AI & Data', 'Python'],
    summary:
      'A machine learning project that predicts wind speed and direction from historical weather data.',
    tech: ['Python', 'Pandas', 'NumPy', 'Scikit-learn', 'Matplotlib'],
    features: [
      'Collected and cleaned historical weather data',
      'Exploratory data analysis',
      'Random Forest models for wind speed and direction',
      'Model evaluation with time-series validation',
    ],
    github: 'https://github.com/fida-fei/breezy',
    live: null,
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    kind: 'Full-stack web application',
    categories: ['Full-Stack'],
    summary:
      'A PHP and MySQL application for managing student records with basic CRUD operations.',
    tech: ['PHP', 'MySQL', 'HTML', 'CSS', 'XAMPP'],
    features: [
      'Add, view, edit and delete student records',
      'Search functionality',
      'Server-side email validation and duplicate email handling',
      'Prepared statements to prevent SQL injection',
    ],
    github: 'https://github.com/fida-fei/student-management-system',
    live: null,
  },
  {
    id: 'python-learning',
    title: 'Python and OOP Practice',
    kind: 'Python programming',
    categories: ['Python'],
    summary:
      'Python exercises and small projects built while learning programming fundamentals and object-oriented programming.',
    tech: ['Python'],
    features: [
      'Functions, loops, dictionaries and sets, exception handling',
      'Classes, objects, constructors and methods',
      'Exercises: Email Simulator, Budget App, Planet Class, Employee Class',
    ],
    github: 'https://github.com/fida-fei/python-learning',
    live: null,
  },
]

export const education = {
  degree: 'Bachelor of Science in Computer Science',
  school: "KAHM Unity Women's College, Manjeri",
  years: '2023 – 2026',
}

export const learning = [
  'Advanced Python',
  'Object-Oriented Programming',
  'Data Structures and Algorithms',
  'Machine Learning',
  'Full-Stack Development',
  'Cloud Computing',
  'DevOps Fundamentals',
]