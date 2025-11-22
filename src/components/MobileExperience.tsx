import { Container } from '@/components/Container'

import appImageOne from '@/images/screenshots/care-monitor-mobile.png'
import appImageTwo from '@/images/screenshots/mobile2.png'
import appImageThree from '@/images/screenshots/mobile3.png'

export function MobileExperience() {
  return (
    <section
      id="mobile-experience"
      aria-label="Mobile experience and applications"
      className="relative overflow-hidden bg-slate-950 py-24 sm:py-32"
    >
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(100%_100%_at_50%_0%,rgba(56,189,248,0.12)_0%,rgba(99,102,241,0.08)_45%,transparent_80%)]" />
        <div className="absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute right-1/4 -bottom-24 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(148,163,184,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(148,163,184,0.08)_1px,transparent_1px)] bg-[size:36px_36px] opacity-20" />
      </div>

      <Container className="relative">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-display text-3xl tracking-tight text-white sm:text-5xl">
            Mobile‑Friendly Platform
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Access every feature from your phone. Use the browser for instant
            login, or install the native apps built with Capacitor for iOS and
            Android.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-6xl px-4">
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-3">
            <div className="relative mx-auto w-full max-w-[360px]">
              <div className="relative rounded-[2.25rem] border border-white/10 bg-white/5 p-2 shadow-2xl ring-1 ring-white/10 backdrop-blur-sm ring-inset">
                <div className="overflow-hidden rounded-[1.4rem] ring-1 ring-white/10">
                  <img
                    src={appImageOne}
                    alt="App screenshot one"
                    width={360}
                    height={720}
                    className="h-auto w-full select-none"
                  />
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[360px]">
              <div className="relative rounded-[2.25rem] border border-white/10 bg-white/5 p-2 shadow-2xl ring-1 ring-white/10 backdrop-blur-sm ring-inset">
                <div className="overflow-hidden rounded-[1.4rem] ring-1 ring-white/10">
                  <img
                    src={appImageTwo}
                    alt="App screenshot two"
                    width={360}
                    height={720}
                    className="h-auto w-full select-none"
                  />
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[360px]">
              <div className="relative rounded-[2.25rem] border border-white/10 bg-white/5 p-2 shadow-2xl ring-1 ring-white/10 backdrop-blur-sm ring-inset">
                <div className="overflow-hidden rounded-[1.4rem] ring-1 ring-white/10">
                  <img
                    src={appImageThree}
                    alt="App screenshot three"
                    width={360}
                    height={720}
                    className="h-auto w-full select-none"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mx-auto mt-20 max-w-5xl px-4">
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8 ring-1 ring-white/10 backdrop-blur-sm ring-inset">
            <h3 className="mb-8 text-center text-2xl font-semibold text-white">
              One Codebase, Multiple Platforms
            </h3>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
              <div>
                <h4 className="mb-4 text-lg font-medium text-white">
                  Progressive Web App (PWA)
                </h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>Works on any device with a web browser</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>No app store download required</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-sky-500" />
                    <span>Automatic updates</span>
                  </li>
                </ul>
              </div>

              <div>
                <h4 className="mb-4 text-lg font-medium text-white">
                  Native Apps
                </h4>
                <ul className="space-y-2 text-sm text-slate-300">
                  <li className="flex items-start gap-3">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo-500" />
                    <span>iOS and Android apps available</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo-500" />
                    <span>Built with Capacitor from the same codebase</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-2 inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full bg-indigo-500" />
                    <span>App store distribution</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 text-sm text-slate-300">
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                Installable PWA
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                Offline support
              </span>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5">
                Push notifications
              </span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}
