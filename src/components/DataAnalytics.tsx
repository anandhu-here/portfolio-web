import { Container } from "@/components/Container";
// Using existing screenshots as placeholders - replace with actual analytics screenshots
import screenshotCareMetrics from "@/images/screenshots/dashboard.png";
import screenshotWorkforceAnalytics from "@/images/screenshots/reporting.png";
import screenshotFinancialInsights from "@/images/screenshots/profit-loss.png";
import screenshotComplianceTracking from "@/images/screenshots/documents.png";

const analyticsFeatures = [
  {
    title: "Care Quality Metrics",
    description:
      "Comprehensive care quality tracking with resident satisfaction scores, incident rates, and outcome measurements.",
    metrics: [
      { label: "Care Plan Completion", value: "98.2%", trend: "+2.1%" },
      { label: "Resident Satisfaction", value: "4.8/5", trend: "+0.3" },
      { label: "Medication Accuracy", value: "99.7%", trend: "+0.1%" },
      { label: "Incident Rate", value: "0.3%", trend: "-0.2%" },
    ],
    image: screenshotCareMetrics,
    color: "sky",
  },
  {
    title: "Workforce Analytics",
    description:
      "Deep insights into staff performance, utilization rates, and operational efficiency across all locations.",
    metrics: [
      { label: "Staff Utilization", value: "87.4%", trend: "+3.2%" },
      { label: "Overtime Hours", value: "8.1%", trend: "-1.5%" },
      { label: "Turnover Rate", value: "12.3%", trend: "-4.2%" },
      { label: "Training Completion", value: "94.6%", trend: "+2.8%" },
    ],
    image: screenshotWorkforceAnalytics,
    color: "indigo",
  },
  {
    title: "Financial Performance",
    description:
      "Real-time financial insights with cost per resident, revenue optimization, and budget variance analysis.",
    metrics: [
      { label: "Cost per Resident/Day", value: "£127", trend: "-£3" },
      { label: "Revenue Growth", value: "12.4%", trend: "+2.1%" },
      { label: "Budget Variance", value: "2.1%", trend: "-0.8%" },
      { label: "Profit Margin", value: "18.7%", trend: "+1.2%" },
    ],
    image: screenshotFinancialInsights,
    color: "emerald",
  },
  {
    title: "Compliance Tracking",
    description:
      "Automated compliance monitoring with CQC readiness, regulatory reporting, and audit trail management.",
    metrics: [
      { label: "CQC Readiness", value: "97.8%", trend: "+1.4%" },
      { label: "Documentation Complete", value: "96.2%", trend: "+2.1%" },
      { label: "Training Compliance", value: "98.9%", trend: "+0.7%" },
      { label: "Audit Score", value: "4.7/5", trend: "+0.2" },
    ],
    image: screenshotComplianceTracking,
    color: "purple",
  },
];

const colorClasses = {
  sky: {
    bg: "from-sky-500 to-sky-600",
    text: "text-sky-600",
    ring: "ring-sky-500/20",
    dot: "bg-sky-500",
  },
  indigo: {
    bg: "from-indigo-500 to-indigo-600",
    text: "text-indigo-600",
    ring: "ring-indigo-500/20",
    dot: "bg-indigo-500",
  },
  emerald: {
    bg: "from-emerald-500 to-emerald-600",
    text: "text-emerald-600",
    ring: "ring-emerald-500/20",
    dot: "bg-emerald-500",
  },
  purple: {
    bg: "from-purple-500 to-purple-600",
    text: "text-purple-600",
    ring: "ring-purple-500/20",
    dot: "bg-purple-500",
  },
};

