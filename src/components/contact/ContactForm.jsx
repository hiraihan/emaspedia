import { useState } from 'react'
import { CheckCircle2, Loader2, Send } from 'lucide-react'
import { fillTemplate } from '../../data/siteCustomization'
import { useSiteData } from '../../context/SiteDataContext'
import Button from '../ui/Button'

const initialForm = { nama: '', whatsapp: '', subjek: '', pesan: '' }

function validate(values) {
  const errors = {}
  if (values.nama.trim().length < 2) errors.nama = 'Nama minimal 2 karakter.'
  const rawWa = values.whatsapp.trim()
  const waDigits = rawWa.replace(/\D/g, '')
  if (!rawWa || /[^0-9+\s()-]/.test(rawWa) || waDigits.length < 9 || waDigits.length > 15) {
    errors.whatsapp = 'Masukkan nomor WhatsApp yang valid (contoh: 0812-3456-7890).'
  }
  if (values.subjek.trim().length < 3) errors.subjek = 'Subjek minimal 3 karakter.'
  if (values.pesan.trim().length < 10) errors.pesan = 'Pesan minimal 10 karakter.'
  return errors
}

export default function ContactForm() {
  const { submitContact, customization, fillTokens } = useSiteData()
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [submitError, setSubmitError] = useState('')
  const [status, setStatus] = useState('idle')
  const [firstName, setFirstName] = useState('')

  const formCfg = customization.pages.contact.form
  const badgeText = fillTokens(formCfg.badge)
  const successBadgeText = fillTokens(formCfg.successBadge)

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }))
    if (errors[field]) setErrors((current) => ({ ...current, [field]: undefined }))
    if (submitError) setSubmitError('')
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validate(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) return

    setStatus('sending')
    setSubmitError('')
    try {
      await submitContact(form)
      setFirstName(form.nama.trim().split(' ')[0])
      setStatus('success')
      setForm(initialForm)
    } catch (err) {
      setStatus('idle')
      setSubmitError(
        err instanceof Error
          ? err.message
          : 'Gagal mengirim pesan. Silakan hubungi tim kami melalui WhatsApp atau telepon.',
      )
    }
  }

  if (status === 'success') {
    return (
      <div className="card-lux relative flex min-h-[480px] flex-col items-center justify-center overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent p-8 text-center">
        <div
          className="pointer-events-none absolute top-1/3 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-positive/10 blur-3xl"
          aria-hidden="true"
        />
        <span className="relative grid h-16 w-16 place-items-center rounded-full border border-positive-border bg-positive-soft text-positive">
          <span className="absolute inset-0 animate-ping rounded-full border border-positive-border [animation-duration:3s]" />
          <CheckCircle2 className="h-7 w-7" strokeWidth={1.4} aria-hidden="true" />
        </span>
        <h3 className="mt-6 font-serif text-[1.9rem] leading-tight text-fg">
          {fillTokens(fillTemplate(formCfg.successTitle, { firstName }))}
        </h3>
        <p className="mt-3 max-w-sm text-[14px] leading-relaxed text-fg-muted">
          {fillTokens(formCfg.successBody)}
        </p>
        {successBadgeText ? (
          <p className="mt-4 font-mono text-[11px] font-medium tracking-[0.08em] text-positive uppercase">
            {successBadgeText}
          </p>
        ) : null}
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="mt-7"
          onClick={() => setStatus('idle')}
        >
          {fillTokens(formCfg.successResetLabel)}
        </Button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="card-lux relative overflow-hidden rounded-2xl border-t-2 border-t-card-top-accent p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-accent-ink uppercase">
            {fillTokens(formCfg.eyebrow)}
          </p>
          <h2 className="mt-2.5 font-serif text-[1.75rem] leading-tight text-fg sm:text-[2rem]">
            {fillTokens(formCfg.title)}
          </h2>
        </div>
        {badgeText ? (
          <span className="rounded-full border border-secondary-border bg-secondary-soft px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.08em] text-secondary-ink uppercase">
            {badgeText}
          </span>
        ) : null}
      </div>

      {submitError ? (
        <div
          role="alert"
          className="mt-5 rounded-xl border border-danger-border bg-danger-soft px-4 py-3 text-[12px] text-danger"
        >
          {submitError}
        </div>
      ) : null}

      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-nama" className="label-lux">
            Nama Lengkap
          </label>
          <input
            id="contact-nama"
            type="text"
            value={form.nama}
            onChange={updateField('nama')}
            placeholder="Nama Anda"
            autoComplete="name"
            aria-invalid={Boolean(errors.nama)}
            aria-describedby={errors.nama ? 'error-nama' : undefined}
            className={`input-lux ${errors.nama ? 'border-danger' : ''}`}
          />
          {errors.nama ? (
            <p id="error-nama" className="mt-1.5 text-[12px] text-danger">
              {errors.nama}
            </p>
          ) : null}
        </div>

        <div>
          <label htmlFor="contact-whatsapp" className="label-lux">
            Nomor WhatsApp
          </label>
          <input
            id="contact-whatsapp"
            type="tel"
            inputMode="tel"
            value={form.whatsapp}
            onChange={updateField('whatsapp')}
            placeholder="Contoh: 0812-3456-7890"
            autoComplete="tel"
            aria-invalid={Boolean(errors.whatsapp)}
            aria-describedby={errors.whatsapp ? 'error-whatsapp' : undefined}
            className={`input-lux ${errors.whatsapp ? 'border-danger' : ''}`}
          />
          {errors.whatsapp ? (
            <p id="error-whatsapp" className="mt-1.5 text-[12px] text-danger">
              {errors.whatsapp}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="contact-subjek" className="label-lux">
          Subjek
        </label>
        <input
          id="contact-subjek"
          type="text"
          value={form.subjek}
          onChange={updateField('subjek')}
          placeholder="Contoh: Konsultasi pembelian emas batangan"
          aria-invalid={Boolean(errors.subjek)}
          aria-describedby={errors.subjek ? 'error-subjek' : undefined}
          className={`input-lux ${errors.subjek ? 'border-danger' : ''}`}
        />
        {errors.subjek ? (
          <p id="error-subjek" className="mt-1.5 text-[12px] text-danger">
            {errors.subjek}
          </p>
        ) : null}
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between">
          <label htmlFor="contact-pesan" className="label-lux">
            Pesan
          </label>
          <span className="text-[11px] text-fg-muted">{form.pesan.length}/500</span>
        </div>
        <textarea
          id="contact-pesan"
          rows={5}
          maxLength={500}
          value={form.pesan}
          onChange={updateField('pesan')}
          placeholder="Ceritakan kebutuhan atau pertanyaan Anda..."
          aria-invalid={Boolean(errors.pesan)}
          aria-describedby={errors.pesan ? 'error-pesan' : undefined}
          className={`input-lux resize-none ${errors.pesan ? 'border-danger' : ''}`}
        />
        {errors.pesan ? (
          <p id="error-pesan" className="mt-1.5 text-[12px] text-danger">
            {errors.pesan}
          </p>
        ) : null}
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-[300px] text-[11.5px] leading-relaxed text-fg-muted">
          {fillTokens(formCfg.consentText)}
        </p>
        <Button
          type="submit"
          disabled={status === 'sending'}
          className="shrink-0"
          icon={status === 'sending' ? Loader2 : Send}
        >
          {status === 'sending' ? 'Mengirim...' : fillTokens(formCfg.submitLabel)}
        </Button>
      </div>
    </form>
  )
}
