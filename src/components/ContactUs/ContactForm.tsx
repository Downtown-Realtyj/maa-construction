'use client'

import { useState, type SubmitEvent } from 'react';
import Link from 'next/link';
import { AlertCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Button } from '../ui/Button';
import { CONTACT } from '../../data/content';
import {
  InputField,
  ServiceField,
  TextareaField,
} from './ContactFormFields';

type FormStatus = 'idle' | 'sending' | 'validation-error' | 'error' | 'success'

export function ContactForm() {
  const [status, setStatus] = useState<FormStatus>('idle')

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()

    const form = event.currentTarget

    if (!form.reportValidity()) {
      setStatus('validation-error')
      return
    }

    setStatus('sending')

    const formData = new FormData(form)
    const payload = Object.fromEntries(formData.entries())

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      if (!response.ok) {
        throw new Error('The contact request could not be submitted.')
      }

      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  const handleReset = () => setStatus('idle')

  return (
    <div className="rounded-lg border border-stone bg-paper p-6 sm:p-10">
      {status === 'success' ? (
        <div className="py-10 sm:py-16" role="status" aria-live="polite">
          <CheckCircle2
            className="h-8 w-8 text-evergreen"
            strokeWidth={1.5}
            aria-hidden="true"
          />

          <h2 className="mt-6 font-display text-[28px] font-semibold tracking-[-0.02em] text-evergreen">
            Enquiry received.
          </h2>

          <p className="mt-3 max-w-110 text-[16px] leading-relaxed text-muted">
            Thank you. Your project details have been submitted to Maa
            Construction. For anything urgent, call {CONTACT.phone}.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Button variant="outline" onClick={handleReset}>
              Send another enquiry
            </Button>

            <Link
              href="/services"
              className="inline-flex items-center gap-2 px-2 py-2 text-[14px] font-medium text-evergreen transition-colors hover:text-brass-ink"
            >
              Browse services
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} />
            </Link>
          </div>
        </div>
      ) : (
        <form
          noValidate
          onSubmit={handleSubmit}
          className={status === 'error' || status === 'validation-error' ? 'group/err show-errors' : ''}
        >
          <h2 className="font-display text-[22px] font-semibold text-evergreen">
            Project enquiry
          </h2>

          <p className="mt-1 text-[14px] text-muted">
            Fields marked * are required.
          </p>

          {(status === 'error' || status === 'validation-error') && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-md border border-[#b4533f]/40 bg-[#b4533f]/6 px-4 py-3 text-[14px] text-[#8a3a2a]"
            >
              <AlertCircle
                className="mt-0.5 h-4 w-4 shrink-0"
                strokeWidth={1.75}
                aria-hidden="true"
              />

              <span>
                {status === 'validation-error'
                  ? 'Some details are missing or incorrect. Please check the highlighted fields and try again.'
                  : 'We couldn’t submit your enquiry. Please try again. If the problem continues, contact us directly.'}
              </span>
            </div>
          )}

          <div className="mt-8 grid grid-cols-1 gap-x-5 gap-y-6 sm:grid-cols-2">
            <InputField
              label="Full Name"
              name="name"
              required
              autoComplete="name"
              maxLength={120}
            />

            <InputField
              label="Organisation"
              name="organisation"
              autoComplete="organization"
              maxLength={160}
            />

            <InputField
              label="Phone Number"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              maxLength={30}
            />

            <InputField
              label="Email Address"
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={254}
            />

            <ServiceField />

            <InputField
              label="Project Location"
              name="location"
              required
              placeholder="City, district or site"
              maxLength={180}
            />

            <TextareaField
              label="Project Details"
              name="details"
              required
              rows={5}
              maxLength={5000}
              placeholder="Scope, approximate quantities, timeline and any tender or work-order reference."
            />
          </div>

          <div className="mt-8 flex flex-col-reverse gap-4 border-t border-stone pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[12px] leading-relaxed text-muted">
              Your details are used only to respond to this enquiry.
            </p>

            <Button
              type="submit"
              disabled={status === 'sending'}
              className="w-full sm:w-auto cursor-pointer"
            >
              {status === 'sending' ? 'Submitting…' : 'Submit Enquiry'}
            </Button>
          </div>
        </form>
      )}
    </div>
  );
};
