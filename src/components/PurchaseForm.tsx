import { useState } from "react";
import { Button } from "@/components/Button";

interface PurchaseFormProps {
  plan: string;
  price: string;
  onClose?: () => void;
  className?: string;
}

export function PurchaseForm({
  plan,
  price,
  onClose,
  className = "",
}: PurchaseFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);

    // Add Web3Forms access key (you'll need to set this in environment variables)
    formData.append(
      "access_key",
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY || "YOUR_ACCESS_KEY_HERE"
    );

    // Add subject for better email organization
    formData.append(
      "subject",
      `New Purchase Request - ${plan} Plan - Wyecare Solutions`
    );

    // Add plan and price information
    formData.append("selected_plan", plan);
    formData.append("plan_price", price);

    // Add redirect URL (optional)
    formData.append("redirect", "false");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        setIsSubmitted(true);
        setTimeout(() => {
          if (onClose) onClose();
        }, 3000);
      } else {
        throw new Error("Failed to submit form");
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("There was an error submitting the form. Please try again.");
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
            Purchase Request Sent!
          </h3>
          <p className="mb-4 text-sm text-green-700">
            Thank you for choosing Wyecare Solutions. We'll send you an invoice
            and GitHub repository access within 24 hours.
          </p>
          <div className="rounded-lg bg-green-100 p-3 text-xs text-green-600">
            <strong>Next Steps:</strong>
            <br />
            1. You'll receive an invoice via email
            <br />
            2. After payment, we'll grant GitHub repository access
            <br />
            3. Implementation support will be available immediately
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
            Purchase {plan} Plan
          </h3>
          <div className="mb-4 rounded-lg bg-sky-50 p-4">
            <div className="flex items-center justify-between">
              <span className="font-medium text-slate-900">{plan} Plan</span>
              <span className="text-2xl font-bold text-sky-600">{price}</span>
            </div>
          </div>
          <p className="text-sm text-slate-600">
            Complete your purchase to receive an invoice and GitHub repository
            access.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="first_name"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              First Name *
            </label>
            <input
              type="text"
              id="first_name"
              name="first_name"
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
              placeholder="John"
            />
          </div>
          <div>
            <label
              htmlFor="last_name"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Last Name *
            </label>
            <input
              type="text"
              id="last_name"
              name="last_name"
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
              placeholder="Smith"
            />
          </div>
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
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
            placeholder="john@company.com"
          />
          <p className="mt-1 text-xs text-slate-500">
            Invoice and GitHub access will be sent to this email
          </p>
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Company/Organization *
          </label>
          <input
            type="text"
            id="company"
            name="company"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
            placeholder="Your Company Name"
          />
        </div>

        <div>
          <label
            htmlFor="github_username"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            GitHub Username *
          </label>
          <input
            type="text"
            id="github_username"
            name="github_username"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
            placeholder="your-github-username"
          />
          <p className="mt-1 text-xs text-slate-500">
            We'll invite this GitHub account to the private repository
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="country"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              Country *
            </label>
            <input
              type="text"
              id="country"
              name="country"
              required
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
              placeholder="United States"
            />
          </div>
          <div>
            <label
              htmlFor="vat_number"
              className="mb-2 block text-sm font-medium text-slate-700"
            >
              VAT Number (EU Only)
            </label>
            <input
              type="text"
              id="vat_number"
              name="vat_number"
              className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
              placeholder="EU123456789"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="billing_address"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Billing Address *
          </label>
          <textarea
            id="billing_address"
            name="billing_address"
            required
            rows={3}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
            placeholder="Street address, City, State/Province, Postal Code"
          />
        </div>

        <div>
          <label
            htmlFor="special_requirements"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Special Requirements or Notes
          </label>
          <textarea
            id="special_requirements"
            name="special_requirements"
            rows={3}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
            placeholder="Any specific requirements, timeline needs, or questions?"
          />
        </div>

        <div className="rounded-lg bg-slate-50 p-4">
          <h4 className="mb-2 font-medium text-slate-900">
            What happens next?
          </h4>
          <ul className="space-y-1 text-sm text-slate-600">
            <li>• You'll receive an invoice within 24 hours</li>
            <li>
              • After payment confirmation, GitHub repository access will be
              granted
            </li>
            <li>• Complete documentation and implementation guide included</li>
            <li>• Email support available for setup and customization</li>
          </ul>
        </div>

        <div className="flex items-center gap-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-sky-600 text-white hover:bg-indigo-600 disabled:opacity-50"
          >
            {isSubmitting ? "Processing..." : `Purchase ${plan} Plan`}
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
