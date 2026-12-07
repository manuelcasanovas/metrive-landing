import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CircleCheck, Headset, LogIn, Phone, Send } from 'lucide-react'
import {
  CLIENT_ACCESS_URL,
  CONSUMER_LINE,
  CONTACT_EMAIL,
  DEPARTMENTS,
  PLANTS,
  type Department,
} from '../../data/empresa'
import { SectionHeading } from '../SectionHeading'

type FieldName = 'nombre' | 'email' | 'telefono' | 'departamento' | 'mensaje'
type FormValues = Record<FieldName, string>
type FormErrors = Partial<Record<FieldName, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const FIELD_ORDER: FieldName[] = ['nombre', 'email', 'telefono', 'departamento', 'mensaje']

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {}
  if (values.nombre.trim().length < 2) errors.nombre = 'Ingresá tu nombre y apellido.'
  if (!EMAIL_RE.test(values.email.trim())) errors.email = 'Ingresá un email válido, por ejemplo nombre@dominio.com.'
  if (values.telefono.trim() && !/^[\d\s()+-]{6,}$/.test(values.telefono.trim()))
    errors.telefono = 'Usá solo números, espacios, guiones o el signo +.'
  if (!DEPARTMENTS.includes(values.departamento as Department))
    errors.departamento = 'Elegí el área a la que querés escribir.'
  if (values.mensaje.trim().length < 10) errors.mensaje = 'Contanos un poco más (mínimo 10 caracteres).'
  return errors
}

const inputBase =
  'mt-1.5 block w-full rounded-xl border bg-white px-4 py-3 text-base text-carbon placeholder:text-stone-400 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-orange-500/15 sm:text-sm'

