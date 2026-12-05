import { ProfileData } from '../types/profile';

export const DEFAULT_PORTRAIT_URL =
  '/src/assets/images/archit_pandey_portrait_hd_1796478327471.jpg';

export const DEFAULT_WORKSPACE_URL =
  '/src/assets/images/about_workspace_desk_1796477605884.jpg';

export const DEFAULT_PROFILE: ProfileData = {
  fullName: 'Archit Pandey',
  roleLine: 'Digital Builder · Community Intern · India',
  headline: 'Crafting clear digital experiences with purpose and empathy.',
  introLead:
    'I am a student innovator and community fellow passionate about turning ideas into accessible web experiences, practical outreach campaigns, and well-structured visual communication.',
  portraitUrl: DEFAULT_PORTRAIT_URL,
  workspaceImageUrl: DEFAULT_WORKSPACE_URL,
  summaryFacts: [
    { label: 'Core Focus', value: 'Web Design & Digital Strategy' },
    { label: 'Fellowship', value: 'InAmigos Foundation Intern' },
    { label: 'Experience', value: '2+ Years Campus Leadership' },
    { label: 'Availability', value: 'Open to Collaborations' },
  ],
  aboutParagraphs: [
    'Hello! I am Archit Pandey, a student and digital creator focused on making technology approachable, useful, and human-centered. My journey started by designing simple websites and presentations for student initiatives, and has grown into building community-focused digital experiences.',
    'Currently, I am expanding my hands-on skills through community outreach and AI-assisted web publishing—exploring how modern no-code and AI tools empower anyone to communicate ideas clearly online. Whether coordinating a local volunteer drive or refining the presentation of a personal portfolio, I care deeply about clarity, reliability, and measurable impact.',
  ],
  education: 'B.Tech in Computer Science & Design (2023–2027)',
  languages: 'English, Hindi',
  currentFocus: 'AI-Assisted Web Publishing & Social Impact',
  values: [
    {
      title: 'Clarity Over Complexity',
      description:
        'Good communication removes friction. I organize ideas so readers immediately understand what matters most.',
    },
    {
      title: 'Consistent Follow-Through',
      description:
        'From early drafts to published work, I document every deliverable cleanly and meet commitments ahead of schedule.',
    },
    {
      title: 'Community-First Mindset',
      description:
        'Technology works best when it connects people, amplifies grassroots voices, and creates practical everyday value.',
    },
  ],
  skills: [
    {
      id: 'skill-web-builders',
      name: 'AI & No-Code Web Publishing',
      category: 'Technical',
      proficiency: 'Advanced',
      percentage: 90,
      context:
        'Structuring, customizing, and publishing responsive personal and campaign websites using modern AI builders.',
    },
    {
      id: 'skill-ui-layout',
      name: 'Clean UI & Visual Layout',
      category: 'Technical',
      proficiency: 'Proficient',
      percentage: 86,
      context:
        'Designing readable typographic hierarchies, balanced page grids, and accessible mobile-first layouts.',
    },
    {
      id: 'skill-storytelling',
      name: 'Digital Storytelling & Copywriting',
      category: 'Communication',
      proficiency: 'Advanced',
      percentage: 88,
      context:
        'Writing concise LinkedIn updates, community spotlights, and personal brand narratives that resonate.',
    },
    {
      id: 'skill-presentations',
      name: 'Public Speaking & Workshops',
      category: 'Communication',
      proficiency: 'Proficient',
      percentage: 82,
      context:
        'Facilitating peer learning sessions on digital literacy, Google Drive organization, and practical AI workflows.',
    },
    {
      id: 'skill-coordination',
      name: 'Community Outreach Coordination',
      category: 'Leadership',
      proficiency: 'Advanced',
      percentage: 87,
      context:
        'Planning volunteer schedules, tracking outreach milestones, and supporting InAmigos Foundation drives.',
    },
    {
      id: 'skill-project-planning',
      name: 'Structured Project Delivery',
      category: 'Leadership',
      proficiency: 'Proficient',
      percentage: 85,
      context:
        'Breaking multi-step briefs into clear checklists, review checkpoints, and timely cloud submissions.',
    },
  ],
  strengths: [
    {
      id: 'str-adaptable',
      title: 'Fast Self-Directed Learner',
      description:
        'Quickly adopts new digital platforms, AI tools, and creative workflows without waiting for step-by-step handholding.',
      evidence: 'Built and published 4 live student & community web pages in one semester.',
    },
    {
      id: 'str-detail',
      title: 'Editorial Eye for Detail',
      description:
        'Notices visual alignment, clean spacing, spelling consistency, and readable formatting before anything goes live.',
      evidence: 'Reviewed and polished outreach collateral for 12+ campus events.',
    },
    {
      id: 'str-empathy',
      title: 'Collaborative Team Listener',
      description:
        'Bridges perspectives across technical and non-technical teammates so everyone stays aligned on shared goals.',
      evidence: 'Coordinated a 15-member student volunteer team for weekend awareness drives.',
    },
    {
      id: 'str-ownership',
      title: 'Calm Execution Under Deadlines',
      description:
        'Stays methodical when timelines are tight—prioritizing essential deliverables first and verifying links before submission.',
      evidence: '100% on-time delivery record across internship and academic project sprints.',
    },
  ],
  projects: [
    {
      id: 'proj-community',
      title: 'Community Outreach Digital Drive',
      category: 'Social Impact',
      year: '2026',
      role: 'Community Intern · InAmigos Foundation',
      summary:
        'Coordinated visual updates, volunteer documentation, and social storytelling for local awareness initiatives.',
      details:
        'Worked alongside fellow volunteers to make community initiatives easier to discover and share online. Created a unified Google Drive archive for campaign assets, drafted clear LinkedIn updates, and structured outreach recaps for wider public engagement.',
      outcomes: [
        'Organized a shared Drive asset hub used by 15+ active volunteers',
        'Published structured campaign recaps reaching 2,400+ organic LinkedIn views',
        'Reduced onboarding time for new weekend volunteers with a 1-page digital guide',
      ],
      imageUrl: '/src/assets/images/project_community_impact_1796477605953.jpg',
      imageAlt: 'Community volunteers collaborating around a wooden table with notebooks and outreach plans',
    },
    {
      id: 'proj-web-profile',
      title: 'AI-Assisted Personal Profile Architecture',
      category: 'Web Publishing',
      year: '2026',
      role: 'Creator & Designer',
      summary:
        'Designed and published a clean, mobile-ready personal profile site showcasing skills, strengths, and direct contact channels.',
      details:
        'Explored how AI website builders accelerate turning personal background notes into a cohesive, presentable web presence. Focused on calm editorial typography, clear section hierarchy, and frictionless contact and LinkedIn sharing.',
      outcomes: [
        'Complete responsive layout across desktop and mobile screens',
        'Clear four-section structure covering identity, story, skills, and contact',
        'One-click live link sharing and archival summary for Drive documentation',
      ],
      imageUrl: '/src/assets/images/project_digital_design_1796477606938.jpg',
      imageAlt: 'Printed minimalist web layout wireframes beside a tablet on a pale stone surface',
    },
    {
      id: 'proj-literacy',
      title: 'Peer Digital Skills Workshop Series',
      category: 'Education',
      year: '2025',
      role: 'Workshop Facilitator',
      summary:
        'Hosted hands-on campus sessions helping first-year students build resumes, portfolios, and organized cloud folders.',
      details:
        'Designed an approachable 90-minute curriculum showing non-coding students how to organize their work in Google Drive, write a confident About Me bio, and share professional milestones on LinkedIn with clarity.',
      outcomes: [
        'Mentored 60+ undergraduate peers across three interactive weekend sessions',
        '94% of attendees published their first online profile within 48 hours',
        'Compiled an open template checklist still shared with incoming cohorts',
      ],
    },
  ],
  contact: {
    email: 'pandeyarchit788@gmail.com',
    phone: '+91 7880611422',
    location: 'India',
    linkedinUrl: 'https://www.linkedin.com/in/archit-pandey-70550236b',
    githubUrl: 'https://github.com/archit12-wq',
    websiteUrl: '',
  },
};
