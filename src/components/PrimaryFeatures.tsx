import { useEffect, useState } from 'react'
import { Tab, TabGroup, TabList, TabPanel, TabPanels } from '@headlessui/react'
import clsx from 'clsx'

import { Container } from '@/components/Container'
import screenshotResidents from '@/images/screenshots/residents.png'
import carePlans from '@/images/screenshots/care-plans.png'
import screenshotTasks from '@/images/screenshots/task-monitor.png'
import screenshotShifts from '@/images/screenshots/shift-schedule.png'
import screenshotTimeTracking from '@/images/screenshots/timesheets.png'
import screenshotPayroll from '@/images/screenshots/payroll.png'

const coreFeatures = [
  {
    title: 'Resident Profiles',
    description:
      'A complete clinical record with assessments, preferences, and incidents in one place.',
    image: screenshotResidents,
  },
  {
    title: 'Task Monitoring',
    description:
      'Real-time dashboards showing due, pending, overdue, and completed care tasks.',
    image: screenshotTasks,
  },
  {
    title: 'Care Plans',
    description:
      'Template-based care plans with customizable schedules and progress tracking.',
    image: carePlans,
  },
  {
    title: 'Shift Management',
    description:
      'Shift templates, staffing requirements, and assignments with swap request support.',
    image: screenshotShifts,
  },
  {
    title: 'Time Tracking',
    description:
      'Clock-in/out, timesheet verification, and approval workflows for every shift.',
    image: screenshotTimeTracking,
  },
  {
    title: 'Payroll Processing',
    description:
      'Timesheet-backed payroll calculations, role-based pay rates, and payslip generation.',
    image: screenshotPayroll,
  },
]

export function PrimaryFeatures() {
  const [tabOrientation, setTabOrientation] = useState<
    'horizontal' | 'vertical'
  >('horizontal')

  useEffect(() => {
    const lgMediaQuery = window.matchMedia('(min-width: 1024px)')
    const onMediaQueryChange = ({ matches }: { matches: boolean }) => {
      setTabOrientation(matches ? 'vertical' : 'horizontal')
    }

    onMediaQueryChange(lgMediaQuery)
    lgMediaQuery.addEventListener('change', onMediaQueryChange)
    return () => lgMediaQuery.removeEventListener('change', onMediaQueryChange)
  }, [])

  return (
    <section
      id="features"
      aria-label="Core features of Wyecare"
      className="relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 py-24 sm:py-32"
    >
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
      </div>

      <Container className="relative">
        <div className="max-w-2xl md:mx-auto md:text-center xl:max-w-none">
          <h2 className="font-display text-3xl tracking-tight text-white sm:text-4xl md:text-5xl">
            Care management & workforce in one product
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Built for multi-site operators: manage residents, teams, shifts,
            timesheets, and payroll from a single platform.
          </p>
        </div>

        <TabGroup
          className="mt-16 grid grid-cols-1 items-center gap-y-2 pt-10 sm:gap-y-6 md:mt-20 lg:grid-cols-12 lg:pt-0"
          vertical={tabOrientation === 'vertical'}
        >
          {({ selectedIndex }) => (
            <>
              <div className="-mx-4 flex overflow-x-auto pb-4 sm:mx-0 sm:overflow-visible sm:pb-0 lg:col-span-5">
                <TabList className="relative z-10 flex gap-x-4 px-4 whitespace-nowrap sm:mx-auto sm:px-0 lg:mx-0 lg:block lg:gap-x-0 lg:gap-y-1 lg:whitespace-normal">
                  {coreFeatures.map((feature, featureIndex) => (
                    <div
                      key={feature.title}
                      className={clsx(
                        'group relative rounded-full px-4 py-1 lg:rounded-l-xl lg:rounded-r-none lg:p-6',
                        selectedIndex === featureIndex
                          ? 'bg-white lg:bg-white/10 lg:ring-1 lg:ring-white/10 lg:ring-inset'
                          : 'hover:bg-white/10 lg:hover:bg-white/5',
                      )}
                    >
                      <h3>
                        <Tab
                          className={clsx(
                            'font-display text-lg data-selected:not-data-focus:outline-hidden',
                            selectedIndex === featureIndex
                              ? 'text-slate-900 lg:text-white'
                              : 'text-slate-300 hover:text-white lg:text-white',
                          )}
                        >
                          <span className="absolute inset-0 rounded-full lg:rounded-l-xl lg:rounded-r-none" />
                          {feature.title}
                        </Tab>
                      </h3>
                      <p
                        className={clsx(
                          'mt-2 hidden text-sm lg:block',
                          selectedIndex === featureIndex
                            ? 'text-white'
                            : 'text-slate-300 group-hover:text-white',
                        )}
                      >
                        {feature.description}
                      </p>
                    </div>
                  ))}
                </TabList>
              </div>

              <TabPanels className="lg:col-span-7">
                {coreFeatures.map((feature) => (
                  <TabPanel key={feature.title} unmount={false}>
                    <div className="relative sm:px-6 lg:hidden">
                      <div className="absolute -inset-x-4 -top-26 -bottom-17 bg-white/10 ring-1 ring-white/10 ring-inset sm:inset-x-0 sm:rounded-t-xl" />
                      <p className="relative mx-auto max-w-2xl text-base text-white sm:text-center">
                        {feature.description}
                      </p>
                    </div>
                    <div className="mt-10 w-180 overflow-hidden rounded-xl bg-slate-50 shadow-xl shadow-blue-900/20 sm:w-auto lg:mt-0 lg:w-271.25">
                      <img
                        className="w-full"
                        src={feature.image}
                        alt={feature.title}
                      />
                    </div>
                  </TabPanel>
                ))}
              </TabPanels>
            </>
          )}
        </TabGroup>
      </Container>
    </section>
  )
}
