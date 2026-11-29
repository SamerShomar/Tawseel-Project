import { useEffect, useState } from 'react'
import { Link, Navigate, useNavigate, useSearchParams } from 'react-router'
import { Bike, ChefHat, UserRound } from 'lucide-react'
import { Alert } from '@/components/ui/Alert'
import { Field } from '@/components/ui/Field'
import { useAuth } from '@/context/AuthContext'
import { scrollToTop } from '@/hooks/useLenis'
import { AuthCard, AuthLink } from './AuthCard'
import { homeFor, ROLE_LABEL } from '@/lib/format'

const ROLES = [
  { value: 'CUSTOMER', icon: UserRound, label: 'زبون', hint: 'بدي أطلب أكل' },
  { value: 'RESTAURANT_OWNER', icon: ChefHat, label: 'صاحب مطعم', hint: 'بدي أستقبل طلبات' },
  { value: 'DRIVER', icon: Bike, label: 'سائق توصيل', hint: 'بدي أوصّل طلبات' },
]

/** Links like "سجّل مطعمك" and "اشتغل سائق" open this page with ?role=owner or ?role=driver. */
const ROLE_PARAM = { owner: 'RESTAURANT_OWNER', driver: 'DRIVER' }

export default function RegisterPage() {
  const { user, register } = useAuth()
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const wanted = ROLE_PARAM[params.get('role')]
  const [form, setForm] = useState({ role: wanted || 'CUSTOMER', name: '', email: '', phone: '', password: '', restaurantName: '' })
  const [errors, setErrors] = useState({})
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  // Following "سجّل مطعمك" / "اشتغل سائق" while already on this page only changes ?role=, so the page stays
  // mounted: pick the new kind of account, and go back to the top where the form is.
  const [shownFor, setShownFor] = useState(wanted)
  if (shownFor !== wanted) {
    setShownFor(wanted)
    setForm((f) => ({ ...f, role: wanted || 'CUSTOMER' }))
  }
  useEffect(() => {
    scrollToTop()
  }, [wanted])

  if (user && !submitting) {
    // Signed in with another kind of account (e.g. a customer tapping "سجّل مطعمك"): a restaurant or a driver
    // needs its own account, so offer to sign out and fill in the form with that kind already chosen.
    if (wanted && user.role !== wanted) return <NeedsNewAccount user={user} wanted={wanted} />
    // Already that kind of account: straight to its pages.
    if (wanted) return <Navigate to={homeFor(user)} replace />
  }
  if (user) return <Navigate to={user.role === 'RESTAURANT_OWNER' ? '/dashboard/settings' : homeFor(user)} replace state={{ welcome: true }} />

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }))
  const isOwner = form.role === 'RESTAURANT_OWNER'

  const submit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')
    setErrors({})
    try {
      const { restaurantName, phone, ...rest } = form
      const u = await register({ ...rest, ...(phone && { phone }), ...(isOwner && { restaurantName }) })
      navigate(isOwner ? '/dashboard/settings' : homeFor(u), { replace: true, state: { welcome: true } })
    } catch (err) {
      setError(err.message)
      setErrors(err.fieldErrors || {})
      setSubmitting(false)
    }
  }

  return (
    <AuthCard
      title="إنشاء حساب"
      footer={
        <>
          عندك حساب؟ <AuthLink to="/login">سجّل الدخول</AuthLink>
        </>
      }
    >
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <fieldset className="grid grid-cols-3 gap-2 sm:gap-3">
          <legend className="mb-2 text-[14px] font-medium text-stone-700">نوع الحساب</legend>
          {ROLES.map((r) => (
            <label
              key={r.value}
              className={`flex cursor-pointer flex-col items-center rounded-2xl p-2.5 text-center transition duration-300 has-focus-visible:outline-2 has-focus-visible:outline-accent sm:p-3 ${
                form.role === r.value ? 'bg-surface shadow-sm ring-2 ring-accent' : 'bg-surface/50 ring-1 ring-tint/5 hover:bg-surface/80'
              }`}
            >
              <input type="radio" name="role" value={r.value} checked={form.role === r.value} onChange={set('role')} className="sr-only" />
              <r.icon className={`size-7 transition ${form.role === r.value ? 'text-brand-700' : 'text-stone-500'}`} strokeWidth={1.5} aria-hidden />
              <span className="mt-1 block text-[14px] font-semibold">{r.label}</span>
              <span className="block text-[13px] text-stone-600">{r.hint}</span>
            </label>
          ))}
        </fieldset>

        <Alert>{error}</Alert>
        <Field label="الاسم الكامل" autoComplete="name" required value={form.name} onChange={set('name')} error={errors.name} />
        {isOwner && <Field label="اسم المطعم" required value={form.restaurantName} onChange={set('restaurantName')} error={errors.restaurantName} />}
        <Field label="البريد الإلكتروني" type="email" dir="ltr" autoComplete="email" required value={form.email} onChange={set('email')} error={errors.email} />
        <Field label={form.role === 'DRIVER' ? 'رقم الهاتف' : 'رقم الهاتف (اختياري)'} type="tel" dir="ltr" autoComplete="tel" required={form.role === 'DRIVER'} value={form.phone} onChange={set('phone')} error={errors.phone} />
        {form.role === 'DRIVER' && <p className="-mt-2 text-[13px] text-stone-600">حساب السائق بيحتاج موافقة الإدارة قبل ما تشوف الطلبات.</p>}
        <Field label="كلمة المرور" type="password" dir="ltr" autoComplete="new-password" required minLength={8} value={form.password} onChange={set('password')} error={errors.password} placeholder="8 أحرف على الأقل" />
        <button className="btn-primary mt-2" disabled={submitting}>
          {submitting ? 'جاري إنشاء الحساب…' : 'إنشاء الحساب'}
        </button>
      </form>
    </AuthCard>
  )
}

/** Shown when a signed-in user follows "سجّل مطعمك" / "اشتغل سائق" with an account of another kind. */
function NeedsNewAccount({ user, wanted }) {
  const { logout } = useAuth()
  const owner = wanted === 'RESTAURANT_OWNER'
  return (
    <AuthCard title={owner ? 'سجّل مطعمك' : 'اشتغل سائق'} subtitle={owner ? 'استقبل الطلبات وأدِر قائمتك من لوحة وحدة.' : 'اختار الطلبات اللي بتناسبك، ووصّلها بوقتك.'}>
      <p className="text-center text-[15px] leading-relaxed text-stone-600">
        إنت داخل هلأ بحساب <b className="text-ink">{user.name}</b> ({ROLE_LABEL[user.role]}).
        <br />
        {owner ? 'المطعم' : 'السائق'} بيحتاج حساب خاص فيه بإيميل تاني.
      </p>
      <div className="mt-6 flex flex-col gap-3">
        <button type="button" className="btn-primary" onClick={logout}>
          تسجيل الخروج وإنشاء حساب {owner ? 'مطعم' : 'سائق'}
        </button>
        <Link to={homeFor(user)} className="btn-secondary">
          رجوع
        </Link>
      </div>
    </AuthCard>
  )
}