export function DataAnalytics() {
  return (
    <section
      id="data-analytics"
      aria-label="Data analytics and business intelligence"
      className="bg-slate-50 py-24 sm:py-32"
    >
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl tracking-tight text-slate-900 sm:text-4xl md:text-5xl">
            Data-Driven Care Excellence
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Transform raw data into actionable insights that improve care
            quality, optimize operations, and ensure regulatory compliance
            across your organization.
          </p>
        </div>

        <div className="mx-auto mt-16 max-w-7xl">
          <div className="grid grid-cols-1 gap-16 lg:grid-cols-2">
            {analyticsFeatures.map((feature) => (
              <div key={feature.title} className="relative">
                {/* Screenshot */}
                <div className="relative mb-8 overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200">
                  <div className="p-2">
                    <img
                      className="w-full rounded-xl"
                      src={feature.image}
                      alt={feature.title}
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="space-y-6">
                  <div>
                    <h3 className="text-2xl font-semibold text-slate-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-slate-600">{feature.description}</p>
                  </div>

                  {/* Metrics grid */}
                  <div className="grid grid-cols-2 gap-4">
                    {feature.metrics.map((metric, metricIndex) => (
                      <div
                        key={metricIndex}
                        className={`rounded-xl bg-white p-4 ring-1 ${
                          colorClasses[
                            feature.color as keyof typeof colorClasses
                          ].ring
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <div
                            className={`h-2 w-2 rounded-full ${
                              colorClasses[
                                feature.color as keyof typeof colorClasses
                              ].dot
                            }`}
                          />
                          <span
                            className={`text-xs font-medium ${
                              metric.trend.startsWith("+")
                                ? "text-green-600"
                                : metric.trend.startsWith("-") &&
                                  feature.title === "Financial Performance"
                                ? "text-green-600"
                                : metric.trend.startsWith("-")
                                ? "text-red-600"
                                : "text-slate-500"
                            }`}
                          >
                            {metric.trend}
                          </span>
                        </div>
                        <div className="mt-2">
                          <div
                            className={`text-lg font-bold ${
                              colorClasses[
                                feature.color as keyof typeof colorClasses
                              ].text
                            }`}
                          >
                            {metric.value}
                          </div>
                          <div className="text-xs text-slate-500">
                            {metric.label}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Decorative gradient */}
                <div
                  className={`absolute -top-6 -right-6 h-32 w-32 rounded-full bg-gradient-to-br ${
                    colorClasses[feature.color as keyof typeof colorClasses].bg
                  } opacity-10 blur-2xl`}
                />
              </div>
            ))}
          </div>

          {/* Advanced Analytics Features */}
          <div className="mx-auto mt-20 max-w-4xl">
            <div className="rounded-2xl bg-white p-8 shadow-lg ring-1 ring-slate-200">
              <h3 className="text-2xl font-semibold text-slate-900 text-center mb-8">
                Advanced Analytics Capabilities
              </h3>

              <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
                <div className="text-center">
                  <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                      />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2">
                    Predictive Analytics
                  </h4>
                  <p className="text-sm text-slate-600">
                    AI-powered insights predict staffing needs, resident care
                    requirements, and potential issues before they occur.
                  </p>
                </div>

                <div className="text-center">
                  <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2">
                    Real-Time Dashboards
                  </h4>
                  <p className="text-sm text-slate-600">
                    Live data updates with customizable dashboards for different
                    roles and organizational levels.
                  </p>
                </div>

                <div className="text-center">
                  <div className="mx-auto mb-4 h-12 w-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-600 flex items-center justify-center">
                    <svg
                      className="h-6 w-6 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <h4 className="font-semibold text-slate-900 mb-2">
                    Automated Reporting
                  </h4>
                  <p className="text-sm text-slate-600">
                    Generate compliance reports, financial summaries, and
                    operational metrics automatically for stakeholders.
                  </p>
                </div>
              </div>

              {/* Key benefits */}
              <div className="mt-8 pt-8 border-t border-slate-200">
                <div className="grid grid-cols-2 gap-8 md:grid-cols-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-slate-900">50+</div>
                    <div className="text-sm text-slate-600">KPI Metrics</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">
                      Real-time
                    </div>
                    <div className="text-sm text-slate-600">Data Updates</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">
                      100%
                    </div>
                    <div className="text-sm text-slate-600">Customizable</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-slate-900">
                      24/7
                    </div>
                    <div className="text-sm text-slate-600">Monitoring</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
