/**
 * Single source of truth for portfolio content.
 * Recruiter-friendly copy; no verbatim resume text.
 */

export interface ExperienceItem {
  role: string
  company: string
  location: string
  start: string
  end: string
  bullets: string[]
}

export interface EducationItem {
  degree: string
  school: string
  location: string
  start: string
  end: string
  gpa?: string
}

export interface ProjectLinks {
  github?: string
  devpost?: string
  live?: string
}

export interface ProjectItem {
  title: string
  /** Optional display date, e.g. "2024" or "Hackathon 2024" */
  date?: string
  oneLiner: string
  highlights: string[]
  tech: string[]
  /** Prefer links; githubUrl/liveUrl kept for backward compat */
  links?: ProjectLinks
  githubUrl?: string
  githubRepo?: string
  liveUrl?: string
  tags: string[]
  /** Mini system snapshot: 3 steps shown as chips, e.g. ["Client", "API Gateway", "Lambda/DynamoDB"] */
  snapshotSteps?: [string, string, string]
  /** Lucide icon key for card badge: map, activity, timer, barChart, messageSquare */
  iconKey?: string
}

export interface SkillGroup {
  label: string
  items: string[]
}

/** One-line expertise for HeroAbout core grid */
export interface CoreExpertiseItem {
  label: string
  line: string
}

/** Hobby for HeroAbout, icon key maps to lucide (Dumbbell, Activity, Code, Zap, MapPin etc.) */
export interface HobbyItem {
  label: string
  iconKey: string
}

export interface Profile {
  name: string
  headline: string
  location: string
  email: string
  phone?: string
  linkedinUrl: string
  githubUrl: string
  /** Merged top section: status badge text */
  statusBadge: string
  /** Merged top: headline + subheadline */
  heroHeadline: string
  heroSubheadline: string
  /** Two short paragraphs (technical + personal) */
  aboutParagraph1: string
  aboutParagraph2: string
  /** 3–4 key stats for hero bar (e.g. GPA, 50+ sources, Hackathon winner) */
  keyStats: string[]
  /** Backend | Cloud | AI one-liners */
  coreExpertise: CoreExpertiseItem[]
  /** Personal interests with icon keys */
  hobbies: HobbyItem[]
  skills: SkillGroup[]
  experience: ExperienceItem[]
  education: EducationItem[]
  projects: ProjectItem[]
  resumePath: string
  profileImagePath: string
}