export function ContactSection() {
  const [searchParams] = useSearchParams()
  const presetDept = searchParams.get('depto')
  const formId = useId()
  const formRef = useRef<HTMLFormElement>(null)

  const [values, setValues] = useState<FormValues>({
    nombre: '',
    email: '',
    telefono: '',
    departamento: '',
    mensaje: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>({})
  const [sent, setSent] = useState(false)

  useEffect(() => {
    if (presetDept && DEPARTMENTS.includes(presetDept as Department)) {
      setValues((v) => ({ ...v, departamento: presetDept }))
    }
  }, [presetDept])

  function handleChange(e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    const name = e.target.name as FieldName
    const next = { ...values, [name]: e.target.value }
    setValues(next)
    setSent(false)
    if (touched[name]) setErrors(validate(next))
  }

  function handleBlur(name: FieldName) {
    setTouched((t) => ({ ...t, [name]: true }))
    setErrors(validate(values))
  }

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const nextErrors = validate(values)
    setErrors(nextErrors)
    setTouched({ nombre: true, email: true, telefono: true, departamento: true, mensaje: true })

    const firstInvalid = FIELD_ORDER.find((f) => nextErrors[f])
    if (firstInvalid) {
      formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus()
      return
    }

    const subject = `[${values.departamento}] Consulta web — ${values.nombre.trim()}`
    const body = [
      `Nombre: ${values.nombre.trim()}`,
      `Email: ${values.email.trim()}`,
      values.telefono.trim() ? `Teléfono: ${values.telefono.trim()}` : null,
      `Departamento: ${values.departamento}`,
      '',
      values.mensaje.trim(),
    ]
      .filter((l) => l !== null)
      .join('\n')

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  function fieldError(name: FieldName) {
    return touched[name] ? errors[name] : undefined
  }

  function inputProps(name: FieldName) {
    const error = fieldError(name)
    return {
      id: `${formId}-${name}`,
      name,
      value: values[name],
      onChange: handleChange,
      onBlur: () => handleBlur(name),
      'aria-invalid': error ? true : undefined,
      'aria-describedby': error ? `${formId}-${name}-error` : undefined,
      className: `${inputBase} ${error ? 'border-red-500' : 'border-stone-300 focus-visible:border-metrive'}`,
    }
  }

  // Plain render helper (not a component) so inputs keep focus between renders.
  function renderField(name: FieldName, label: string, control: ReactNode, optional = false) {
    const error = fieldError(name)
    return (
      <div>
        <label htmlFor={`${formId}-${name}`} className="text-sm font-semibold text-carbon">
          {label}
          {optional && <span className="ml-1 font-normal text-carbon-soft">(opcional)</span>}
        </label>
        {control}
        {error && (
          <p id={`${formId}-${name}-error`} className="mt-1.5 text-xs font-medium text-red-700">
            {error}
          </p>
        )}
      </div>
    )
  }

  return (
    <section
      id="contacto"
      aria-labelledby="contacto-title"
      className="scroll-mt-24 px-6 py-24 sm:px-10 sm:py-32"
    >
      <div className="mx-auto max-w-[1200px]">
        <SectionHeading
          id="contacto-title"
          eyebrow="Contacto institucional"
          title="Hablemos de tu próxima producción."
          description="Escribinos y el área correspondiente te responde a la brevedad."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
          <form
            ref={formRef}
            onSubmit={handleSubmit}
            noValidate
            className="rounded-[28px] border border-stone-200/90 bg-white p-6 shadow-[0_16px_40px_rgba(28,25,23,0.06)] sm:p-10"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              {renderField(
                'nombre',
                'Nombre y apellido',
                <input {...inputProps('nombre')} type="text" autoComplete="name" />,
              )}
              {renderField(
                'email',
                'Email',
                <input
                  {...inputProps('email')}
                  type="email"
                  autoComplete="email"
                  inputMode="email"
                  spellCheck={false}
                />,
              )}
              {renderField(
                'telefono',
                'Teléfono',
                <input {...inputProps('telefono')} type="tel" autoComplete="tel" inputMode="tel" />,
                true,
              )}
              {renderField(
                'departamento',
                'Departamento',
                <select {...inputProps('departamento')}>
                  <option value="" disabled>
                    Elegí un área…
                  </option>
                  {DEPARTMENTS.map((d) => (
                    <option key={d} value={d}>
                      {d}
                    </option>
                  ))}
                </select>,
              )}
              <div className="sm:col-span-2">
                {renderField('mensaje', 'Mensaje', <textarea {...inputProps('mensaje')} rows={5} />)}
              </div>
            </div>

            <div className="mt-8 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p aria-live="polite" className="text-sm text-carbon-soft">
                {sent && (
                  <span className="inline-flex items-center gap-1.5 font-medium text-green-800">
                    <CircleCheck className="h-4 w-4" aria-hidden="true" />
                    Abrimos tu cliente de correo con el mensaje listo para enviar.
                  </span>
                )}
              </p>
              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-metrive-ink px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(249,115,22,0.28)] transition-colors hover:bg-orange-800"
              >
                Enviar consulta
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </form>

          <aside className="flex flex-col gap-4" aria-label="Otros canales de contacto">
            <a
              href={CONSUMER_LINE.href}
              className="group rounded-[24px] bg-carbon p-7 text-white transition-transform hover:-translate-y-0.5"
            >
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
                <Headset className="h-4 w-4" aria-hidden="true" />
                Atención al consumidor
              </span>
              <span className="mt-3 block font-display text-3xl font-black tracking-tight">
                {CONSUMER_LINE.label}
              </span>
              <span className="mt-1 block text-sm text-stone-300">Llamada gratuita</span>
            </a>

            <div className="rounded-[24px] border border-stone-200/90 bg-white p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-carbon-soft">
                Teléfonos de planta
              </p>
              <ul className="mt-4 space-y-4">
                {PLANTS.map((p) => (
                  <li key={p.id}>
                    <p className="text-sm font-semibold text-carbon">{p.address}</p>
                    <a
                      href={p.phone.href}
                      className="mt-0.5 inline-flex min-h-11 items-center gap-1.5 text-sm md:min-h-0 text-carbon-soft hover:text-metrive-ink"
                    >
                      <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                      {p.phone.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <a
              href={CLIENT_ACCESS_URL}
              className="inline-flex items-center justify-between rounded-[24px] border border-carbon/15 bg-crema px-7 py-5 text-sm font-semibold text-carbon transition-colors hover:border-metrive"
            >
              Acceso Clientes
              <LogIn className="h-4 w-4 text-metrive-ink" aria-hidden="true" />
            </a>
          </aside>
        </div>
      </div>
    </section>
  )
}
