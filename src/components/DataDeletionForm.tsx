import { useState } from 'react';
import { Button } from '@/components/Button';

interface DataDeletionFormProps {
  onClose?: () => void;
  className?: string;
}

export function DataDeletionForm({
  onClose,
  className = '',
}: DataDeletionFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);

    // Add Web3Forms access key
    formData.append(
      'access_key',
      process.env.REACT_APP_WEB3FORMS_ACCESS_KEY || 'YOUR_ACCESS_KEY_HERE'
    );

    // Add subject for better email organization
    formData.append('subject', `Data Deletion Request - Wyecare Solutions`);

    // Add redirect URL (optional)
    formData.append('redirect', 'false');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setIsSubmitted(true);
        setTimeout(() => {
          if (onClose) onClose();
        }, 3000);
      } else {
        throw new Error('Failed to submit form');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      alert('There was an error submitting the form. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <div className={`text-center ${className}`}>
        <div className="rounded-2xl bg-green-50 p-8">
          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-green-500">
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
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h3 className="mb-2 text-lg font-semibold text-green-900">
            Data Deletion Request Sent!
          </h3>
          <p className="mb-4 text-sm text-green-700">
            Your data deletion request has been submitted successfully. We'll
            process your request within 5-10 business days.
          </p>
          <div className="rounded-lg bg-green-100 p-3 text-xs text-green-600">
            <strong>Next Steps:</strong>
            <br />
            1. We'll acknowledge your request within 24 hours
            <br />
            2. Identity verification may be required for security
            <br />
            3. Complete deletion will be processed within 5-10 days
            <br />
            4. You'll receive confirmation once deletion is complete
          </div>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="space-y-6">
        <div>
          <h3 className="mb-2 text-2xl font-semibold text-slate-900">
            Request Account & Data Deletion
          </h3>
          <div className="mb-4 rounded-lg bg-red-50 p-4 border border-red-200">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg
                  className="h-5 w-5 text-red-400"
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
                <p className="text-sm font-medium text-red-800">
                  Warning: This action is permanent and cannot be reversed.
                </p>
              </div>
            </div>
          </div>
          <p className="text-sm text-slate-600">
            Please fill out the form below to request deletion of your account
            and associated data from Wyecare Solutions.
          </p>
        </div>

        <div>
          <label
            htmlFor="full_name"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Full Name *
          </label>
          <input
            type="text"
            id="full_name"
            name="full_name"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:outline-none"
            placeholder="John Smith"
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:outline-none"
            placeholder="john@company.com"
          />
          <p className="mt-1 text-xs text-slate-500">
            Must match the email address associated with your Wyecare account
          </p>
        </div>

        <div>
          <label
            htmlFor="organization_name"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Organization/Care Home Name
          </label>
          <input
            type="text"
            id="organization_name"
            name="organization_name"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:outline-none"
            placeholder="Your Care Home Name"
          />
          <p className="mt-1 text-xs text-slate-500">
            If requesting organization deletion, provide the organization name
          </p>
        </div>

        <div>
          <label
            htmlFor="deletion_type"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Type of Deletion Request *
          </label>
          <select
            id="deletion_type"
            name="deletion_type"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:outline-none"
          >
            <option value="">Select deletion type</option>
            <option value="individual">Individual User Account Only</option>
            <option value="organization">Entire Organization & All Data</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="reason"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Reason for Deletion (Optional)
          </label>
          <textarea
            id="reason"
            name="reason"
            rows={3}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-red-500 focus:ring-1 focus:ring-red-500 focus:outline-none"
            placeholder="Optional: Let us know why you're requesting deletion"
          />
        </div>

        <div className="rounded-lg bg-slate-50 p-4">
          <h4 className="mb-2 font-medium text-slate-900">
            What will be deleted?
          </h4>
          <ul className="space-y-1 text-sm text-slate-600">
            <li>• Your user account and login credentials</li>
            <li>• Personal profile information and preferences</li>
            <li>• Activity logs and usage analytics</li>
            <li>
              • For organization deletion: All resident data, staff records, and
              care documentation
            </li>
            <li>
              • Some data may be retained for legal compliance (up to 7 years)
            </li>
          </ul>
        </div>

        <div className="flex items-center gap-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-red-600 text-white hover:bg-red-700 disabled:opacity-50"
          >
            {isSubmitting ? 'Submitting Request...' : 'Submit Deletion Request'}
          </Button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="text-sm text-slate-500 hover:text-slate-700"
            >
              Cancel
            </button>
          )}
        </div>
      </div>
    </form>
  );
}
