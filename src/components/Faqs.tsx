import { Container } from '@/components/Container'
import backgroundImage from '@/images/background-faqs.jpg'

const faqs = [
  [
    {
      question: 'Is Wyecare compliant with CQC standards?',
      answer:
        'Yes, Wyecare is designed with compliance in mind and helps you stay aligned with CQC requirements by maintaining accurate care records and audit trails.',
    },
    {
      question: 'Can I migrate data from my existing system?',
      answer:
        'Absolutely. Our onboarding team will help you import resident records, staff schedules, and historical data from your previous system.',
    },
    {
      question: 'Do you provide staff training?',
      answer:
        'Yes, we provide full training for managers and care staff, along with access to an online knowledge base and tutorials.',
    },
  ],
  [
    {
      question: 'How secure is the platform?',
      answer:
        'We use industry-standard encryption and host data on secure UK-based servers. Regular backups and compliance checks ensure your data is safe.',
    },
    {
      question: 'Can I access Wyecare on mobile devices?',
      answer:
        'Yes, Wyecare is fully responsive and works on desktops, tablets, and mobile devices, so staff can update care records on the go.',
    },
    {
      question: 'What kind of support do you offer?',
      answer:
        'We provide 24/7 support for enterprise customers, and priority email and chat support for all paid plans.',
    },
  ],
  [
    {
      question: 'Does Wyecare integrate with payroll or HR systems?',
      answer:
        'Yes, Wyecare integrates with popular HR and payroll tools. For enterprise clients, we also support custom integrations.',
    },
    {
      question: 'How often do you update the software?',
      answer:
        'We release updates regularly, including security patches, compliance improvements, and new features based on customer feedback.',
    },
    {
      question: 'Is there a free trial available?',
      answer:
        'Yes, we offer a free demo and trial period so you can experience Wyecare before committing.',
    },
  ],
]

export function Faqs() {
  return (
    <section
      id="faq"
      aria-labelledby="faq-title"
      className="relative overflow-hidden bg-slate-50 py-20 sm:py-32"
    >
      <img
        className="absolute top-0 left-1/2 max-w-none translate-x-[-30%] -translate-y-1/4"
        src={backgroundImage}
        alt=""
        width={1558}
        height={946}
      />
      <Container className="relative">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2
            id="faq-title"
            className="font-display text-3xl tracking-tight text-slate-900 sm:text-4xl"
          >
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg tracking-tight text-slate-700">
            Can’t find what you’re looking for? Contact our support team — we’re
            here to help.
          </p>
        </div>
        <ul
          role="list"
          className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-3"
        >
          {faqs.map((column, columnIndex) => (
            <li key={columnIndex}>
              <ul role="list" className="flex flex-col gap-y-8">
                {column.map((faq, faqIndex) => (
                  <li key={faqIndex}>
                    <h3 className="font-display text-lg/7 text-slate-900">
                      {faq.question}
                    </h3>
                    <p className="mt-4 text-sm text-slate-700">{faq.answer}</p>
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  )
}
