import { useState } from 'react'
import { motion } from 'framer-motion'
import { businessDetails } from '../lib/businessDetails'
import { useLocale } from '../lib/useLocale'

const initialFormState = {
  name: '',
  email: '',
  message: ''
}

const localizedContent = {
  en: {
    eyebrow: 'Quick Contact',
    title: 'Have a question?',
    ctaLabel: 'Have a Question?',
    description:
      'Send us your question and our team will get back to you as soon as possible with clear next steps.',
    note: 'Prefer something faster? Call or message us on WhatsApp for a quick reply.',
    formTitle: 'Send a message',
    nameLabel: 'Name',
    namePlaceholder: 'Your name',
    emailLabel: 'Email',
    emailPlaceholder: 'name@example.com',
    messageLabel: 'Message',
    messagePlaceholder: 'Tell us about your car, the issue, or what you would like to know.',
    quickQuestionsTitle: 'Quick questions',
    quickQuestions: ['Brake issue', 'Service price', 'Engine light', 'Available appointment'],
    submitLabel: 'Send Question',
    submittingLabel: 'Sending...',
    successMessage: 'Thanks, your question has been sent successfully.',
    genericError: 'Unable to send your question right now.',
    directTitle: 'Direct contact',
    supportTitle: "We're here to help",
    callOrChatLabel: 'Call or chat directly with us.',
    whatsAppLabel: 'WhatsApp',
    expectedReply: 'Usually same-day during opening hours.',
    errors: {
      nameRequired: 'Name is required.',
      emailRequired: 'Email is required.',
      invalidEmail: 'Please enter a valid email address.',
      messageRequired: 'Message is required.'
    }
  },
  sv: {
    eyebrow: 'Snabb kontakt',
    title: 'Har du en fråga?',
    ctaLabel: 'Har du en fråga?',
    description:
      'Skicka din fråga så återkommer vårt team så snart som möjligt med tydliga nästa steg.',
    note: 'Vill du ha snabbare svar? Ring oss eller skriv på WhatsApp.',
    formTitle: 'Skicka ett meddelande',
    nameLabel: 'Namn',
    namePlaceholder: 'Ditt namn',
    emailLabel: 'E-post',
    emailPlaceholder: 'namn@exempel.se',
    messageLabel: 'Meddelande',
    messagePlaceholder: 'Berätta om bilen, problemet eller vad du vill veta.',
    quickQuestionsTitle: 'Snabbfrågor',
    quickQuestions: ['Bromsproblem', 'Servicepris', 'Motorlampa', 'Ledig tid'],
    submitLabel: 'Skicka fråga',
    submittingLabel: 'Skickar...',
    successMessage: 'Tack, din fråga har skickats.',
    genericError: 'Det gick inte att skicka din fråga just nu.',
    directTitle: 'Direktkontakt',
    supportTitle: 'Vi finns här för att hjälpa',
    callOrChatLabel: 'Ring eller chatta direkt med oss.',
    whatsAppLabel: 'WhatsApp',
    expectedReply: 'Vanligtvis samma dag under öppettider.',
    errors: {
      nameRequired: 'Namn krävs.',
      emailRequired: 'E-post krävs.',
      invalidEmail: 'Ange en giltig e-postadress.',
      messageRequired: 'Meddelande krävs.'
    }
  },
  ar: {
    eyebrow: 'تواصل سريع',
    title: 'هل لديك سؤال؟',
    ctaLabel: 'هل لديك سؤال؟',
    description: 'أرسل سؤالك وسيرد عليك فريقنا في أقرب وقت ممكن بخطوات واضحة ومباشرة.',
    note: 'إذا كنت تريد ردًا أسرع، اتصل بنا أو راسلنا عبر واتساب.',
    formTitle: 'أرسل رسالة',
    nameLabel: 'الاسم',
    namePlaceholder: 'اسمك',
    emailLabel: 'البريد الإلكتروني',
    emailPlaceholder: 'name@example.com',
    messageLabel: 'الرسالة',
    messagePlaceholder: 'أخبرنا عن السيارة أو المشكلة أو ما الذي تريد معرفته.',
    quickQuestionsTitle: 'أسئلة سريعة',
    quickQuestions: ['مشكلة فرامل', 'سعر الخدمة', 'لمبة المحرك', 'موعد متاح'],
    submitLabel: 'إرسال السؤال',
    submittingLabel: 'جارٍ الإرسال...',
    successMessage: 'شكرًا، تم إرسال سؤالك بنجاح.',
    genericError: 'تعذر إرسال سؤالك الآن.',
    directTitle: 'تواصل مباشر',
    supportTitle: 'نحن هنا للمساعدة',
    callOrChatLabel: 'اتصل بنا أو تحدث معنا مباشرة.',
    whatsAppLabel: 'واتساب',
    expectedReply: 'غالبًا في نفس اليوم خلال ساعات العمل.',
    errors: {
      nameRequired: 'الاسم مطلوب.',
      emailRequired: 'البريد الإلكتروني مطلوب.',
      invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
      messageRequired: 'الرسالة مطلوبة.'
    }
  },
  de: {
    eyebrow: 'Schneller Kontakt',
    title: 'Haben Sie eine Frage?',
    ctaLabel: 'Haben Sie eine Frage?',
    description:
      'Senden Sie uns Ihre Frage und unser Team meldet sich schnell mit klaren naechsten Schritten zurueck.',
    note: 'Wenn es schneller gehen soll, rufen Sie uns an oder schreiben Sie uns bei WhatsApp.',
    formTitle: 'Nachricht senden',
    nameLabel: 'Name',
    namePlaceholder: 'Ihr Name',
    emailLabel: 'E-Mail',
    emailPlaceholder: 'name@beispiel.de',
    messageLabel: 'Nachricht',
    messagePlaceholder: 'Beschreiben Sie Ihr Auto, das Problem oder Ihre Frage.',
    quickQuestionsTitle: 'Schnellfragen',
    quickQuestions: ['Bremsproblem', 'Servicepreis', 'Motorleuchte', 'Freier Termin'],
    submitLabel: 'Frage senden',
    submittingLabel: 'Wird gesendet...',
    successMessage: 'Danke, Ihre Frage wurde erfolgreich gesendet.',
    genericError: 'Ihre Frage konnte gerade nicht gesendet werden.',
    directTitle: 'Direkter Kontakt',
    supportTitle: 'Wir sind fuer Sie da',
    callOrChatLabel: 'Rufen Sie uns an oder schreiben Sie uns direkt.',
    whatsAppLabel: 'WhatsApp',
    expectedReply: 'Meist noch am selben Tag waehrend der Oeffnungszeiten.',
    errors: {
      nameRequired: 'Name ist erforderlich.',
      emailRequired: 'E-Mail ist erforderlich.',
      invalidEmail: 'Bitte geben Sie eine gueltige E-Mail-Adresse ein.',
      messageRequired: 'Nachricht ist erforderlich.'
    }
  }
}

