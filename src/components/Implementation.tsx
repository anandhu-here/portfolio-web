import { Container } from '@/components/Container'

const phases = [
  {
    phase: 'Phase 1',
    title: 'System Setup',
    duration: 'Weeks 1-2',
    description: 'Technical configuration, organization setup, and data migration',
    tasks: [
      'Production environment deployment',
      'Organization and regional structure setup',
      'User account creation and role assignment',
      'Data migration from existing systems',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'Configuration & Training',
    duration: 'Weeks 3-4',
    description: 'System configuration and comprehensive staff training program',
    tasks: [
      'Care plan and shift template setup',
      'Payroll configuration and country-specific settings',
      'Role-specific training delivery',
      'Interactive training and competency validation',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Pilot Testing',
    duration: 'Week 5',
    description: 'Controlled pilot program with dedicated support',
    tasks: [
      'Pilot with 20-30 residents and core staff',
      'Real-world usage validation',
      'Performance testing and optimization',
      'User feedback collection and analysis',
    ],
  },
  {
    phase: 'Phase 4',
    title: 'Go-Live Preparation',
    duration: 'Week 6',
    description: 'Final preparations and readiness validation',
    tasks: [
      'System performance optimization',
      'Final training and simulation exercises',
      'Support structure deployment',
      'Go-live checklist completion',
    ],
  },
  {
    phase: 'Phase 5',
    title: 'Go-Live & Stabilization',
    duration: 'Weeks 7-8',
    description: 'Launch execution with intensive support and stabilization',
    tasks: [
      'Launch day execution and monitoring',
      'Intensive first-week support',
      'Performance optimization',
      'Transition to standard operations',
    ],
  },
]

export function Implementation() {
  return (
    <section
      id="implementation"
      aria-label="Implementation roadmap"
      className="bg-slate-50 py-20 sm:py-32"
    >
      <Container>
        <div className="mx-auto max-w-2xl md:text-center">
          <h2 className="font-display text-3xl tracking-tight text-slate-900 sm:text-4xl">
            6-Week Implementation Roadmap
          </h2>
          <p className="mt-4 text-lg tracking-tight text-slate-700">
            Proven deployment methodology with dedicated support ensures successful go-live
            and immediate productivity gains. From setup to stabilization in just 6 weeks.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-5xl">
          <div className="grid gap-8 lg:grid-cols-2">
            {phases.map((phase, index) => (
              <div
                key={phase.phase}
                className="relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm ring-1 ring-slate-200"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-sky-100">
                      <span className="text-lg font-semibold text-sky-600">
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-sky-600">
                        {phase.phase}
                      </p>
                      <h3 className="mt-1 text-xl font-semibold text-slate-900">
                        {phase.title}
                      </h3>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-slate-500">
                      {phase.duration}
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-600">{phase.description}</p>

                <ul className="mt-6 space-y-2">
                  {phase.tasks.map((task, taskIndex) => (
                    <li key={taskIndex} className="flex items-start gap-3">
                      <div className="mt-1 h-1.5 w-1.5 rounded-full bg-sky-500" />
                      <span className="text-sm text-slate-600">{task}</span>
                    </li>
                  ))}
                </ul>

                {/* Progress indicator */}
                <div className="absolute bottom-0 left-0 h-1 w-full bg-slate-100">
                  <div
                    className="h-full bg-gradient-to-r from-sky-500 to-indigo-500"
                    style={{ width: `${((index + 1) / phases.length) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Success metrics */}
          <div className="mt-16 rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 p-8 text-white">
            <div className="mx-auto max-w-2xl text-center">
              <h3 className="text-2xl font-semibold">Implementation Success Guarantee</h3>
              <p className="mt-4 text-sky-100">
                Our proven methodology delivers measurable results from day one
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
                <div className="text-center">
                  <div className="text-3xl font-bold">40%</div>
                  <div className="mt-1 text-sm text-sky-100">
                    Reduction in missed tasks
                  </div>
                  <div className="text-xs text-sky-200">Week 1-4</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">60%</div>
                  <div className="mt-1 text-sm text-sky-100">
                    Faster payroll processing
                  </div>
                  <div className="text-xs text-sky-200">Month 2-6</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold">35%</div>
                  <div className="mt-1 text-sm text-sky-100">
                    Reduced admin overhead
                  </div>
                  <div className="text-xs text-sky-200">Month 6+</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}