import { Container } from "@/components/Container";

// Skill mapping with Devicons
const skillMapping: Record<string, { icon: string; color?: string }> = {
  // Backend
  "Node.js": { icon: "devicon-nodejs-plain", color: "#68bc71" },
  "Express.js": { icon: "devicon-express-original", color: "#68bc71" },
  NestJS: { icon: "devicon-nestjs-original", color: "#e0234e" },
  Python: { icon: "devicon-python-plain", color: "#3776ab" },

  // Frontend
  React: { icon: "devicon-react-original", color: "#61dafb" },
  "React Native": { icon: "devicon-react-original", color: "#61dafb" },
  TypeScript: { icon: "devicon-typescript-plain", color: "#3178c6" },
  JavaScript: { icon: "devicon-javascript-plain", color: "#f7df1e" },
  "HTML5/CSS3": { icon: "devicon-html5-plain", color: "#e34f26" },

  // Databases
  PostgreSQL: { icon: "devicon-postgresql-plain", color: "#336791" },
  MongoDB: { icon: "devicon-mongodb-plain", color: "#47a248" },
  Redis: { icon: "devicon-redis-plain", color: "#dc382d" },

  // Cloud & DevOps
  "Google Cloud Platform": {
    icon: "devicon-googlecloud-plain",
    color: "#4285f4",
  },
  AWS: { icon: "devicon-amazonwebservices-plain-wordmark", color: "#ff9900" },
  Docker: { icon: "devicon-docker-plain", color: "#0db7ed" },
  Terraform: { icon: "devicon-terraform-plain", color: "#623ce4" },
  Git: { icon: "devicon-git-plain", color: "#f05032" },
  "GitHub Actions": { icon: "devicon-github-original", color: "#181717" },
  Jenkins: { icon: "devicon-jenkins-plain", color: "#d24939" },

  // Mobile & Other
  "Ionic React": { icon: "devicon-ionic-original", color: "#3880ff" },
  Capacitor: { icon: "devicon-capacitor-plain", color: "#119eff" },
};