export const profile: Profile = {
  name: 'Navyatej Tummala',
  headline: 'Backend & Full-Stack Engineer',
  location: 'Raleigh, NC',
  email: 'navyatej31@gmail.com',
  phone: '(425) 515-1639',
  linkedinUrl: 'https://www.linkedin.com/in/navyatej-tummala/',
  githubUrl: 'https://github.com/navyatej3112',
  statusBadge: 'Open to Summer 2026 SWE roles',
  heroHeadline: 'I build backend systems and occasionally trick AI into being useful.',
  heroSubheadline:
    'MS Computer Science @ NC State, graduating May 2026. Into serverless APIs, data pipelines, and RAG systems that actually work.',
  aboutParagraph1:
    'I like building things that handle real traffic without falling over. Most of my work lives in the backend — serverless APIs, data pipelines, cloud infra on AWS. Lately I have been deep in RAG systems and LLM tooling, figuring out how to make retrieval fast and answers actually trustworthy.',
  aboutParagraph2:
    'Outside of code, I am usually at the gym, out on a run, watching football, or planning my next trip somewhere. Based in Raleigh, NC and looking for SWE roles starting summer 2026.',
  keyStats: ['MS CS GPA 3.97', 'Hackathon winner', 'LeetCode daily'],
  coreExpertise: [
    { label: 'Backend', line: 'FastAPI, REST, event-driven ingestion' },
    { label: 'Cloud', line: 'AWS Lambda, S3, API Gateway, Amplify' },
    { label: 'AI', line: 'RAG, LangChain, FAISS, hybrid retrieval' },
  ],
  hobbies: [
    { label: 'Gym', iconKey: 'dumbbell' },
    { label: 'Running', iconKey: 'activity' },
    { label: 'Football', iconKey: 'zap' },
    { label: 'Travel', iconKey: 'map' },
    { label: 'Music', iconKey: 'music' },
  ],
  skills: [
    { label: 'Languages', items: ['Python', 'Java', 'TypeScript', 'SQL'] },
    { label: 'Backend', items: ['FastAPI', 'Flask', 'REST APIs', 'OAuth2', 'JWT'] },
    { label: 'Cloud/DevOps', items: ['AWS (S3, Lambda, API Gateway, ECS/Fargate, CloudWatch, VPC)', 'Docker'] },
    { label: 'AI/ML', items: ['LangChain', 'LangGraph', 'RAG (FAISS/Pinecone)', 'LLM APIs (Claude, GPT-4)', 'Prompt Engineering', 'Agentic Workflows'] },
    { label: 'Networking', items: ['TCP/IP', 'HTTP/2', 'WebSockets', 'DNS', 'Load Balancing', 'VPC/Subnets'] },
    { label: 'Databases/Systems', items: ['PostgreSQL', 'Redis', 'SQS', 'Celery', 'ETL Pipelines'] },
    { label: 'Testing/Quality', items: ['pytest', 'mypy', 'OpenTelemetry', 'Observability (Logging/Metrics)'] },
  ],
  experience: [
    {
      role: 'Software Engineer',
      company: 'ARoS Lab, NC State University',
      location: 'Raleigh, NC',
      start: 'May 2025',
      end: 'Aug 2025',
      bullets: [
        'Built dataset management and labeling features for a cloud app; used Claude API for metadata tagging, accelerating dataset readiness by 30% for downstream model training.',
        'Developed REST APIs with AWS Amplify and API Gateway for dataset upload, labeling, and export; secured with OAuth2 and JWT, cutting manual researcher effort by 15%.',
        'Automated archive ingestion via S3 and Lambda triggers with OpenTelemetry tracing, resulting in 20% faster issue triage and fewer manual reprocessing runs.',
      ],
    },
    {
      role: 'Software Engineering Intern',
      company: 'Symbiosis Technologies',
      location: 'Visakhapatnam, India',
      start: 'May 2023',
      end: 'May 2024',
      bullets: [
        'Built a FastAPI ingestion service for 50+ sources with schema validation; used GPT-4 API for schema inference and anomaly flagging, reducing manual collection effort by ~40%.',
        'Developed an OpenCV pipeline with Celery and Redis workers persisting results to PostgreSQL with retries, achieving 40% higher job success rate.',
        'Designed and deployed REST APIs serving React dashboards; containerized services with Docker, automated CI/CD via GitHub Actions, and instrumented with CloudWatch, cutting deployment cycles and improving data freshness by 25%.',
      ],
    },
    {
      role: 'Undergraduate Research Assistant',
      company: 'GITAM University',
      location: 'Visakhapatnam, India',
      start: 'Jan 2022',
      end: 'May 2023',
      bullets: [
        'Built a Python ETL pipeline processing 5k+ posts/day with Pandas and NumPy; exposed typed FastAPI endpoints with Redis caching, cutting preprocessing time by 40%.',
        'Fine-tuned BERT in PyTorch with hyperparameter tuning; benchmarked against baseline models, improving classification precision by ~15%.',
        'Shipped a Flask research dashboard with real-time refresh and OpenTelemetry instrumentation, reducing analysis time from hours to minutes.',
      ],
    },
  ],
  education: [
    {
      degree: 'MS Computer Science',
      school: 'North Carolina State University',
      location: 'Raleigh, NC',
      start: 'Aug 2024',
      end: 'May 2026',
      gpa: '3.97',
    },
    {
      degree: 'BTech CSE',
      school: 'GITAM University',
      location: 'Visakhapatnam, India',
      start: 'Aug 2020',
      end: 'May 2024',
      gpa: '7.93',
    },
  ],
  projects: [
    {
      title: 'Spidey Social',
      date: 'Hackathon 2024',
      oneLiner: 'Hackathon-winning, location-based social app where posts expire and real-time chats start with a single "swing-in."',
      highlights: [
        'Built geo-indexed feeds with limited TTL "webs"; integrated Claude API to auto-generate descriptions and suggest tags from user input.',
        'Shipped real-time bidirectional messaging via API Gateway WebSockets with DynamoDB connection state; configured VPC subnets and security groups to isolate backend services.',
        'Automated post expiry cleanup and push notifications with n8n + Lambda TTL triggers; deployed full serverless infra via AWS CDK with CloudWatch alarms.',
      ],
      tech: ['React', 'TypeScript', 'AWS Lambda', 'DynamoDB', 'API Gateway', 'WebSockets', 'Cognito', 'AWS CDK', 'CloudWatch'],
      links: { github: 'https://github.com/Pack2Prod/spidey-social', devpost: 'https://devpost.com/software/spidey-social' },
      tags: ['Full Stack', 'Systems'],
      snapshotSteps: ['Client', 'API Gateway', 'Lambda/DynamoDB'],
      iconKey: 'map',
    },
    {
      title: 'PaceTrail',
      oneLiner: 'Strava-like activity tracker with GPX/TCX uploads, social feed, and leaderboards.',
      highlights: [
        'Upload and process activities to compute route stats.',
        'Leaderboards and segments with PR/KOM-style tracking.',
        'FastAPI backend and Next.js frontend; Dockerized local stack.',
      ],
      tech: ['FastAPI', 'Next.js', 'TypeScript', 'Postgres', 'Docker'],
      links: { github: 'https://github.com/navyatej3112/Strava-clone' },
      tags: ['Full Stack', 'Data'],
      snapshotSteps: ['Upload', 'Parse', 'Leaderboards'],
      iconKey: 'activity',
    },
    {
      title: 'Study Copilot',
      oneLiner: 'Focus-session dashboard with Pomodoro timer, tasks, notes, and quick commands.',
      highlights: [
        'Timer presets and session history; state persists across refresh.',
        'Task CRUD with status/priority and Ctrl+K command bar.',
        'Next.js, Prisma, Neon Postgres; optional voice input via Web Speech API.',
      ],
      tech: ['Next.js', 'TypeScript', 'Tailwind', 'Prisma', 'PostgreSQL', 'Neon', 'Zustand', 'Zod'],
      links: { github: 'https://github.com/navyatej3112/Study-copilot' },
      tags: ['Full Stack'],
      snapshotSteps: ['Timer', 'Tasks', 'Notes'],
      iconKey: 'timer',
    },
    {
      title: 'MatchMind',
      oneLiner: 'Sports analytics and match prediction app with ML-backed probability outputs.',
      highlights: [
        'FastAPI and PostgreSQL API with SQLAlchemy and Alembic.',
        'Logistic regression predictions with probability visualizations.',
        'Docker Compose monorepo with React and TypeScript frontend.',
      ],
      tech: ['FastAPI', 'PostgreSQL', 'React', 'TypeScript', 'scikit-learn', 'Docker Compose'],
      links: { github: 'https://github.com/navyatej3112/matchmind' },
      tags: ['AI/ML', 'Data'],
      snapshotSteps: ['Data', 'Model', 'Probabilities'],
      iconKey: 'barChart',
    },
    {
      title: 'OnCall Copilot',
      oneLiner: 'Slack-based AI assistant that answers on-call questions using runbooks and service docs with cited answers.',
      highlights: [
        'RAG pipeline with hybrid retrieval and reranking; Redis caching for low latency.',
        '~780 ms median latency; 89% top-3 source recall.',
        'Containerized FastAPI service with Docker; suggests mitigation steps and dashboard links.',
      ],
      tech: ['Python', 'FAISS', 'Pinecone', 'LangChain', 'Slack Bolt', 'FastAPI', 'Docker', 'Redis'],
      links: { github: 'https://github.com/navyatej3112/OnCall-Copilot' },
      githubRepo: 'navyatej3112/OnCall-Copilot',
      tags: ['AI/ML', 'Systems'],
      snapshotSteps: ['Slack', 'RAG', 'Answers'],
      iconKey: 'messageSquare',
    },
  ],
  resumePath: '/Navyatej_Tummala_Resume.pdf',
  profileImagePath: '/profile.jpeg',
}
