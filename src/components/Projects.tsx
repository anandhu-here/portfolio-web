import { useState } from "react";
import { Card } from "@/components/Card";
import { ImageGallery } from "@/components/ImageGallery";
import clsx from "clsx";

const projects = [
  {
    name: "Wyecare Solutions",
    description:
      "Enterprise-grade care home operations platform managing residents, workforce scheduling, payroll, and family engagement. Built with multi-tenant architecture and real-time task orchestration. Achieved 87% reduction in database operations through PostgreSQL triggers and Redis-backed queuing with BullMQ.",
    highlights: [
      "87% reduction in database calls",
      "Real-time task updates via SSE",
      "Multi-tenant RBAC system",
      "Automated payroll processing",
    ],
    logo: "/logos/wyecare.png",
    link: {
      href: "https://wyecare-solutions.web.app",
      label: "wyecaresolutions.com",
    },
    tech: [
      "NestJS",
      "React 19",
      "PostgreSQL",
      "Redis/BullMQ",
      "GCP Cloud Run",
      "Terraform",
      "Nx Monorepo",
    ],
    duration: "May 2025 - Present",
    team: "Solo project",
    type: "personal",
    screenshots: [
      "/images/screenshots/wyecare/dashboard.png",
      "/images/screenshots/wyecare/residents.png",
      "/images/screenshots/wyecare/task-monitor.png",
      "/images/screenshots/wyecare/task-templates.png",
      "/images/screenshots/wyecare/payroll.png",
      "/images/screenshots/wyecare/availability.png",
      "/images/screenshots/wyecare/role.png",
      "/images/screenshots/wyecare/users.png",
      "/images/screenshots/wyecare/care-plans.png",
      "/images/screenshots/wyecare/task-analytic.png",
      "/images/screenshots/wyecare/personal-care-plans.png",
      "/images/screenshots/wyecare/shift-schedule.png",
    ],
  },
  {
    name: "RestoHand",
    description:
      "Real-time restaurant management platform streamlining table reservations, order tracking, and kitchen operations. Features WebSocket-powered live order updates, inventory management, staff scheduling, and comprehensive analytics for high-volume restaurant environments.",
    highlights: [
      "Real-time order synchronization",
      "Kitchen display system",
      "Table management & reservations",
      "Inventory tracking",
    ],
    logo: "/logos/restohand.png",
    link: { href: "https://restohand.com", label: "restohand.com" },
    tech: [
      "NestJS",
      "React",
      "MongoDB",
      "TypeScript",
      "WebSockets",
      "Tailwind CSS",
    ],
    duration: "Ongoing",
    team: "Solo project",
    type: "personal",
    screenshots: [
      "/images/screenshots/restohand/dashboard.png",
      "/images/screenshots/restohand/kitchen-dashboard.png",
      "/images/screenshots/restohand/dashboard-menus.png",
      "/images/screenshots/restohand/waiter-tables.png",
      "/images/screenshots/restohand/dashboard-orders.png",
      "/images/screenshots/restohand/dashboard-tables.png",
      "/images/screenshots/restohand/waiter-service.png",
    ],
  },
];