const skillCategories = [
  {
    title: "Backend Development",
    icon: "devicon-nodejs-plain",
    color: "#68bc71",
    description: "Building scalable APIs and microservices",
    skills: [
      { name: "Node.js", icon: skillMapping["Node.js"], level: "Expert" },
      { name: "Express.js", icon: skillMapping["Express.js"], level: "Expert" },
      { name: "NestJS", icon: skillMapping["NestJS"], level: "Advanced" },
      { name: "Python", icon: skillMapping["Python"], level: "Intermediate" },
      {
        name: "RESTful APIs",
        icon: { icon: "devicon-fastapi-plain", color: "#009688" },
        level: "Expert",
      },
      {
        name: "Microservices",
        icon: { icon: "devicon-kubernetes-plain", color: "#326ce5" },
        level: "Advanced",
      },
      {
        name: "WebSockets",
        icon: { icon: "devicon-socketio-original", color: "#326ce5" },
        level: "Advanced",
      },
    ],
  },
  {
    title: "Frontend Development",
    icon: "devicon-react-original",
    color: "#61dafb",
    description: "Crafting responsive, user-centric interfaces",
    skills: [
      { name: "React", icon: skillMapping["React"], level: "Expert" },
      {
        name: "React Native",
        icon: skillMapping["React Native"],
        level: "Advanced",
      },
      { name: "TypeScript", icon: skillMapping["TypeScript"], level: "Expert" },
      { name: "JavaScript", icon: skillMapping["JavaScript"], level: "Expert" },
      {
        name: "Ionic React",
        icon: skillMapping["Ionic React"],
        level: "Advanced",
      },
      {
        name: "PWA",
        icon: { icon: "devicon-chrome-plain", color: "#4285f4" },
        level: "Advanced",
      },
      {
        name: "Tailwind CSS",
        icon: { icon: "devicon-tailwindcss-plain", color: "#06b6d4" },
        level: "Advanced",
      },
    ],
  },
  {
    title: "Databases & Caching",
    icon: "devicon-postgresql-plain",
    color: "#336791",
    description: "Designing efficient data architectures",
    skills: [
      { name: "PostgreSQL", icon: skillMapping["PostgreSQL"], level: "Expert" },
      { name: "MongoDB", icon: skillMapping["MongoDB"], level: "Advanced" },
      { name: "Redis", icon: skillMapping["Redis"], level: "Advanced" },
      {
        name: "SQL Server",
        icon: { icon: "devicon-microsoftsqlserver-plain", color: "#cc2927" },
        level: "Intermediate",
      },
      {
        name: "Prisma ORM",
        icon: { icon: "devicon-prisma-original", color: "#2d3748" },
        level: "Advanced",
      },
      {
        name: "Query Optimization",
        icon: { icon: "devicon-postgresql-plain", color: "#336791" },
        level: "Advanced",
      },
    ],
  },
  {
    title: "Cloud Platforms",
    icon: "devicon-googlecloud-plain",
    color: "#4285f4",
    description: "Infrastructure as Code and cloud-native solutions",
    skills: [
      {
        name: "Google Cloud Platform",
        icon: skillMapping["Google Cloud Platform"],
        level: "Advanced",
      },
      { name: "AWS", icon: skillMapping["AWS"], level: "Intermediate" },
      {
        name: "Cloud Run",
        icon: { icon: "devicon-googlecloud-plain", color: "#4285f4" },
        level: "Advanced",
      },
      {
        name: "GKE (Kubernetes)",
        icon: { icon: "devicon-kubernetes-plain", color: "#326ce5" },
        level: "Advanced",
      },
      {
        name: "BigQuery",
        icon: { icon: "devicon-googlecloud-plain", color: "#4285f4" },
        level: "Advanced",
      },
      {
        name: "Pub/Sub",
        icon: { icon: "devicon-googlecloud-plain", color: "#4285f4" },
        level: "Advanced",
      },
      {
        name: "EC2 / Lambda",
        icon: {
          icon: "devicon-amazonwebservices-plain-wordmark",
          color: "#ff9900",
        },
        level: "Intermediate",
      },
    ],
  },
  {
    title: "DevOps & CI/CD",
    icon: "devicon-docker-plain",
    color: "#0db7ed",
    description: "Automating deployment and infrastructure",
    skills: [
      { name: "Docker", icon: skillMapping["Docker"], level: "Advanced" },
      { name: "Terraform", icon: skillMapping["Terraform"], level: "Advanced" },
      {
        name: "GitHub Actions",
        icon: skillMapping["GitHub Actions"],
        level: "Advanced",
      },
      {
        name: "CI/CD Pipelines",
        icon: { icon: "devicon-jenkins-plain", color: "#d24939" },
        level: "Advanced",
      },
      { name: "Git", icon: skillMapping["Git"], level: "Expert" },
      {
        name: "Nx Monorepo",
        icon: { icon: "devicon-nx-plain", color: "#143055" },
        level: "Advanced",
      },
    ],
  },
  {
    title: "Mobile & IoT",
    icon: "devicon-react-original",
    color: "#61dafb",
    description: "Cross-platform apps and IoT integrations",
    skills: [
      {
        name: "React Native",
        icon: skillMapping["React Native"],
        level: "Advanced",
      },
      { name: "Capacitor", icon: skillMapping["Capacitor"], level: "Advanced" },
      {
        name: "IoT Protocols",
        icon: { icon: "devicon-arduino-plain", color: "#00979d" },
        level: "Intermediate",
      },
      {
        name: "Real-time Systems",
        icon: { icon: "devicon-socketio-original", color: "#010101" },
        level: "Advanced",
      },
      {
        name: "ML Integration",
        icon: { icon: "devicon-tensorflow-original", color: "#ff6f00" },
        level: "Intermediate",
      },
    ],
  },
];

