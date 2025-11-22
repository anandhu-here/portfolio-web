import { Route, Routes } from "react-router-dom";

import { Layout } from "@/components/Layout";
import { Container } from "@/components/Container";
import { Hero } from "@/components/Hero";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
function HomePage() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="grid grid-cols-1 gap-y-16 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:gap-y-12">
        <div className="lg:pl-20">
          <div className="max-w-xs px-2.5 lg:max-w-none">
            <img
              src="/me.JPG"
              alt="Anandhu Satheesh"
              sizes="(min-width: 1024px) 32rem, 20rem"
              className="aspect-square rotate-3 rounded-2xl bg-zinc-100 object-cover dark:bg-zinc-800"
            />
          </div>
        </div>
        <div className="lg:order-first lg:row-span-2">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
            Full Stack Developer building scalable healthcare and IoT platforms
          </h1>
          <div className="mt-6 space-y-7 text-base">
            <p>
              I'm a Full Stack Developer with 3+ years building enterprise-grade
              applications for UK healthcare and B2B clients. I specialize in
              React, Node.js, TypeScript, and cloud-native architecture on GCP
              (Cloud Run + GKE) and AWS.
            </p>
            <p>
              At <span className="font-semibold">Circadacare</span>, I
              architected healthcare platforms serving 50+ UK care homes,
              processing 10,000+ IoT events per minute with 99.9% uptime. I
              reduced database operations by 87% and built real-time ML
              pipelines with 95% accuracy for resident safety monitoring.
            </p>
            <p>
              Previously at{" "}
              <span className="font-semibold">Nutrition Integrated</span>, I
              developed B2B analytics platforms achieving 99% code reusability
              across web, iOS, and Android. I built ML models with 85% accuracy
              and integrated Zoom SDK for virtual consultations.
            </p>
            <p>
              I believe in writing clean, efficient code that delivers
              measurable business value. Whether it's optimizing performance,
              architecting microservices, or integrating IoT systems, I focus on
              solutions that scale and make a real impact.
            </p>
          </div>
        </div>
        <div className="lg:pl-20">
          <Hero />
        </div>
      </div>
    </Container>
  );
}
function ProjectsPage() {
  return (
    <Container className="mt-16 sm:mt-32">
      <Projects />
    </Container>
  );
}

function SkillsPage() {
  return <Skills />;
}

function ContactPage() {
  return (
    <Container className="mt-16 sm:mt-32">
      <div className="max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Let's build something great together.
        </h1>
        <p className="mt-6 text-base">
          I'm always interested in discussing new projects, challenging
          problems, or opportunities to create impactful software. Whether
          you're looking for a Full Stack Developer or just want to connect, I'd
          love to hear from you.
        </p>
        <div className="mt-8 space-y-4">
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Email
            </h2>

            <a
              href="mailto:anandhusathe@gmail.com"
              className="mt-2 text-lg font-semibold text-teal-600 transition hover:text-teal-500 dark:text-teal-400 dark:hover:text-teal-300"
            >
              anandhusathe@gmail.com
            </a>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Phone / WhatsApp
            </h2>

            <a
              href="tel:+919037495218"
              className="mt-2 text-lg font-semibold transition hover:text-teal-500 dark:hover:text-teal-400"
            >
              +971 588564776
            </a>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
              Location
            </h2>
            <p className="mt-2 text-lg">📍 10A St - Al Raffa - Dubai</p>
            <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
              Open to remote opportunities worldwide
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-zinc-200 pt-10 dark:border-zinc-700">
          <h2 className="text-xl font-semibold">Quick Facts</h2>
          <ul className="mt-4 space-y-2 text-base">
            <li>✅ 3+ years of professional experience</li>
            <li>
              ✅ MSc in Electrical Engineering from Teesside University, UK
            </li>
            <li>✅ Specialized in healthcare and IoT systems</li>
            <li>✅ Proven track record with UK-based clients</li>
            <li>✅ Available for full-time roles and consulting projects</li>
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
