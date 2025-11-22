
import { Container } from '@/components/Container'

const techStack = [
  {
    category: 'Frontend',
    icon: '🎨',
    technologies: [
      'React 19',
      'Vite',
      'TypeScript',
      'Tailwind CSS',
      'Radix UI',
    ],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    technologies: ['NestJS (REST + SSE)', 'Prisma ORM', 'PostgreSQL', 'Redis'],
  },
  {
    category: 'Background Jobs',
    icon: '⚡',
    technologies: [
      'BullMQ queueing',
      'Cloud Run worker',
      'Server-Sent Events',
      'WebSockets-ready',
    ],
  },
  {
    category: 'Infrastructure',
    icon: '🛠️',
    technologies: [
      'Terraform (GCP)',
      'Cloud Run',
      'Cloud SQL',
      'Memorystore',
      'Firebase Hosting',
    ],
  },
]

const capabilities = [
  {
    title: 'Multi-tenant Architecture',
    description:
      'Platform/organization isolation built into the data model with scoped middleware and RBAC.',
    features: [
      'Platform + org roles',
      'Tenant-aware services',
      'Secret-based config',
      'Invite workflows',
    ],
  },
  {
    title: 'Real-time Operations',
    description:
      'Cron-driven task updates and SSE feeds keep residents, staff, and dashboards in sync.',
    features: [
      'Worker-only cron execution',
      'SSE task streams',
      'Redis-backed cache',
      'Queue health endpoints',
    ],
  },
  {
    title: 'Secure-by-default',
    description:
      'JWT auth, role-based permissions, and Secret Manager integration for credentials and SMTP.',
    features: [
      'JWT + refresh tokens',
      'Fine-grained permissions',
      'Secret Manager rotation',
      'Audit-friendly services',
    ],
  },
]

export function TechnicalCredibility() {
  return (
    <section
      id="technical"
      aria-label="Technical architecture and capabilities"
      className="bg-white py-20 sm:py-32"
    >
      <Container>
        <div className="mx-auto max-w-2xl md:text-center">
          <h2 className="font-display text-3xl tracking-tight text-slate-900 sm:text-4xl">
            Production-grade foundation out of the box
          </h2>
          <p className="mt-4 text-lg tracking-tight text-slate-700">
            Wyecare ships as a complete Nx workspace: modern React front end,
            NestJS + Prisma backend, Terraform modules, and CI/CD pipelines so
            partners can deploy quickly.
          </p>
        </div>

        {/* Technology stack */}
        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {techStack.map((stack) => (
              <div
                key={stack.category}
                className="rounded-2xl border border-slate-200 p-6 text-center"
              >
                <div className="text-3xl">{stack.icon}</div>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">
                  {stack.category}
                </h3>
                <ul className="mt-3 space-y-1 text-sm text-slate-600">
                  {stack.technologies.map((tech) => (
                    <li key={tech}>{tech}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Capabilities */}
        <div className="mx-auto mt-20 max-w-5xl">
          <div className="grid gap-8 lg:grid-cols-3">
            {capabilities.map((capability) => (
              <div key={capability.title} className="text-center">
                <h3 className="text-xl font-semibold text-slate-900">
                  {capability.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600">
                  {capability.description}
                </p>
                <ul className="mt-4 space-y-1 text-sm text-slate-500">
                  {capability.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-center justify-center gap-2"
                    >
                      <div className="h-1.5 w-1.5 rounded-full bg-sky-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Architecture Summary */}
        <div className="mx-auto mt-20 max-w-4xl">
          <div className="rounded-2xl bg-gradient-to-r from-slate-50 to-sky-50 p-8">
            <div className="space-y-6 text-sm text-slate-600">
              <h3 className="text-center text-2xl font-semibold text-slate-900">
                Architecture at a glance
              </h3>
              <ul className="space-y-2">
                <li>
                  <strong>API + Worker:</strong> same Docker image; worker keeps
                  cron jobs running with `RUNNER_MODE=worker` guard.
                </li>
                <li>
                  <strong>Database:</strong> Prisma-managed PostgreSQL schema
                  (Cloud SQL by default).
                </li>
                <li>
                  <strong>Queues:</strong> Redis + BullMQ for resident tasks,
                  notifications, and background jobs.
                </li>
                <li>
                  <strong>Deployment:</strong> Terraform provisions Cloud Run,
                  Cloud SQL, Memorystore, Artifact Registry, Firebase.
                </li>
                <li>
                  <strong>Docs & Seeds:</strong> Licensed documentation + seed
                  scripts for platform admins, permissions, demo data.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* API & Integration */}
        <div className="mx-auto mt-16 max-w-3xl text-center">
          <h3 className="text-xl font-semibold text-slate-900">
            REST API and integration-ready
          </h3>
          <p className="mt-4 text-sm text-slate-600">
            Swagger/OpenAPI exposure, SSE streaming, and queue health endpoints
            make it easy to integrate with HRIS, payroll, or reporting systems.
            Extend the shared DTO library (`libs/shared`) to keep front end and
            back end in sync.
          </p>
        </div>
      </Container>
    </section>
  )
}