export default function ContactSection() {
  const { copy, locale } = useLocale()
  const content = localizedContent[locale] || localizedContent.en
  const [formData, setFormData] = useState(initialFormState)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitState, setSubmitState] = useState({ type: 'idle', message: '' })

  function handleFieldChange(event) {
    const { name, value } = event.target

    setFormData(previous => ({
      ...previous,
      [name]: value
    }))
  }

  function handleQuickQuestion(question) {
    setFormData(previous => ({
      ...previous,
      message: previous.message
        ? previous.message.includes(question)
          ? previous.message
          : `${previous.message}\n${question}`
        : question
    }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setIsSubmitting(true)
    setSubmitState({ type: 'idle', message: '' })

    try {
      const response = await fetch('/api/contact-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(content.errors[data.code] || data.message || content.genericError)
      }

      setFormData(initialFormState)
      setSubmitState({
        type: 'success',
        message: content.successMessage
      })
    } catch (error) {
      setSubmitState({
        type: 'error',
        message: error.message || content.genericError
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="contact"
      className="relative mt-20 overflow-hidden rounded-[32px] border border-white/10 bg-[linear-gradient(145deg,rgba(18,18,21,0.98),rgba(8,8,10,0.94))] p-6 shadow-soft-metal md:p-8 lg:p-10"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent" />
      <div className="absolute -right-20 top-12 h-52 w-52 rounded-full bg-accent/10 blur-3xl" />
      <div className="absolute -left-12 bottom-0 h-44 w-44 rounded-full bg-white/5 blur-3xl" />

      <div className="relative grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10">
        <div className="flex flex-col justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.34em] text-accent/80">
              {content.eyebrow}
            </p>
            <h2 className="mt-4 text-4xl font-bold tracking-tight text-white md:text-5xl">
              {content.title}
            </h2>
            <p className="mt-4 max-w-xl text-base leading-7 text-white/72 md:text-lg">
              {content.description}
            </p>
            <p className="mt-4 max-w-lg text-sm leading-6 text-white/52">{content.note}</p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <article className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.28em] text-white/40">{copy.common.business}</p>
              <p className="mt-3 text-lg font-semibold text-white">{businessDetails.name}</p>
              <a
                href={businessDetails.emailHref}
                className="mt-2 inline-flex break-all text-sm font-medium text-accent transition-opacity hover:opacity-80"
              >
                {businessDetails.email}
              </a>
              <p className="mt-2 text-sm text-white/55">{content.expectedReply}</p>
            </article>

            <article className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.28em] text-white/40">{copy.common.address}</p>
              <p className="mt-3 text-base leading-7 text-white/78">{businessDetails.address}</p>
            </article>

            <article className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.28em] text-white/40">{copy.common.phoneLabel}</p>
              <a
                href={businessDetails.phoneHref}
                className="mt-3 inline-flex text-lg font-semibold text-accent transition-opacity hover:opacity-80"
              >
                {businessDetails.phoneDisplay}
              </a>
              <p className="mt-2 text-sm text-white/55">{businessDetails.phoneInternational}</p>
            </article>

            <article className="rounded-[24px] border border-white/10 bg-white/[0.03] p-5 backdrop-blur-sm">
              <p className="text-xs uppercase tracking-[0.28em] text-white/40">{content.directTitle}</p>
              <a
                href={businessDetails.whatsAppHref}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-sm font-semibold text-accent transition hover:bg-accent/15"
              >
                {content.whatsAppLabel}
              </a>
              <p className="mt-2 text-sm text-white/55">{content.callOrChatLabel}</p>
            </article>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="rounded-[28px] border border-white/10 bg-black/40 p-5 backdrop-blur md:p-7"
        >
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-white/40">{content.formTitle}</p>
              <h3 className="mt-3 text-2xl font-bold text-white md:text-3xl">{content.supportTitle}</h3>
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-accent">
              Elite Auto Center
            </div>
          </div>

          <div className="mt-6">
            <p className="text-sm font-medium text-white/72">{content.quickQuestionsTitle}</p>
            <div className="mt-3 flex flex-wrap gap-3">
              {content.quickQuestions.map(question => (
                <button
                  key={question}
                  type="button"
                  onClick={() => handleQuickQuestion(question)}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/78 transition hover:border-accent/40 hover:text-white"
                >
                  {question}
                </button>
              ))}
            </div>
          </div>

          <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
            <div className="grid gap-4 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm text-white/68">{content.nameLabel}</span>
                <input
                  type="text"
                  name="name"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={handleFieldChange}
                  placeholder={content.namePlaceholder}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/28 focus:border-accent"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm text-white/68">{content.emailLabel}</span>
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  dir="ltr"
                  required
                  value={formData.email}
                  onChange={handleFieldChange}
                  placeholder={content.emailPlaceholder}
                  className="w-full rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/28 focus:border-accent"
                />
              </label>
            </div>

            <label className="block">
              <span className="mb-2 block text-sm text-white/68">{content.messageLabel}</span>
              <textarea
                name="message"
                rows="6"
                required
                value={formData.message}
                onChange={handleFieldChange}
                placeholder={content.messagePlaceholder}
                className="w-full rounded-[24px] border border-white/10 bg-white/[0.04] px-4 py-3 text-white outline-none transition placeholder:text-white/28 focus:border-accent"
              />
            </label>

            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-accent flex-1 focus-ring disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? content.submittingLabel : content.submitLabel}
              </button>

              <a
                href={businessDetails.whatsAppHref}
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost flex-1 border border-white/15 text-white focus-ring"
              >
                {content.whatsAppLabel}
              </a>
            </div>

            {submitState.type !== 'idle' ? (
              <div
                aria-live="polite"
                className={`rounded-[24px] border px-4 py-3 text-sm ${
                  submitState.type === 'success'
                    ? 'border-[rgba(255,90,0,0.35)] bg-[rgba(255,90,0,0.12)] text-white/88'
                    : 'border-[rgba(239,68,68,0.35)] bg-[rgba(239,68,68,0.12)] text-red-100'
                }`}
              >
                {submitState.message}
              </div>
            ) : null}
          </form>
        </motion.div>
      </div>
    </section>
  )
}
