import { useState } from 'react';
import { Container } from '@/components/Container';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Modal } from '@/components/Modal';
import { DataDeletionForm } from '@/components/DataDeletionForm';

export default function DataDeletionPage() {
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);

  return (
    <>
      <Header />
      <main>
        <Container className="pt-20 pb-16 lg:pt-32">
          <div className="mx-auto max-w-4xl">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
                Account & Data Deletion
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600">
                Request deletion of your Wyecare account and associated data
              </p>
            </div>

            <div className="mt-16 space-y-12">
              {/* Overview */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Data Deletion Rights
                </h2>
                <div className="prose prose-lg text-gray-600">
                  <p>
                    Under GDPR and UK data protection laws, you have the right
                    to request deletion of your personal data. Wyecare respects
                    this right and provides a clear process for account and data
                    deletion requests.
                  </p>
                </div>
              </section>

              {/* What Gets Deleted */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  What Data Will Be Deleted
                </h2>
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="bg-blue-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-blue-900 mb-4">
                      Individual User Deletion
                    </h3>
                    <ul className="space-y-2 text-blue-800">
                      <li>• Your user account and login credentials</li>
                      <li>• Personal profile information</li>
                      <li>• Activity logs and audit trails</li>
                      <li>• Notification preferences</li>
                      <li>• App usage analytics data</li>
                    </ul>
                  </div>
                  <div className="bg-red-50 p-6 rounded-lg">
                    <h3 className="text-lg font-semibold text-red-900 mb-4">
                      Organization Deletion
                    </h3>
                    <ul className="space-y-2 text-red-800">
                      <li>• All organization data and settings</li>
                      <li>• All user accounts within the organization</li>
                      <li>• Resident care records and documentation</li>
                      <li>• Staff schedules and payroll data</li>
                      <li>• All associated files and reports</li>
                    </ul>
                  </div>
                </div>
              </section>

              {/* Important Information */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Important Information
                </h2>
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg
                        className="h-5 w-5 text-yellow-400"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                      >
                        <path
                          fillRule="evenodd"
                          d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z"
                          clipRule="evenodd"
                        />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-yellow-800">
                        Please Note
                      </h3>
                      <div className="mt-2 text-sm text-yellow-700">
                        <ul className="space-y-1">
                          <li>
                            • Data deletion is permanent and cannot be reversed
                          </li>
                          <li>
                            • Some data may be retained for legal compliance (up
                            to 7 years)
                          </li>
                          <li>
                            • Organization deletion affects all users and
                            residents
                          </li>
                          <li>
                            • We may require identity verification before
                            processing deletion
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* How to Request */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  How to Request Deletion
                </h2>
                <div className="bg-white border border-gray-200 rounded-lg p-8">
                  <div className="text-center">
                    <svg
                      className="mx-auto h-12 w-12 text-gray-400"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                      />
                    </svg>
                    <h3 className="mt-4 text-lg font-medium text-gray-900">
                      Submit Data Deletion Request
                    </h3>
                    <p className="mt-2 text-gray-600">
                      Complete our secure form to request account and data
                      deletion
                    </p>
                    <div className="mt-6">
                      <button
                        onClick={() => setIsFormModalOpen(true)}
                        className="inline-flex items-center rounded-md bg-red-600 px-6 py-3 text-base font-medium text-white shadow-sm hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2"
                      >
                        <svg
                          className="-ml-1 mr-3 h-5 w-5"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                          />
                        </svg>
                        Request Data Deletion
                      </button>
                    </div>
                  </div>
                </div>
              </section>

              {/* Process Timeline */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Deletion Process Timeline
                </h2>
                <div className="space-y-6">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                        <span className="text-sm font-medium text-blue-600">
                          1
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">
                        Request Received
                      </h3>
                      <p className="text-gray-600">
                        We acknowledge your deletion request within 24 hours
                      </p>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                        <span className="text-sm font-medium text-blue-600">
                          2
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">
                        Identity Verification
                      </h3>
                      <p className="text-gray-600">
                        We may request additional verification for security (1-3
                        days)
                      </p>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-100">
                        <span className="text-sm font-medium text-blue-600">
                          3
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">
                        Data Deletion
                      </h3>
                      <p className="text-gray-600">
                        Complete deletion of your data from all systems (5-10
                        days)
                      </p>
                    </div>
                  </div>
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-100">
                        <span className="text-sm font-medium text-green-600">
                          ✓
                        </span>
                      </div>
                    </div>
                    <div className="ml-4">
                      <h3 className="text-lg font-medium text-gray-900">
                        Confirmation
                      </h3>
                      <p className="text-gray-600">
                        We confirm completion of the deletion process
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              {/* Contact Information */}
              <section>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Questions or Concerns?
                </h2>
                <div className="bg-gray-50 p-6 rounded-lg">
                  <p className="text-gray-600 mb-4">
                    If you have questions about our data deletion process or
                    need assistance with your request:
                  </p>
                  <div className="space-y-2 text-gray-600">
                    <p>
                      📧 Email:{' '}
                      <a
                        href="mailto:admin@wyecaresolutions.com"
                        className="text-blue-600 hover:text-blue-800"
                      >
                        admin@wyecaresolutions.com
                      </a>
                    </p>
                    <p>
                      🌐 Privacy Policy:{' '}
                      <a
                        href="/privacy-policy"
                        className="text-blue-600 hover:text-blue-800"
                      >
                        View our full privacy policy
                      </a>
                    </p>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </Container>
      </main>
      <Footer />

      <Modal
        isOpen={isFormModalOpen}
        onClose={() => setIsFormModalOpen(false)}
        maxWidth="xl"
      >
        <DataDeletionForm onClose={() => setIsFormModalOpen(false)} />
      </Modal>
    </>
  );
}
