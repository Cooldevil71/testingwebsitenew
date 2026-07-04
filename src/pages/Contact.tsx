import { FormEvent, useState } from 'react'
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react'
import { Container, PageHero } from '../components/UI'
import { SEO } from '../components/SEO'
import { siteConfig } from '../config/site'

type FormData = {
  name: string; company: string; email: string; website: string; industry: string; improvement: string; repetitive: string; tools: string; projectType: string; budget: string; contactMethod: string
}
const initialData: FormData = { name: '', company: '', email: '', website: '', industry: '', improvement: '', repetitive: '', tools: '', projectType: '', budget: '', contactMethod: '' }

type Errors = Partial<Record<keyof FormData, string>>

function validate(data: FormData): Errors {
  const errors: Errors = {}
  if (!data.name.trim()) errors.name = 'Please enter your name.'
  if (!data.email.trim()) errors.email = 'Please enter your work email.'
  else if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.email = 'Enter a valid email address.'
  if (!data.improvement.trim()) errors.improvement = 'Tell us what you want to improve.'
  if (!data.projectType) errors.projectType = 'Choose the closest project type.'
  return errors
}

export default function Contact() {
  const [data, setData] = useState(initialData)
  const [errors, setErrors] = useState<Errors>({})
  const [notice, setNotice] = useState(false)

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((current) => ({ ...current, [key]: value }))
    if (errors[key]) setErrors((current) => ({ ...current, [key]: undefined }))
    setNotice(false)
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const nextErrors = validate(data)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) {
      const firstKey = Object.keys(nextErrors)[0] as keyof FormData
      document.getElementById(firstKey)?.focus()
      return
    }
    if (!siteConfig.contact.formEndpoint) setNotice(true)
  }

  return (
    <>
      <SEO title="Contact Zenvora Labs" description="Tell Zenvora Labs what process, workflow, AI agent, portal, or custom software system you want to improve." path="/contact" />
      <PageHero eyebrow="Start a conversation" title="Tell Us What You Want to Improve." text="The best starting point is the work that feels repetitive, slow, disconnected, or difficult to manage.">
        <div className="contact-hero-card"><Mail aria-hidden="true" /><strong>Describe the work, not the technology.</strong><p>You do not need to know whether the answer is an agent, automation, or custom software.</p></div>
      </PageHero>

      <section className="section section--contact"><Container><div className="contact-layout"><aside className="contact-aside"><span className="eyebrow">A useful first conversation</span><h2>Start With the Process.</h2><p>Tell us what happens today, where work slows down, and what a better outcome would look like.</p><div className="contact-points">{['No need to prepare a technical specification', 'We will not pretend an unconnected form sent an email', 'Your answers help frame the operating problem'].map((item) => <span key={item}><CheckCircle2 aria-hidden="true" size={16} />{item}</span>)}</div><div className="privacy-note"><ShieldCheck aria-hidden="true" size={18} /><p>Do not include passwords, secrets, or sensitive personal data in this initial form.</p></div></aside>
        <form className="contact-form" onSubmit={submit} noValidate>
          <div className="form-grid">
            <Field label="Name" id="name" required error={errors.name}><input id="name" value={data.name} onChange={(e) => update('name', e.target.value)} autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} /></Field>
            <Field label="Company" id="company"><input id="company" value={data.company} onChange={(e) => update('company', e.target.value)} autoComplete="organization" /></Field>
            <Field label="Work Email" id="email" required error={errors.email}><input id="email" type="email" value={data.email} onChange={(e) => update('email', e.target.value)} autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} /></Field>
            <Field label="Website" id="website"><input id="website" type="url" value={data.website} onChange={(e) => update('website', e.target.value)} placeholder="https://" autoComplete="url" /></Field>
            <Field label="Industry" id="industry"><select id="industry" value={data.industry} onChange={(e) => update('industry', e.target.value)}><option value="">Select industry</option><option>Education & Training</option><option>E-commerce</option><option>Professional Services</option><option>Real Estate</option><option>Other</option></select></Field>
            <Field label="Project type" id="projectType" required error={errors.projectType}><select id="projectType" value={data.projectType} onChange={(e) => update('projectType', e.target.value)} aria-invalid={!!errors.projectType} aria-describedby={errors.projectType ? 'projectType-error' : undefined}><option value="">Select project type</option>{['AI Agent', 'AI Automation', 'Custom Software', 'Website or Portal', 'Learning Platform', 'Not Sure Yet'].map((item) => <option key={item}>{item}</option>)}</select></Field>
          </div>
          <Field label="What are you trying to improve?" id="improvement" required error={errors.improvement}><textarea id="improvement" rows={4} value={data.improvement} onChange={(e) => update('improvement', e.target.value)} aria-invalid={!!errors.improvement} aria-describedby={errors.improvement ? 'improvement-error' : undefined} /></Field>
          <Field label="What process feels repetitive or difficult?" id="repetitive"><textarea id="repetitive" rows={4} value={data.repetitive} onChange={(e) => update('repetitive', e.target.value)} /></Field>
          <Field label="Current tools" id="tools" hint="Examples: spreadsheets, email, CRM, SharePoint, Moodle, internal systems"><input id="tools" value={data.tools} onChange={(e) => update('tools', e.target.value)} /></Field>
          <div className="form-grid">
            <Field label="Budget range" id="budget"><select id="budget" value={data.budget} onChange={(e) => update('budget', e.target.value)}><option value="">Prefer not to say yet</option><option>Exploring a small focused system</option><option>Planning a medium business system</option><option>Planning a larger multi-stage project</option><option>Need help defining scope first</option></select></Field>
            <Field label="Preferred contact method" id="contactMethod"><select id="contactMethod" value={data.contactMethod} onChange={(e) => update('contactMethod', e.target.value)}><option value="">Choose preference</option><option>Email</option><option>Video call</option><option>No preference</option></select></Field>
          </div>
          {notice && <div className="form-dev-notice" role="status"><strong>Form validated successfully.</strong><p>This first version has no backend integration, so no message has been sent. The form is ready to connect to a real endpoint through the central site configuration.</p></div>}
          <button className="button button--primary form-submit" type="submit">Review My Enquiry <span aria-hidden="true">→</span></button>
        </form>
      </div></Container></section>
    </>
  )
}

function Field({ label, id, required, error, hint, children }: { label: string; id: string; required?: boolean; error?: string; hint?: string; children: React.ReactNode }) {
  return <div className={`form-field ${error ? 'has-error' : ''}`}><label htmlFor={id}>{label}{required && <span aria-hidden="true"> *</span>}</label>{hint && <small>{hint}</small>}{children}{error && <span className="field-error" id={`${id}-error`}>{error}</span>}</div>
}
