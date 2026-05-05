'use client'

/**
 * Contact form wired to https://myaieditor.com/api/form-notify per the
 * Forms & Thank You spec. Drop this into any page that needs a form.
 *
 * IMPORTANT: replace SITE_SLUG with your actual slug from the
 * myaieditor sites table before shipping.
 */

import { useState, useEffect } from 'react'
import { site } from '@/config/site'

const SITE_SLUG = '__SITE_SLUG__'         // ← replace per site
const FORM_TYPE = 'contact'
const RECAPTCHA_SITE_KEY = '__RECAPTCHA_SITE_KEY__' // ← replace per site

declare global {
  interface Window {
    grecaptcha?: {
      ready: (cb: () => void) => void
      execute: (siteKey: string, opts: { action: string }) => Promise<string>
    }
  }
}

export function ContactForm() {
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [tsValue, setTsValue] = useState('')

  // Stamp _ts on mount so the form-notify endpoint's <2s bot-check passes
  useEffect(() => {
    setTsValue(String(Date.now()))
  }, [])

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitting(true)
    setError(null)
    const form = e.currentTarget

    // Honeypot — if a bot filled the hidden _honey field, exit silently
    const honey = (form.querySelector('[name="_honey"]') as HTMLInputElement | null)?.value
    if (honey) return

    let recaptchaToken = ''
    try {
      if (typeof window !== 'undefined' && window.grecaptcha) {
        recaptchaToken = await new Promise<string>((resolve) => {
          window.grecaptcha!.ready(() => {
            window
              .grecaptcha!.execute(RECAPTCHA_SITE_KEY, { action: FORM_TYPE })
              .then(resolve)
              .catch(() => resolve(''))
          })
        })
      }
    } catch {
      // continue without token
    }
    const tokenField = form.querySelector('[name="recaptcha_token"]') as HTMLInputElement | null
    if (tokenField) tokenField.value = recaptchaToken

    const fd = new FormData(form)
    try {
      const res = await fetch('https://myaieditor.com/api/form-notify', {
        method: 'POST',
        body: fd,
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      setSuccess(true)
    } catch (err) {
      setError((err as Error).message)
    }
    setSubmitting(false)
  }

  if (success) {
    return (
      <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-800">
        <h3 className="font-semibold text-lg mb-1">Message sent!</h3>
        <p className="text-sm">
          Thanks — we&rsquo;ll be in touch within one business day. Or call us
          now at{' '}
          <a className="underline" href={`tel:${site.telephone}`}>
            {site.telephone}
          </a>.
        </p>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl">
      <input type="hidden" name="site_slug" value={SITE_SLUG} />
      <input type="hidden" name="form_type" value={FORM_TYPE} />
      <input type="hidden" name="recaptcha_token" defaultValue="" />
      <input type="hidden" name="_ts" value={tsValue} />
      <input
        type="text"
        name="_honey"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        style={{ position: 'absolute', left: '-9999px', width: 1, height: 1, opacity: 0 }}
      />

      <div className="grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="text-sm font-medium text-slate-700">First name *</span>
          <input
            required
            name="first_name"
            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2"
          />
        </label>
        <label className="block">
          <span className="text-sm font-medium text-slate-700">Last name *</span>
          <input
            required
            name="last_name"
            className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2"
          />
        </label>
      </div>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Email *</span>
        <input
          required
          type="email"
          name="email"
          className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Phone</span>
        <input
          type="tel"
          name="phone"
          className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2"
        />
      </label>
      <label className="block">
        <span className="text-sm font-medium text-slate-700">Message *</span>
        <textarea
          required
          name="message"
          rows={5}
          className="mt-1 block w-full rounded-md border border-slate-300 px-3 py-2"
        />
      </label>

      {error && (
        <div className="text-sm text-red-600">Something went wrong: {error}. Please call us at {site.telephone}.</div>
      )}
      <button
        type="submit"
        disabled={submitting}
        className="px-5 py-2.5 bg-brand-accent text-white font-semibold rounded-md hover:opacity-90 disabled:opacity-50"
      >
        {submitting ? 'Sending…' : 'Send message'}
      </button>
      <p className="text-xs text-slate-500">
        Protected by reCAPTCHA.{' '}
        <a className="underline" href="https://policies.google.com/privacy">Privacy</a> ·{' '}
        <a className="underline" href="https://policies.google.com/terms">Terms</a>
      </p>
    </form>
  )
}
