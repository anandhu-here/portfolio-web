
import { useState, type FormEvent } from 'react'
import { Button } from '@/components/Button'

interface DemoRequestFormProps {
  onClose?: () => void
  className?: string
}

export function DemoRequestForm({
  onClose,
  className = '',
}: DemoRequestFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(e.currentTarget)

    const fullName = `${String(formData.get('first_name') || '')} ${String(
      formData.get('last_name') || '',
    )}`.trim()
    if (fullName) formData.set('name', fullName)

    formData.set('subject', 'New Demo Request - Wyecare Solutions')
    formData.set('redirect', 'false')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (response.ok && data?.success) {
        setIsSubmitted(true)
        setTimeout(() => {
          onClose?.()
        }, 2000)
      } else {
        throw new Error(data?.message || 'Failed to submit form')
      }
    } catch (error) {
      console.error('Error submitting form:', error)
      alert('There was an error submitting the form. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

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
            Demo Request Sent!
          </h3>
          <p className="text-sm text-green-700">
            Thank you for your interest. We&apos;ll get back to you within 24
            hours to schedule your personalized demo.
          </p>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className={className}>
      <div className="space-y-6">
        <div>
          <h3 className="mb-2 text-2xl font-semibold text-slate-900">
            Request Enterprise Demo
          </h3>
          <p className="text-sm text-slate-600">
            Get a personalized demo of Wyecare Solutions tailored to your
            organization&apos;s needs.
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
            Business Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
            placeholder="john@careorganization.com"
          />
        </div>

        <div>
          <label
            htmlFor="company"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Organization Name *
          </label>
          <input
            type="text"
            id="company"
            name="company"
            required
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
            placeholder="Your Care Organization"
          />
        </div>

        <div>
          <label
            htmlFor="job_title"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Job Title
          </label>
          <input
            type="text"
            id="job_title"
            name="job_title"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
            placeholder="Care Manager, IT Director, etc."
          />
        </div>

        <div>
          <label
            htmlFor="facility_size"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Facility Size
          </label>
          <select
            id="facility_size"
            name="facility_size"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
          >
            <option value="">Select facility size</option>
            <option value="1-25">1-25 residents</option>
            <option value="26-50">26-50 residents</option>
            <option value="51-100">51-100 residents</option>
            <option value="101-200">101-200 residents</option>
            <option value="200+">200+ residents</option>
            <option value="multiple">Multiple facilities</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="phone"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
            placeholder="+1 (555) 123-4567"
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Tell us about your needs
          </label>
          <textarea
            id="message"
            name="message"
            rows={4}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-sky-500 focus:ring-1 focus:ring-sky-500 focus:outline-none"
            placeholder="What challenges are you facing? What features are most important to you?"
          />
        </div>

        <div className="flex items-center gap-4">
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-sky-600 text-white hover:bg-indigo-600 disabled:opacity-50"
          >
            {isSubmitting ? 'Sending...' : 'Request Demo'}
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
  )
}