const professionalExperience = [
  {
    name: "Circadacare Care Platform",
    description:
      "Led end-to-end development of comprehensive care management platform serving 50+ UK care homes. Built with progressive web app capabilities and native mobile support using Capacitor. Architected complex healthcare workflows with hierarchical RBAC, containerized services orchestrated on GCP GKE, integrated GCP BigQuery for analytics dashboards, and connected IoT devices for real-time healthcare monitoring.",
    highlights: [
      "Served 50+ UK care homes",
      "99.9% uptime for critical care operations",
      "Complex RBAC with hierarchical permissions",
      "IoT device integration for monitoring",
    ],
    logo: "/logos/circadacare.png",
    company: "Circadacare",
    location: "United Kingdom",
    tech: [
      "Node.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "GCP",
      "Terraform",
      "Capacitor",
      "PWA",
    ],
    duration: "Oct 2023 - June 2025 (1 year 8 months)",
    team: "2 developers",
    type: "professional",
  },
  {
    name: "Heleos IoT Smart Lighting System",
    description:
      "Architected IoT platform for smart bulb management in healthcare facilities with ML-powered resident monitoring. Processed audio sensor data from 500+ devices through GCP Dataflow pipelines. Built real-time ML pipeline achieving 95% accuracy in distress detection. Reduced infrastructure costs by 40% through optimized data processing workflows.",
    highlights: [
      "Processing 10,000+ IoT events/minute",
      "95% accuracy in distress detection",
      "40% reduction in infrastructure costs",
      "Real-time ML pipeline with GCP Dataflow",
    ],
    logo: "/logos/circadacare.png",
    company: "Circadacare",
    location: "United Kingdom",
    tech: [
      "React Native",
      "Node.js",
      "GCP Pub/Sub",
      "BigQuery",
      "Dataflow",
      "ML Pipeline",
      "IoT Protocols",
      "Redis",
    ],
    duration: "Oct 2023 - June 2025 (1 year 8 months)",
    team: "2 developers",
    type: "professional",
  },
  {
    name: "Nutrition Insights B2B Platform",
    description:
      "Developed comprehensive B2B analytics platform for nutrition product distributors and retailers across UK. Achieved 99% code reusability across web, Android, and iOS using Ionic React with TypeScript. Implemented machine learning classification model with 85% accuracy for intelligent product recommendations. Integrated Zoom SDK for virtual client consultations.",
    highlights: [
      "99% code reusability (web, iOS, Android)",
      "85% accuracy ML product recommendations",
      "Integrated Zoom for consultations",
      "Python-based market analysis system",
    ],
    logo: "/logos/nutrition-integrated.jpeg",
    company: "Nutrition Integrated",
    location: "United Kingdom",
    tech: [
      "Node.js",
      "Ionic React",
      "PostgreSQL",
      "AWS (EC2, S3, Lambda)",
      "Python",
      "Machine Learning",
      "Zoom SDK",
    ],
    duration: "Aug 2022- Oct 2023 (1 years)",
    team: "3 developers",
    type: "professional",
  },
];