export function Skills() {
  return (
    <Container className="mt-24 md:mt-28">
      <div className="mx-auto max-w-2xl lg:max-w-5xl">
        {/* Header Section */}
        <div className="max-w-3xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Technical Expertise
          </h1>
          <p className="mt-6 text-base ">
            My skill set spans the entire technology stack, with deep expertise
            in building scalable cloud-native applications. I focus on modern
            technologies that deliver real business value—from backend
            microservices to cloud infrastructure, and everything in between.
          </p>
        </div>

        {/* Quick Stats */}
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4">
          <div className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-700/40">
            <dt className="text-sm font-medium ">Years Experience</dt>
            <dd className="mt-2 text-3xl font-bold ">3+</dd>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-700/40">
            <dt className="text-sm font-medium ">Projects Delivered</dt>
            <dd className="mt-2 text-3xl font-bold ">15+</dd>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-700/40">
            <dt className="text-sm font-medium ">Cloud Platforms</dt>
            <dd className="mt-2 text-3xl font-bold ">3</dd>
          </div>
          <div className="rounded-2xl border border-zinc-200 p-6 dark:border-zinc-700/40">
            <dt className="text-sm font-medium ">Technologies</dt>
            <dd className="mt-2 text-3xl font-bold ">30+</dd>
          </div>
        </div>

        {/* Skills Grid */}
        <div className="mt-20 space-y-20">
          {skillCategories.map((category) => (
            <div key={category.title} className="group">
              {/* Category Header */}
              <div className="flex items-start gap-4">
                <div className="relative z-10 flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-white shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
                  <i
                    className={category.icon}
                    style={{
                      fontSize: "28px",
                      color: category.color,
                    }}
                  />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl font-bold tracking-tight ">
                    {category.title}
                  </h2>
                  <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
                    {category.description}
                  </p>
                </div>
              </div>

              {/* Skills Grid */}
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group/item relative flex items-center gap-4 rounded-2xl border border-zinc-200  p-4 transition-all hover:border-zinc-300 hover:shadow-md "
                  >
                    {/* Skill Icon */}
                    <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-zinc-50 ring-1 ring-zinc-900/5 transition-all group-hover/item:scale-110 dark:bg-zinc-900 dark:ring-white/10">
                      <i
                        className={skill.icon.icon}
                        style={{
                          fontSize: "24px",
                          color: skill.icon.color || category.color,
                        }}
                      />
                    </div>

                    {/* Skill Info */}
                    <div className="flex-1 min-w-0">
                      <h3 className="text-sm font-semibold ">{skill.name}</h3>
                      <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">
                        {skill.level}
                      </p>
                    </div>

                    {/* Hover indicator */}
                    <div className="absolute inset-0 -z-10 rounded-2xl bg-gradient-to-br from-teal-50 to-blue-50 opacity-0 transition-opacity group-hover/item:opacity-100 dark:from-teal-900/10 dark:to-blue-900/10" />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Experience Highlights */}
        <div className="mt-20 rounded-3xl border border-zinc-200 p-8 ">
          <h2 className="text-2xl font-bold tracking-tight ">
            Real-World Impact
          </h2>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
            These technologies aren't just checkboxes—they're tools I use daily
            to solve complex problems:
          </p>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl  p-6 ">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-teal-100 p-2 dark:bg-teal-900/30">
                  <svg
                    className="h-5 w-5 text-teal-600 dark:text-teal-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold ">Performance</h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    Reduced database operations by 87% using PostgreSQL
                    optimization and Redis caching
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl  p-6 ">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-blue-100 p-2 dark:bg-blue-900/30">
                  <svg
                    className="h-5 w-5 text-blue-600 dark:text-blue-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold ">Cloud Architecture</h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    Managed complete GCP infrastructure with Terraform serving
                    50+ organizations
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl p-6 ">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-purple-100 p-2 dark:bg-purple-900/30">
                  <svg
                    className="h-5 w-5 text-purple-600 dark:text-purple-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold ">Cross-Platform</h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    Achieved 99% code reusability across web, iOS, and Android
                    platforms
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-xl p-6 ">
              <div className="flex items-start gap-3">
                <div className="rounded-lg bg-orange-100 p-2 dark:bg-orange-900/30">
                  <svg
                    className="h-5 w-5 text-orange-600 dark:text-orange-400"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                    />
                  </svg>
                </div>
                <div>
                  <h3 className="font-semibold ">Real-time IoT</h3>
                  <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
                    Built ML pipeline processing 10,000+ IoT sensor events per
                    minute
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  );
}
