import { Route, Routes } from "react-router-dom";

import { Layout } from "@/components/Layout";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

function HomePage() {
  return (
    <div className="relative min-h-screen">
      {/* Dubai Skyline Background with Enhanced Overlay */}
      <div className="absolute inset-0 uae-skyline-bg">
        <div className="absolute inset-0 uae-skyline-overlay"></div>
        {/* Subtle geometric pattern overlay */}
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 35px, rgba(201, 169, 98, 0.1) 35px, rgba(201, 169, 98, 0.1) 70px)`,
          }}
        ></div>
      </div>

      <Container className="relative z-10 mt-8 sm:mt-16">
        {/* Arabic Welcome - Compact with Dividers */}
        <div className="text-center mb-8 fade-in">
          <div className="dubai-divider mb-6"></div>
          <p className="arabic-text text-3xl sm:text-4xl gold-shimmer tracking-wide">
            مرحبا
          </p>
          <div className="dubai-divider mt-6"></div>
        </div>

        <div className="grid grid-cols-1 gap-y-12 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12 lg:gap-x-16">
          {/* Profile Image with Architectural Border */}
          <div className="lg:pl-20 fade-in stagger-1">
            <div className="max-w-xs px-2.5 lg:max-w-none relative group">
              {/* Decorative corner accents */}
              {/* <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-[var(--dubai-gold)] opacity-60"></div>
              <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 border-[var(--dubai-gold)] opacity-60"></div> */}

              <img
                src="/me.JPG"
                alt="Anandhu Satheesh"
                sizes="(min-width: 1024px) 32rem, 20rem"
                className="aspect-square rotate-2 object-cover architectural-border transition-all duration-500 group-hover:rotate-0 group-hover:scale-[1.02]"
              />

              {/* Gold accent line */}
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3/4 h-0.5 bg-gradient-to-r from-transparent via-[var(--dubai-gold)] to-transparent"></div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:order-first lg:row-span-2 fade-in stagger-2">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl leading-[1.1] mb-2">
              Full Stack Developer
            </h1>
            <p className="text-2xl sm:text-3xl text-[var(--dubai-gold)] font-light italic mb-8">
              Building scalable solutions across domains
            </p>

            <div className="mt-8 space-y-8 text-base sm:text-lg leading-relaxed glass-card p-8 sm:p-10">
              <p className="first-letter:text-5xl first-letter:font-bold first-letter:text-[var(--dubai-gold)] first-letter:mr-2 first-letter:float-left first-letter:leading-none">
                I'm a Full Stack Developer with 3+ years building
                enterprise-grade applications across healthcare, B2B, and SaaS
                domains for UK clients.{" "}
                {/* <span className="uae-location-highlight inline-block my-0.5 text-sm px-3 py-1">
                  Now based in Dubai, UAE
                </span> */}
                , I specialize in React, Node.js, TypeScript, and cloud-native
                architecture on GCP and AWS, with a proven track record of
                delivering high-performance, scalable solutions.
              </p>

              <div className="dubai-divider my-6"></div>

              <p>
                At{" "}
                <span className="font-semibold text-[var(--dubai-gold)] tracking-wide">
                  Circadacare
                </span>
                , I architected healthcare platforms serving 50+ UK care homes,
                processing 10,000+ IoT events per minute with 99.9% uptime. I
                reduced database operations by 87% and built real-time ML
                pipelines with 95% accuracy for resident safety monitoring.
              </p>

              <p>
                Previously at{" "}
                <span className="font-semibold text-[var(--dubai-gold)] tracking-wide">
                  Nutrition Integrated
                </span>
                , I developed B2B analytics platforms achieving 99% code
                reusability across web, iOS, and Android. I built ML models with
                85% accuracy and integrated Zoom SDK for virtual consultations.
              </p>

              <div className="dubai-divider my-6"></div>

              <p className="text-[var(--dubai-gold)] italic border-l-2 border-[var(--dubai-gold)] pl-6">
                I believe in writing clean, efficient code that delivers
                measurable business value. Whether it's building complex web
                applications, optimizing database performance, or architecting
                cloud infrastructure, I focus on solutions that scale and make a
                real impact.
              </p>
            </div>
          </div>

          {/* Hero Component */}
          <div className="lg:pl-20 fade-in stagger-3">
            <Hero />
          </div>
        </div>
      </Container>
    </div>
  );
}

function ProjectsPage() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="fade-in">
        <div className="dubai-divider mb-12"></div>
        <Projects />
      </div>
    </Container>
  );
}

function SkillsPage() {
  return (
    <div className="fade-in">
      <Skills />
    </div>
  );
}

function ContactPage() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="max-w-3xl mx-auto fade-in">
        {/* Arabic Welcome - Compact with Dividers */}
        <div className="text-center mb-12">
          <div className="dubai-divider mb-6"></div>
          <p className="arabic-text text-3xl sm:text-4xl gold-shimmer">مرحبا</p>
          <div className="dubai-divider mt-6"></div>
        </div>

        <h1 className="text-4xl sm:text-6xl font-bold tracking-tight mb-4 text-center">
          Let's build something{" "}
          <span className="text-[var(--dubai-gold)] italic">great</span>{" "}
          together.
        </h1>

        <p className="mt-8 text-lg sm:text-xl text-center leading-relaxed max-w-2xl mx-auto">
          I'm always interested in discussing new projects, challenging
          problems, or opportunities to create impactful software. Whether
          you're looking for a Full Stack Developer or just want to connect, I'd
          love to hear from you.
        </p>

        <div className="mt-16 space-y-8">
          {/* Email Section */}
          <div className="glass-card p-8 elegant-hover">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--dubai-gold-dark)] mb-4">
              Email
            </h2>
            <a
              href="mailto:anandhusathe@gmail.com"
              className="text-2xl sm:text-3xl font-semibold transition-all duration-300 text-[var(--dubai-gold)] hover:text-[var(--dubai-bronze)] hover:tracking-wide block"
            >
              anandhusathe@gmail.com
            </a>
          </div>

          {/* UAE Contact - Premium Highlight */}
          <div className="uae-location-highlight p-8 elegant-hover">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
              <span className="text-2xl">🇦🇪</span> UAE Contact (Primary)
            </h2>
            <a
              href="tel:+971588564776"
              className="block text-3xl sm:text-4xl font-bold mb-3 hover:tracking-wide transition-all duration-300"
            >
              +971 588564776
            </a>
            <p className="text-sm uppercase tracking-wider opacity-90">
              WhatsApp | Voice | Available 24/7
            </p>
          </div>

          {/* Location Section */}
          <div className="glass-card p-8 elegant-hover">
            <h2 className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--dubai-gold-dark)] mb-4">
              Location
            </h2>
            <p className="text-2xl sm:text-3xl font-semibold text-[var(--dubai-gold)] mb-3 flex items-start gap-3">
              <span className="text-3xl">🏙️</span>
              <span>10A St - Al Raffa - Dubai, UAE</span>
            </p>
            <p className="text-sm leading-relaxed">
              Available for on-site meetings | Open to remote opportunities
              worldwide
            </p>
          </div>
        </div>

        {/* Quick Facts Section */}
        <div className="mt-16 border-t border-[var(--dubai-gold-dark)] pt-12">
          <div className="dubai-divider mb-12"></div>

          <h2 className="text-3xl font-bold mb-8 text-center">Quick Facts</h2>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-base sm:text-lg">
            <li className="glass-card p-5 flex items-start gap-3 elegant-hover">
              <span className="text-[var(--dubai-gold)] text-xl">✦</span>
              <span>3+ years of professional experience</span>
            </li>
            <li className="glass-card p-5 flex items-start gap-3 elegant-hover">
              <span className="text-[var(--dubai-gold)] text-xl">✦</span>
              <span>
                MSc in Electrical Engineering from Teesside University, UK
              </span>
            </li>
            <li className="glass-card p-5 flex items-start gap-3 elegant-hover">
              <span className="text-[var(--dubai-gold)] text-xl">✦</span>
              <span>Specialized in healthcare and IoT systems</span>
            </li>
            <li className="glass-card p-5 flex items-start gap-3 elegant-hover">
              <span className="text-[var(--dubai-gold)] text-xl">✦</span>
              <span>Proven track record with UK-based clients</span>
            </li>
            <li className="glass-card p-5 flex items-start gap-3 elegant-hover sm:col-span-2">
              <span className="text-[var(--dubai-gold)] text-xl">✦</span>
              <span>Available for full-time roles and consulting projects</span>
            </li>
          </ul>
        </div>
      </div>
    </Container>
  );
}

export function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/skills" element={<SkillsPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
    </Layout>
  );
}

export default App;
