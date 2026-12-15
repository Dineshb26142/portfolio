import dineshPhoto from '../assets/dinesh.jpg';
import aiInterviewImg from '../assets/projects/ai-interview.svg';
import financeTrackerImg from '../assets/projects/finance-tracker.svg';
import faceRecognitionImg from '../assets/projects/face-recognition.svg';
import vrClassroomImg from '../assets/projects/vr-classroom.svg';

/**
 * Centralized Portfolio Content Configuration
 * -----------------------------------------
 * Edit this file to update any text, links, projects, skills, or contact settings.
 * To replace the profile photo: replace `src/assets/dinesh.jpg` with a new photo
 * or update the `dineshPhoto` import above.
 * To replace the resume PDF: overwrite `public/resume.pdf` with your actual PDF.
 */
export const portfolioContent = {
  personal: {
    name: 'Dinesh B',
    initials: 'DB',
    title: 'Aspiring Software Developer | AI & ML Enthusiast',
    location: 'Chennai, Tamil Nadu, India',
    email: 'dineshd8546@gmail.com',
    phone: '8056007654',
    languages: ['Tamil', 'English'],
    profileImage: dineshPhoto,
    profileAlt: 'Dinesh B - Software Developer & AI/ML Enthusiast',
    resumeUrl: `${import.meta.env.BASE_URL}resume.pdf`,
    resumeFileName: 'Dinesh_B_Resume.pdf',
  },

  social: {
    linkedin: 'https://www.linkedin.com/in/dinesh-b-6923303b1',
    // Add your real GitHub profile URL below when ready; leave empty to hide the icon.
    github: 'https://github.com/Dineshb26142',
    email: 'mailto:dineshd8546@gmail.com',
  },

  hero: {
    greeting: "Hi, I'm",
    headline: 'Aspiring Software Developer & AI/ML Enthusiast',
    typingRoles: [
      'Software Developer',
      'AI/ML Enthusiast',
      'Python & C++ Developer',
    ],
    tagline:
      'I build practical applications and explore intelligent technologies to solve real-world problems.',
  },

  about: {
    heading: 'About Me',
    subheading: 'A quick look at my background, academic focus, and career goals.',
    summary:
      'I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning. I have a foundation in Python, C++, MongoDB, web development and AI/ML concepts. I enjoy building practical applications, solving problems and continuously learning new technologies.',
    objectiveTitle: 'Career Objective',
    objective:
      'Seeking an entry-level software development opportunity to apply programming skills, contribute to practical projects, and grow through continuous learning and collaboration.',
    highlights: [
      {
        label: 'Specialization',
        value: 'B.E. CSE (AI & ML)',
      },
      {
        label: 'Institution',
        value: 'DMI College of Engineering',
      },
      {
        label: 'Expected Graduation',
        value: '2027',
      },
      {
        label: 'Academic Standing',
        value: 'CGPA: 7.75/10',
      },
    ],
  },

  skills: {
    heading: 'Technical Skills',
    subheading:
      'Core technologies, development tools, and problem-solving foundations I work with.',
    categories: [
      {
        id: 'programming',
        title: 'Programming',
        icon: 'Code2',
        description: 'Languages used for problem-solving, logic, and application building.',
        items: ['Python', 'C++'],
      },
      {
        id: 'database',
        title: 'Database',
        icon: 'Database',
        description: 'Structured and document-oriented data storage fundamentals.',
        items: ['MongoDB'],
      },
      {
        id: 'web',
        title: 'Web Development',
        icon: 'Globe',
        description: 'Building responsive, accessible interfaces and web applications.',
        items: ['HTML', 'CSS', 'JavaScript', 'Full-Stack Fundamentals'],
      },
      {
        id: 'core',
        title: 'Core Knowledge',
        icon: 'BrainCircuit',
        description: 'AI/ML specialization concepts alongside engineering habits.',
        items: [
          'Artificial Intelligence',
          'Machine Learning Fundamentals',
          'NLP Concepts',
          'Problem Solving',
          'Debugging',
          'Team Collaboration',
        ],
      },
    ],
  },

  experience: {
    heading: 'Internship Experience',
    subheading: 'Hands-on industry and structured programming experience.',
    items: [
      {
        id: 'novacorp',
        role: 'Software Engineer Intern',
        organization: 'NovaCorp Pvt. Ltd.',
        location: 'Chennai',
        period: 'June 2026 – July 2026',
        type: 'Internship',
        responsibilities: [
          'Supported application development and software implementation activities.',
          'Worked with team members to understand requirements.',
          'Contributed to assigned technical tasks.',
          'Applied programming logic and problem-solving skills while learning professional development workflows.',
        ],
      },
      {
        id: 'staxtech',
        role: 'C++ Intern',
        organization: 'StaxTech',
        location: '',
        period: 'August 2025',
        type: 'Internship',
        responsibilities: [
          'Practiced C++ programming concepts through practical assignments and structured coding exercises.',
          'Improved debugging and logical reasoning.',
          'Strengthened software development fundamentals.',
        ],
      },
    ],
  },

  projects: {
    heading: 'My Projects',
    subheading:
      'Concepts and technical explorations across web applications, AI/NLP, computer vision, and immersive learning.',
    items: [
      {
        id: 'ai-interview-platform',
        title: 'AI Interview Platform',
        description:
          'Developed a web-based platform concept to support interview preparation and mock interview practice. Explored AI/NLP concepts for organizing and analyzing interview responses.',
        image: aiInterviewImg,
        imageAlt: 'AI Interview Platform interface illustration showing response analysis',
        tags: ['Web Platform', 'AI / NLP Concepts', 'Frontend UI'],
        githubUrl: '',
        demoUrl: '',
      },
      {
        id: 'personal-finance-tracker',
        title: 'Personal Finance Tracker',
        description:
          'Created a web application concept for recording income and expenses, organizing transactions and tracking budgets. Explored charts and reports to visualize spending patterns.',
        image: financeTrackerImg,
        imageAlt: 'Personal Finance Tracker dashboard illustration with charts and budget cards',
        tags: ['Web Application', 'Budget Tracking', 'Data Visualization'],
        githubUrl: '',
        demoUrl: '',
      },
      {
        id: 'face-recognition-system',
        title: 'Face Recognition System',
        description:
          'An AI-based project exploring image processing, facial detection and face recognition functionality.',
        image: faceRecognitionImg,
        imageAlt: 'Face Recognition System illustration showing facial landmark detection',
        tags: ['AI Project', 'Image Processing', 'Facial Detection'],
        githubUrl: '',
        demoUrl: '',
      },
      {
        id: 'vr-classroom-simulation',
        title: 'VR Classroom Simulation',
        description:
          'Designed a virtual classroom concept focused on immersive learning and interactive educational experiences.',
        image: vrClassroomImg,
        imageAlt: 'VR Classroom Simulation illustration with virtual headset and 3D learning space',
        tags: ['Virtual Reality', 'Immersive Learning', 'Interactive Concept'],
        githubUrl: '',
        demoUrl: '',
      },
    ],
  },

  certifications: {
    heading: 'Certifications & Achievements',
    subheading: 'Verified courses, technical programs, and academic recognitions.',
    items: [
      {
        id: 'mongodb-cert',
        title: 'MongoDB',
        issuer: 'MongoDB, Inc.',
        category: 'Database Certification',
        icon: 'Database',
      },
      {
        id: 'fullstack-cert',
        title: 'Full Stack Development',
        issuer: 'Edunet Foundation',
        category: 'Web Development',
        icon: 'Layers',
      },
      {
        id: 'typewriting-cert',
        title: 'Typewriting Certificate with Distinction',
        issuer: 'Distinction Recognition',
        category: 'Achievement',
        icon: 'Award',
      },
      {
        id: 'srm-hackathon',
        title: 'Hackathon Participation Certificate',
        issuer: 'SRM College/University',
        category: 'Hackathon',
        icon: 'Trophy',
      },
      {
        id: 'prathyusha-cert',
        title: 'Participation Certificate',
        issuer: 'Prathyusha Engineering College',
        category: 'Technical Event',
        icon: 'BadgeCheck',
      },
    ],
  },

  education: {
    heading: 'Education',
    subheading: 'My academic journey in Computer Science and Engineering.',
    items: [
      {
        id: 'be-cse',
        degree: 'B.E. Computer Science and Engineering (AI & ML)',
        institution: 'DMI College of Engineering',
        location: 'Chennai, Tamil Nadu',
        period: 'Expected Graduation: 2027',
        details: 'CGPA: 7.75/10',
      },
      {
        id: 'hsc',
        degree: 'Higher Secondary Education (12th)',
        institution: "St. Joseph's Matriculation Higher Secondary School",
        location: 'Tamil Nadu',
        period: 'Completed',
        details: '12th Percentage: 65%',
      },
      {
        id: 'sslc',
        degree: 'SSLC (10th)',
        institution: "St. Joseph's Matriculation Higher Secondary School",
        location: 'Tamil Nadu',
        period: 'Completed',
        details: 'Passed',
      },
    ],
  },

  contact: {
    heading: "Let's Build Something Together!",
    description:
      "I'm interested in software development opportunities, internships and collaborations. Feel free to connect with me.",
    // To enable direct form submissions via Formspree:
    // 1. Create a form at https://formspree.io and copy its endpoint URL
    // 2. Paste it below, e.g. 'https://formspree.io/f/your_form_id'
    formspreeEndpoint: '',
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'certifications', label: 'Certifications' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
};
