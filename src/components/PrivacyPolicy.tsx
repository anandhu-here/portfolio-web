import React from 'react';

const PrivacyPolicy: React.FC = () => {
  return (
    <div className="mx-auto max-w-4xl bg-white p-6 text-gray-800">
      <div className="mb-8">
        <h1 className="mb-2 text-3xl font-bold text-gray-900">
          Privacy Policy
        </h1>
        <p className="text-sm text-gray-600">
          Last updated: {new Date().toLocaleDateString('en-GB')}
        </p>
      </div>

      <div className="space-y-8">
        {/* Introduction */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            1. Introduction
          </h2>
          <div className="space-y-3 text-gray-700">
            <p>
              Wyecare Solutions Limited operates the Wyecare mobile application
              and web platform (the "Service") designed for care home management
              in the United Kingdom.
            </p>
            <p>
              This Privacy Policy explains how we collect, use, disclose, and
              safeguard your information when you use our Service. We are
              committed to protecting the privacy and security of all personal
              data we process, particularly the sensitive health and care
              information entrusted to us.
            </p>
            <p>
              <strong>Data Controller:</strong> Wyecare Solutions Limited
              <br />
              <strong>Contact:</strong> admin@wyecaresolutions.com
              <br />
              <strong>Address:</strong> 4/231 Thrickodithanam PO,
              Changanacherry, Kerala, India.
            </p>
          </div>
        </section>

        {/* Information We Collect */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            2. Information We Collect
          </h2>

          <div className="space-y-4">
            <div>
              <h3 className="mb-2 text-lg font-medium text-gray-800">
                2.1 Resident Information (Special Category Data)
              </h3>
              <div className="mb-3 border-l-4 border-amber-400 bg-amber-50 p-4">
                <p className="text-sm text-amber-800">
                  <strong>Important:</strong> We process sensitive health and
                  care data under strict legal protections.
                </p>
              </div>
              <ul className="ml-4 space-y-2 text-gray-700">
                <li>
                  • Personal details: Full name, date of birth, NHS number,
                  gender, address
                </li>
                <li>
                  • Medical information: Diagnoses, medications, allergies,
                  mobility aids, dietary requirements
                </li>
                <li>
                  • Care data: Care plans, task records, progress notes,
                  incident reports
                </li>
                <li>
                  • Cognitive assessments: Mental capacity evaluations,
                  safeguarding notes
                </li>
                <li>
                  • Legal information: Power of Attorney details, DNR status,
                  funding arrangements
                </li>
                <li>
                  • Photos and documents: Care documentation, incident photos,
                  identification documents
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2 text-lg font-medium text-gray-800">
                2.2 Staff and User Information
              </h3>
              <ul className="ml-4 space-y-2 text-gray-700">
                <li>
                  • Employment data: Name, job title, contact details, employee
                  ID, qualifications
                </li>
                <li>
                  • Work records: Shift patterns, timesheets, training records,
                  performance data
                </li>
                <li>
                  • Payroll information: Hourly rates, payslips, tax details,
                  bank information
                </li>
                <li>
                  • Profile data: Photos, bio information, notification
                  preferences
                </li>
                <li>
                  • Access logs: Login times, feature usage, device information
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2 text-lg font-medium text-gray-800">
                2.3 Family Member Information
              </h3>
              <ul className="ml-4 space-y-2 text-gray-700">
                <li>
                  • Contact details: Name, relationship, phone number, email
                  address
                </li>
                <li>
                  • Communication data: Messages with care staff, visit requests
                </li>
                <li>
                  • Access permissions: Viewing rights, notification preferences
                </li>
                <li>
                  • Emergency contact information and decision-making authority
                  levels
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2 text-lg font-medium text-gray-800">
                2.4 Technical Information
              </h3>
              <ul className="ml-4 space-y-2 text-gray-700">
                <li>
                  • Device data: Device type, operating system, unique device
                  identifiers
                </li>
                <li>
                  • Usage analytics: Feature usage, performance metrics, error
                  logs
                </li>
                <li>
                  • Location data: IP addresses, general location for shift
                  management
                </li>
                <li>
                  • Authentication data: Login credentials, security tokens,
                  session information
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* How We Use Information */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            3. How We Use Your Information
          </h2>

          <div className="space-y-4">
            <div>
              <h3 className="mb-2 text-lg font-medium text-gray-800">
                3.1 Care Provision and Management
              </h3>
              <ul className="ml-4 space-y-2 text-gray-700">
                <li>
                  • Delivering personalized care services and creating care
                  plans
                </li>
                <li>
                  • Managing medications, tracking health conditions, and
                  monitoring wellbeing
                </li>
                <li>
                  • Recording care activities, incidents, and progress notes
                </li>
                <li>
                  • Facilitating communication between care staff and family
                  members
                </li>
                <li>
                  • Emergency response and safeguarding vulnerable individuals
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2 text-lg font-medium text-gray-800">
                3.2 Operational Management
              </h3>
              <ul className="ml-4 space-y-2 text-gray-700">
                <li>
                  • Staff scheduling, payroll processing, and performance
                  management
                </li>
                <li>
                  • Quality assurance and regulatory compliance (CQC
                  requirements)
                </li>
                <li>• Billing, invoicing, and financial administration</li>
                <li>• System administration and technical support</li>
                <li>
                  • Analytics for improving care quality and operational
                  efficiency
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2 text-lg font-medium text-gray-800">
                3.3 Legal and Regulatory Compliance
              </h3>
              <ul className="ml-4 space-y-2 text-gray-700">
                <li>
                  • Meeting Care Quality Commission (CQC) inspection
                  requirements
                </li>
                <li>• Maintaining statutory records and audit trails</li>
                <li>
                  • Responding to legal requests and safeguarding investigations
                </li>
                <li>• Financial reporting and tax compliance</li>
              </ul>
            </div>
          </div>
        </section>

        {/* Legal Basis */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            4. Legal Basis for Processing
          </h2>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>Legitimate Interests:</strong> Care provision, staff
              management, system security, and safeguarding
            </p>
            <p>
              <strong>Contractual Necessity:</strong> Fulfilling care service
              contracts and employment agreements
            </p>
            <p>
              <strong>Legal Obligations:</strong> CQC compliance, safeguarding
              duties, financial reporting requirements
            </p>
            <p>
              <strong>Vital Interests:</strong> Emergency medical situations and
              protection from harm
            </p>
            <p>
              <strong>Consent:</strong> Optional features, marketing
              communications, and family portal access
            </p>
          </div>
        </section>

        {/* Information Sharing */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            5. Information Sharing and Disclosure
          </h2>

          <div className="space-y-4">
            <div>
              <h3 className="mb-2 text-lg font-medium text-gray-800">
                5.1 Authorized Internal Sharing
              </h3>
              <ul className="ml-4 space-y-2 text-gray-700">
                <li>
                  • Care staff members based on role-based permissions and
                  need-to-know basis
                </li>
                <li>
                  • Authorized family members through the secure family portal
                </li>
                <li>
                  • Management staff for operational and quality assurance
                  purposes
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2 text-lg font-medium text-gray-800">
                5.2 Required External Disclosures
              </h3>
              <ul className="ml-4 space-y-2 text-gray-700">
                <li>
                  • Healthcare providers (NHS services, GPs, hospitals) for
                  continuity of care
                </li>
                <li>
                  • Regulatory bodies (CQC, local authorities) for inspections
                  and compliance
                </li>
                <li>
                  • Emergency services when immediate medical attention is
                  required
                </li>
                <li>
                  • Legal authorities for safeguarding investigations or court
                  orders
                </li>
                <li>
                  • Appointed representatives (solicitors, advocacy services) as
                  authorized
                </li>
              </ul>
            </div>

            <div>
              <h3 className="mb-2 text-lg font-medium text-gray-800">
                5.3 Third-Party Service Providers
              </h3>
              <ul className="ml-4 space-y-2 text-gray-700">
                <li>
                  • <strong>Google Cloud Platform/Firebase:</strong> Secure
                  cloud hosting and file storage
                </li>
                <li>
                  • <strong>Email Services:</strong> System notifications and
                  communication delivery
                </li>
                <li>
                  • <strong>Push Notification Services:</strong> Mobile app
                  alerts and notifications
                </li>
                <li>
                  • All third-party processors are bound by strict data
                  processing agreements
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Data Security */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            6. Data Security
          </h2>
          <div className="mb-4 border-l-4 border-green-400 bg-green-50 p-4">
            <p className="text-sm text-green-800">
              We implement enterprise-grade security measures to protect your
              sensitive information.
            </p>
          </div>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>Encryption:</strong> All data is encrypted in transit (TLS
              1.3) and at rest (AES-256)
            </p>
            <p>
              <strong>Access Controls:</strong> Multi-factor authentication,
              role-based permissions, and IP restrictions
            </p>
            <p>
              <strong>Monitoring:</strong> 24/7 security monitoring, intrusion
              detection, and audit logging
            </p>
            <p>
              <strong>Infrastructure:</strong> Secure cloud hosting with
              redundancy and disaster recovery
            </p>
            <p>
              <strong>Staff Training:</strong> Regular data protection and
              security awareness training
            </p>
            <p>
              <strong>Incident Response:</strong> Comprehensive breach detection
              and response procedures
            </p>
          </div>
        </section>

        {/* Data Retention */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            7. Data Retention
          </h2>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>Resident Records:</strong> Retained throughout residency
              and for required regulatory periods (typically 6-8 years
              post-discharge)
            </p>
            <p>
              <strong>Staff Records:</strong> Maintained during employment and
              for legal requirements post-termination (typically 6 years)
            </p>
            <p>
              <strong>Financial Data:</strong> Retained per UK accounting and
              tax requirements (6-7 years)
            </p>
            <p>
              <strong>System Logs:</strong> Security and access logs retained
              for 12 months
            </p>
            <p>
              <strong>Communication Data:</strong> Retained for care continuity
              and quality assurance purposes
            </p>
            <p>
              Data is securely deleted when retention periods expire, subject to
              ongoing legal requirements.
            </p>
          </div>
        </section>

        {/* Your Rights */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            8. Your Privacy Rights
          </h2>

          <div className="space-y-4">
            <div className="border-l-4 border-blue-400 bg-blue-50 p-4">
              <p className="text-sm text-blue-800">
                Under UK data protection law, you have several important rights
                regarding your personal information.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-3">
                <p>
                  <strong>Right of Access:</strong> Request copies of your
                  personal data
                </p>
                <p>
                  <strong>Right to Rectification:</strong> Correct inaccurate or
                  incomplete information
                </p>
                <p>
                  <strong>Right to Erasure:</strong> Request deletion (subject
                  to legal retention requirements)
                </p>
                <p>
                  <strong>Right to Restrict Processing:</strong> Limit how we
                  use your data
                </p>
              </div>
              <div className="space-y-3">
                <p>
                  <strong>Right to Data Portability:</strong> Receive your data
                  in a structured format
                </p>
                <p>
                  <strong>Right to Object:</strong> Object to processing based
                  on legitimate interests
                </p>
                <p>
                  <strong>Right to Withdraw Consent:</strong> Withdraw consent
                  for optional processing
                </p>
                <p>
                  <strong>Right to Complain:</strong> Lodge complaints with the
                  Information Commissioner's Office
                </p>
              </div>
            </div>

            <div className="mt-4 rounded bg-gray-50 p-4">
              <p className="text-sm text-gray-700">
                <strong>Important Note:</strong> Some rights may be limited when
                processing is necessary for care provision, legal compliance, or
                safeguarding vulnerable individuals. We will explain any
                limitations when responding to your requests.
              </p>
            </div>
          </div>
        </section>

        {/* International Transfers */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            9. International Data Transfers
          </h2>
          <div className="space-y-3 text-gray-700">
            <p>
              We primarily store and process data within the UK and European
              Economic Area. When we use third-party services that may involve
              international transfers (such as Google Cloud Platform), we
              ensure:
            </p>
            <ul className="ml-4 space-y-2">
              <li>
                • Adequate protection through recognized adequacy decisions
              </li>
              <li>
                • Standard contractual clauses approved by data protection
                authorities
              </li>
              <li>
                • Technical and organizational measures to protect transferred
                data
              </li>
              <li>
                • Data residency preferences configured to maintain UK/EU
                storage where possible
              </li>
            </ul>
          </div>
        </section>

        {/* Children's Privacy */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            10. Children's Privacy
          </h2>
          <div className="space-y-3 text-gray-700">
            <p>
              Our Service is designed for care home management and is not
              intended for use by children under 16. However, we may process
              information about young residents in care facilities under the
              lawful basis of care provision and safeguarding responsibilities.
            </p>
            <p>
              When processing information about young people, we apply enhanced
              safeguarding measures and ensure appropriate consent or legal
              authority is in place.
            </p>
          </div>
        </section>

        {/* Cookies and Tracking */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            11. Cookies and Tracking Technologies
          </h2>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>Essential Cookies:</strong> Required for authentication,
              security, and core functionality
            </p>
            <p>
              <strong>Analytics Cookies:</strong> Optional usage analytics to
              improve service performance (can be disabled)
            </p>
            <p>
              <strong>Local Storage:</strong> Device-based storage for user
              preferences and offline functionality
            </p>
            <p>
              <strong>Push Notifications:</strong> Device tokens for delivering
              important care-related notifications
            </p>
            <p>
              You can control cookie preferences through your browser settings.
              Disabling essential cookies may limit service functionality.
            </p>
          </div>
        </section>

        {/* Updates to Policy */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            12. Updates to This Privacy Policy
          </h2>
          <div className="space-y-3 text-gray-700">
            <p>
              We may update this Privacy Policy periodically to reflect changes
              in our practices, technology, legal requirements, or other
              factors. We will notify you of material changes through:
            </p>
            <ul className="ml-4 space-y-2">
              <li>• Email notifications to registered users</li>
              <li>• In-app notifications for mobile users</li>
              <li>• Prominent notices on our website and service</li>
            </ul>
            <p>
              Continued use of our Service after notification constitutes
              acceptance of the updated policy.
            </p>
          </div>
        </section>

        {/* Contact Information */}
        <section>
          <h2 className="mb-4 text-xl font-semibold text-gray-900">
            13. Contact Us
          </h2>
          <div className="space-y-4">
            <div className="rounded bg-gray-50 p-4">
              <p className="mb-2 text-gray-700">
                <strong>
                  For privacy-related inquiries, data subject requests, or
                  concerns:
                </strong>
              </p>
              <div className="space-y-1 text-gray-700">
                <p>
                  <strong>Email:</strong> admin@wyecaresolutions.com
                </p>
                <p>
                  <strong>Phone:</strong> +44 7435382817
                </p>
                <p>
                  <strong>Address:</strong> 4/231 Thrickodithanam PO,
                  Changanacherry, Kerala, India.
                </p>
              </div>
            </div>

            {/* <div className="rounded bg-blue-50 p-4">
              <p className="text-sm text-blue-800">
                <strong>Information Commissioner's Office (ICO):</strong>
                <br />
                If you believe we have not handled your personal data
                appropriately, you have the right to lodge a complaint with the
                ICO. Visit ico.org.uk or call 0303 123 1113.
              </p>
            </div> */}

            {/* <div className="mt-6 border-t border-gray-200 p-4">
              <p className="text-sm text-gray-600">
                This Privacy Policy governs the collection, use, and disclosure
                of personal information through the Wyecare mobile application
                and web platform operated by Wyecare Solutions Limited.
              </p>
            </div> */}
          </div>
        </section>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
