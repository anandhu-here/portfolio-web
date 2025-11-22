import { Container } from '@/components/Container'
// Using existing screenshots as placeholders - replace with actual HR screenshots
import screenshotLeaveCalendar from '@/images/screenshots/schedule.png'
import screenshotShiftSwapping from '@/images/screenshots/shift-schedule.png'
import screenshotEmployeeDashboard from '@/images/screenshots/users.png'
import screenshotPayrollOverview from '@/images/screenshots/payroll.png'
import screenshotComplianceReporting from '@/images/screenshots/reporting.png'
import screenshotMultiLocation from '@/images/screenshots/dashboard.png'

const features = [
  {
    title: 'Leave Management',
    description:
      'Simple leave request and approval system with basic tracking.',
    details: [
      'Leave request submission and approval',
      'Basic leave balance tracking',
      'Calendar integration for scheduling',
    ],
    image: screenshotLeaveCalendar,
    icon: '📅',
  },
  {
    title: 'Shift Swapping',
    description: 'Peer-to-peer shift exchanges with manager approval.',
    details: [
      'Shift swap requests between staff',
      'Manager approval workflows',
      'Basic scheduling conflict detection',
    ],
    image: screenshotShiftSwapping,
    icon: '🔄',
  },
  {
    title: 'Employee Self-Service',
    description: 'Personal dashboard for staff to manage their information.',
    details: [
      'Personal profile management',
      'Timesheet viewing and submission',
      'Schedule viewing',
      'Payslip access',
    ],
    image: screenshotEmployeeDashboard,
    icon: '👤',
  },
  {
    title: 'Payroll Processing',
    description: 'Basic payroll calculations with timesheet integration.',
    details: [
      'Basic payroll calculations',
      'Overtime processing',
      'Payslip generation',
      'Timesheet integration',
    ],
    image: screenshotPayrollOverview,
    icon: '💰',
  },
  {
    title: 'Reporting Dashboard',
    description: 'Basic workforce analytics and reporting capabilities.',
    details: [
      'Basic workforce metrics',
      'Task completion reporting',
      'Simple attendance tracking',
      'Export capabilities',
    ],
    image: screenshotComplianceReporting,
    icon: '📊',
  },
  {
    title: 'Organization Management',
    description: 'Basic organization structure with regional support.',
    details: [
      'Organization and region setup',
      'Basic user management',
      'Role-based permissions',
      'Regional reporting',
    ],
    image: screenshotMultiLocation,
    icon: '🏢',
  },
]

export function EnhancedHRFeatures() {
  return (
    <section
      id="enhanced-hr"
      aria-label="Enhanced HR and workforce management features"
      className="bg-white py-24 sm:py-32"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Workforce Management
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Basic HR capabilities for care organizations. Manage schedules,
            timesheets, and payroll in one system.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-7xl grid-cols-1 gap-16 lg:grid-cols-2">
          {features.map((feature) => (
            <div key={feature.title} className="relative">
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 text-2xl">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                </div>
              </div>

              <p className="mb-6 text-slate-600">{feature.description}</p>

              <div className="relative mb-6 overflow-hidden rounded-xl bg-gradient-to-br from-slate-100 to-slate-200 p-2">
                <div className="overflow-hidden rounded-lg bg-white shadow-inner">
                  <img
                    className="w-full"
                    src={feature.image}
                    alt={feature.title}
                  />
                </div>
              </div>

              <ul className="space-y-2">
                {feature.details.map((detail, detailIndex) => (
                  <li key={detailIndex} className="flex items-start gap-3">
                    <div className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span className="text-sm text-slate-600">{detail}</span>
                  </li>
                ))}
              </ul>

              {/* Decorative element */}
              <div className="absolute -top-4 -right-4 h-24 w-24 rounded-full bg-gradient-to-br from-sky-100 to-indigo-100 opacity-50 blur-2xl" />
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="mx-auto mt-20 max-w-2xl text-center">
          <div className="rounded-2xl bg-gradient-to-r from-sky-50 to-indigo-50 p-8">
            <h3 className="mb-4 text-2xl font-semibold text-slate-900">
              Simple Workforce Management
            </h3>
            <p className="mb-6 text-slate-600">
              Basic HR features to help manage your care facility operations.
            </p>
            <div className="flex flex-wrap justify-center gap-4 text-sm font-medium text-slate-600">
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-green-500"></div>
                <span>Scheduling</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-blue-500"></div>
                <span>Time tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-purple-500"></div>
                <span>Basic payroll</span>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