function LinkIcon(props: React.ComponentPropsWithoutRef<"svg">) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
      <path
        d="M15.712 11.823a.75.75 0 1 0 1.06 1.06l1.06-1.06a.75.75 0 0 0-1.06-1.06l-1.06 1.06Zm-4.95 1.768a.75.75 0 0 0 1.06-1.06l-1.06-1.061a.75.75 0 0 0-1.06 1.06l1.06 1.06Zm-2.475-1.414a.75.75 0 1 0-1.06-1.06l-1.061 1.06a.75.75 0 0 0 1.06 1.06l1.061-1.06Zm4.95-1.768a.75.75 0 1 0-1.06 1.06l1.06 1.061a.75.75 0 1 0 1.06-1.06l-1.06-1.061Z"
        fill="currentColor"
      />
      <path
        d="m12 15.121-1.06-1.06A3.75 3.75 0 1 1 16.182 8.818l1.061-1.06A5.25 5.25 0 0 0 9.818 15.182L12 15.121Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Projects() {
  const [activeTab, setActiveTab] = useState<"professional" | "personal">(
    "professional"
  );

  const tabs = [
    {
      id: "professional" as const,
      label: "Professional Work",
      count: professionalExperience.length,
    },
    {
      id: "personal" as const,
      label: "Personal Projects",
      count: projects.length,
    },
  ];

  const renderPersonalProject = (project: (typeof projects)[0]) => (
    <Card
      as="article"
      key={project.name}
      className="grid grid-cols-1 gap-8 lg:grid-cols-2"
    >
      <div>
        <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
          <img
            src={project.logo}
            alt=""
            className="h-8 w-8 rounded-full object-cover"
            onError={(e) => {
              const target = e.target as HTMLImageElement;
              target.style.display = "none";
            }}
          />
        </div>
        <h2 className="mt-6 text-xl font-semibold">{project.name}</h2>

        <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm ">
          <span>{project.duration}</span>
          <span>{project.team}</span>
        </div>

        <p className="mt-4 text-sm ">{project.description}</p>

        {/* Key Highlights */}
        <div className="mt-6">
          <h4 className="text-sm font-medium mb-3">Key Features</h4>
          <ul className="space-y-2">
            {project.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2 text-sm ">
                <svg
                  className="h-5 w-5 flex-shrink-0 text-teal-500 dark:text-teal-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 mt-6">
          <h4 className="text-sm font-medium mb-3">Tech Stack</h4>
          <div className="flex flex-wrap gap-2">
            {project.tech.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center rounded-md bg-zinc-50 px-2 py-1 text-xs font-medium ring-1 ring-inset ring-zinc-500/10 dark:bg-zinc-400/10 dark:ring-zinc-400/20"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="relative z-10 mt-6">
          <a
            href={project.link.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center text-sm font-medium text-teal-500 hover:text-teal-600 dark:text-teal-400 dark:hover:text-teal-300 transition-colors"
          >
            <LinkIcon className="h-4 w-4 flex-none mr-2" />
            Visit {project.link.label}
          </a>
        </div>
      </div>

      <div className="lg:pl-8">
        <h4 className="text-sm font-medium mb-4">Screenshots</h4>
        <ImageGallery images={project.screenshots} projectName={project.name} />
      </div>
    </Card>
  );

  const renderProfessionalProject = (
    experience: (typeof professionalExperience)[0]
  ) => (
    <Card as="article" key={experience.name}>
      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-white shadow-md shadow-zinc-800/5 ring-1 ring-zinc-900/5 dark:border dark:border-zinc-700/50 dark:bg-zinc-800 dark:ring-0">
        <img
          src={experience.logo}
          alt=""
          className="h-8 w-8 rounded-full object-cover"
          onError={(e) => {
            const target = e.target as HTMLImageElement;
            target.style.display = "none";
          }}
        />
      </div>
      <h2 className="mt-6 text-xl font-semibold">{experience.name}</h2>

      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm ">
        <span className="font-medium">{experience.company}</span>
        <span>{experience.location}</span>
        <span>{experience.duration}</span>
        <span>{experience.team}</span>
      </div>

      <p className="mt-4 text-sm ">{experience.description}</p>

      {/* Key Highlights */}
      <div className="mt-6">
        <h4 className="text-sm font-medium mb-3">Key Achievements</h4>
        <ul className="space-y-2">
          {experience.highlights.map((highlight) => (
            <li key={highlight} className="flex items-start gap-2 text-sm ">
              <svg
                className="h-5 w-5 flex-shrink-0 text-teal-500 dark:text-teal-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {highlight}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative z-10 mt-6">
        <h4 className="text-sm font-medium mb-3">Tech Stack</h4>
        <div className="flex flex-wrap gap-2">
          {experience.tech.map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-md bg-zinc-50 px-2 py-1 text-xs font-medium ring-1 ring-inset ring-zinc-500/10 dark:bg-zinc-400/10 dark:ring-zinc-400/20"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </Card>
  );

  return (
    <div className="flex flex-col gap-20">
      <div>
        <div className="max-w-2xl">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Building solutions that solve real problems.
          </h1>
          <p className="mt-6 text-base ">
            From healthcare platforms serving 50+ UK care homes to real-time IoT
            systems processing 10,000+ events per minute—I focus on creating
            scalable, performant applications that deliver measurable business
            value. Here are some projects I'm proud to have built.
          </p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="w-full">
        <div className="border-b border-zinc-200 dark:border-zinc-700">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={clsx(
                  "whitespace-nowrap border-b-2 py-2 px-1 text-sm font-medium transition-colors",
                  activeTab === tab.id
                    ? "border-teal-500 text-teal-600 dark:border-teal-400 dark:text-teal-400"
                    : "border-transparent    dark:hover:border-zinc-600 dark:hover:text-zinc-300"
                )}
              >
                {tab.label}
                <span className="ml-2 rounded-full bg-zinc-100 px-2 py-0.5 text-xs dark:bg-zinc-800">
                  {tab.count}
                </span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="md:border-l md:border-zinc-100 md:pl-6 md:dark:border-zinc-700/40">
        {activeTab === "professional" && (
          <div className="flex max-w-4xl flex-col space-y-16">
            {professionalExperience.map(renderProfessionalProject)}
          </div>
        )}

        {activeTab === "personal" && (
          <div className="flex max-w-5xl flex-col space-y-20">
            {projects.map(renderPersonalProject)}
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-dashed border-zinc-300  p-12 text-center ">
        <h3 className="text-lg font-semibold">More projects in development</h3>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Always exploring new ideas and solving interesting problems. Check
          back to see what's next.
        </p>
      </div>
    </div>
  );
}
