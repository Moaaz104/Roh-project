/*
README — تشغيل المشروع (مبدئي)

1) أنشئ مشروع React جديد (Vite) ثم ضع هذا الملف كمكون App.jsx داخل src/:

  npm create vite@latest ruuh -- --template react
  cd ruuh
  npm install

2) ثبّت Tailwind CSS (اتباع دليل Tailwind + Vite):

  npm install -D tailwindcss postcss autoprefixer
  npx tailwindcss init -p

  ثم في tailwind.config.js اضف:
    content: ["./index.html","./src/**.{js,jsx,ts,tsx}"]

  وفي src/index.css ضع:
    @tailwind base;
    @tailwind components;
    @tailwind utilities;

  استورد index.css في main.jsx

3) ثبّت React Router:
  npm install react-router-dom

4) شغّل التطوير:
  npm run dev

هذا الملف هو مكوّن React كامل مع تقسم الصفحات والواجهات باستخدام Tailwind CSS.
*/

import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom'

// --- بيانات تجريبية مشتركة ---
const therapists = [
  { id: 1, name: 'د. مروة أحمد', title: 'أخصائية علاج سلوكي', slots: ['09:00', '11:00', '14:00'] },
  { id: 2, name: 'أ. كريم حسنين', title: 'معالج نفسي', slots: ['10:00', '13:00', '16:00'] }
]

const workshopsData = [
  { id: 1, title: 'ورشة التعبير عن المشاعر', date: '2025-08-20', seats: 12 },
  { id: 2, title: 'جلسة يوغا وتأمل', date: '2025-08-22', seats: 20 },
  { id: 3, title: 'ورشة فنون إبداعية', date: '2025-08-25', seats: 8 }
]

// --- Helper: Simple local storage hooks ---
function useLocalState(key, initial) {
  const [state, setState] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial }
  })
  React.useEffect(() => { localStorage.setItem(key, JSON.stringify(state)) }, [key, state])
  return [state, setState]
}

// --- Layout ---
function Layout({ children }) {
  return (
    <div className="min-h-screen bg-sky-50 text-slate-900">
      <Header />
      <main className="max-w-6xl mx-auto p-4">{children}</main>
      <Footer />
      <SOSButton />
    </div>
  )
}

function Header() {
  return (
    <header className="bg-white/70 backdrop-blur sticky top-0 z-20 border-b border-slate-100">
      <div className="max-w-6xl mx-auto flex items-center justify-between p-4 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-400 flex items-center justify-center text-white font-bold">روح</div>
          <div>
            <div className="font-extrabold">مدينة روح الروح</div>
            <div className="text-sm text-slate-500">منصة لإعادة التأهيل النفسي والجسدي</div>
          </div>
        </div>
        <nav className="flex gap-3 text-sm">
          <NavLink to="/">الرئيسية</NavLink>
          <NavLink to="/auth">دخول</NavLink>
          <NavLink to="/plan">الخطة العلاجية</NavLink>
          <NavLink to="/booking">حجز الجلسات</NavLink>
          <NavLink to="/daily">المتابعة اليومية</NavLink>
          <NavLink to="/workshops">الورش</NavLink>
          <NavLink to="/map">الخريطة</NavLink>
          <NavLink to="/profile">الملف</NavLink>
        </nav>
      </div>
    </header>
  )
}

function NavLink({ to, children }) {
  return (
    <Link to={to} className="text-slate-600 hover:text-sky-600 px-2 py-1 rounded">{children}</Link>
  )
}

function Footer() {
  return (
    <footer className="max-w-6xl mx-auto p-4 text-sm text-slate-500">© مدينة روح الروح — نموذج تعريفي</footer>
  )
}

function SOSButton() {
  const navigate = useNavigate();
  return (
    <div className="fixed left-4 bottom-4 z-50">
      <button onClick={() => navigate('/sos')} className="bg-red-600 text-white px-4 py-3 rounded-full shadow-lg font-bold">SOS</button>
    </div>
  )
}

// --- Pages ---
function Home() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      <div className="md:col-span-2 space-y-4">
        <div className="bg-white p-6 rounded-lg shadow"> 
          <h1 className="text-2xl font-bold">مرحبًا بك في مدينة روح الروح</h1>
          <p className="text-slate-600 mt-2">تطبيق يساعد المستخدمين داخل المدينة على الوصول للخدمات، متابعة الخطة العلاجية، وحجز الجلسات وورش العمل.</p>
          <div className="mt-4 flex gap-3">
            <Link to="/auth" className="bg-sky-600 text-white px-4 py-2 rounded">ابدأ الآن</Link>
            <Link to="/map" className="px-3 py-2 border rounded">عرض الخريطة</Link>
            <Link to="/booking" className="px-3 py-2 border rounded">حجز جلسة</Link>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="font-semibold">لماذا المدينة؟</h2>
          <p className="text-slate-600 mt-2">فِرق متعددة التخصصات، بيئة آمنة، وخطط علاجية مخصصة لكل مستخدم.</p>
        </div>

        <div className="bg-white p-6 rounded-lg shadow">
          <h2 className="font-semibold">الخدمات الأساسية</h2>
          <ul className="text-slate-600 mt-2 list-disc list-inside space-y-1">
            <li>حجز ومتابعة الجلسات</li>
            <li>خطة علاجية مكونة من مراحل</li>
            <li>تسجيل المزاج اليومي</li>
            <li>خريطة تفاعلية للأماكن</li>
          </ul>
        </div>
      </div>

      <aside className="space-y-4">
        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold">حساب تجريبي</h3>
          <p className="text-slate-600 text-sm mt-2">جرب الدخول كمستخدم تجريبي.</p>
          <div className="mt-3 flex gap-2">
            <DemoLoginButton role="patient" />
            <DemoLoginButton role="therapist" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-lg shadow">
          <h3 className="font-semibold">آخر الورش</h3>
          <ul className="text-slate-600 mt-2 space-y-1 text-sm">
            <li>ورشة التعبير عن المشاعر — 20 اغسطس</li>
            <li>جلسة يوغا — 22 اغسطس</li>
            <li>ورشة فنون — 25 اغسطس</li>
          </ul>
          <Link to="/workshops" className="mt-3 inline-block text-sky-600">عرض التقويم</Link>
        </div>
      </aside>
    </div>
  )
}

function DemoLoginButton({ role }) {
  const navigate = useNavigate();
  return (
    <button onClick={() => {
      const demo = { name: role === 'patient' ? 'مريض تجريبي' : 'معالج تجريبي', email: role + '@demo', role }
      localStorage.setItem('ruuh_user', JSON.stringify(demo));
      navigate('/profile');
    }} className="px-3 py-2 bg-slate-100 rounded">{role==='patient' ? 'مريض' : 'معالج'}</button>
  )
}

function Auth() {
  const [mode, setMode] = React.useState('login');
  const [user, setUser] = useLocalState('ruuh_user', null);
  const navigate = useNavigate();

  function handleSignup(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const u = { name: form.get('name') || 'مستخدم', email: form.get('email'), role: form.get('role') }
    setUser(u); navigate('/profile')
  }
  function handleLogin(e) {
    e.preventDefault();
    const form = new FormData(e.target);
    const u = { name: 'مستخدم تجريبي', email: form.get('email'), role: form.get('role') }
    setUser(u); navigate('/profile')
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="bg-white p-6 rounded shadow">
        <h2 className="font-bold">دخول / إنشاء حساب</h2>
        <p className="text-slate-600 mt-2">اختر نوع الحساب ثم سجل الدخول أو أنشئ حسابًا جديدًا.</p>
        <div className="mt-4 flex gap-2">
          <select name="role" form="loginForm" className="border rounded p-2">
            <option value="patient">مريض</option>
            <option value="therapist">معالج</option>
            <option value="companion">مرافق</option>
            <option value="visitor">زائر</option>
          </select>
          <button onClick={() => setMode('login')} className={`px-3 py-2 rounded ${mode==='login' ? 'bg-sky-600 text-white' : 'bg-slate-100'}`}>دخول</button>
          <button onClick={() => setMode('signup')} className={`px-3 py-2 rounded ${mode==='signup' ? 'bg-sky-600 text-white' : 'bg-slate-100'}`}>تسجيل</button>
        </div>

        {mode==='login' ? (
          <form id="loginForm" onSubmit={handleLogin} className="mt-4 space-y-3">
            <input name="email" type="email" placeholder="البريد الإلكتروني" className="w-full border p-2 rounded" />
            <input name="password" type="password" placeholder="كلمة المرور" className="w-full border p-2 rounded" />
            <div className="flex justify-end">
              <button className="bg-sky-600 text-white px-4 py-2 rounded">دخول</button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleSignup} className="mt-4 space-y-3">
            <input name="name" placeholder="الاسم الكامل" className="w-full border p-2 rounded" />
            <input name="email" type="email" placeholder="البريد الإلكتروني" className="w-full border p-2 rounded" />
            <input name="password" type="password" placeholder="كلمة المرور" className="w-full border p-2 rounded" />
            <select name="role" className="w-full border p-2 rounded">
              <option value="patient">مريض</option>
              <option value="therapist">معالج</option>
              <option value="companion">مرافق</option>
              <option value="visitor">زائر</option>
            </select>
            <div className="flex justify-end">
              <button className="bg-sky-600 text-white px-4 py-2 rounded">إنشاء حساب</button>
            </div>
          </form>
        )}
      </div>
    </div>
  )
}

function Plan() {
  const [plan, setPlan] = React.useState({ stage: 'المرحلة ٢ — الاستقرار', progress: 40, tasks: [ { title: 'جلسة علاج أسبوعية', done: false }, { title: 'تمارين استرخاء يومية', done: true }, { title: 'ورشة التعبير عن المشاعر', done: false } ] })

  function toggle(i) {
    const copy = structuredClone(plan)
    copy.tasks[i].done = !copy.tasks[i].done
    copy.progress = Math.round((copy.tasks.filter(t => t.done).length / copy.tasks.length) * 100)
    setPlan(copy)
  }

  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="font-bold">الخطة العلاجية</h2>
      <p className="text-slate-600 mt-2">المرحلة الحالية: <strong>{plan.stage}</strong></p>
      <p className="mt-2">تقدّم: {plan.progress}%</p>
      <div className="mt-4 space-y-2">
        {plan.tasks.map((t, i) => (
          <div key={i} className="flex items-center justify-between border-t pt-2">
            <div>{t.title}</div>
            <input type="checkbox" checked={t.done} onChange={() => toggle(i)} />
          </div>
        ))}
      </div>
    </div>
  )
}

function Booking() {
  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold">حجز الجلسات</h2>
        <p className="text-slate-600">اختر المعالج والموعد.</p>
      </div>
      {therapists.map(t => (
        <div key={t.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
          <div>
            <div className="font-semibold">{t.name}</div>
            <div className="text-sm text-slate-500">{t.title}</div>
            <div className="text-sm text-slate-500 mt-1">مواعيد متاحة: {t.slots.join('، ')}</div>
          </div>
          <div>
            <button onClick={() => {
              const slot = prompt('اختر موعد من: ' + t.slots.join('، '))
              if (slot && t.slots.includes(slot)) alert('تم حجز جلسة مع ' + t.name + ' في ' + slot)
              else alert('موعد غير صالح')
            }} className="px-3 py-2 bg-sky-600 text-white rounded">حجز</button>
          </div>
        </div>
      ))}
    </div>
  )
}

function Daily() {
  const [list, setList] = useLocalState('ruuh_daily', [])
  const [date, setDate] = React.useState(new Date().toISOString().slice(0, 10))
  const [mood, setMood] = React.useState('5')
  const [notes, setNotes] = React.useState('')

  function save(e) {
    e.preventDefault()
    const entry = { date, mood, notes }
    setList([entry, ...list])
    setNotes('')
    alert('تم الحفظ')
  }

  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold">المتابعة اليومية</h2>
        <form onSubmit={save} className="mt-3 space-y-2">
          <input type="date" value={date} onChange={e => setDate(e.target.value)} className="w-full border p-2 rounded" />
          <select value={mood} onChange={e => setMood(e.target.value)} className="w-full border p-2 rounded">
            <option value="5">5 — ممتاز</option>
            <option value="4">4 — جيد</option>
            <option value="3">3 — متوسط</option>
            <option value="2">2 — ضعيف</option>
            <option value="1">1 — بحاجة لمساعدة</option>
          </select>
          <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={4} className="w-full border p-2 rounded" placeholder="ملاحظات أو شيء ممتن له" />
          <div className="flex justify-end"><button className="bg-sky-600 text-white px-4 py-2 rounded">حفظ اليوم</button></div>
        </form>
      </div>

      <div className="space-y-2">
        {list.length===0 ? <div className="text-slate-500">لا توجد سجلات بعد.</div> : list.map((d,i)=> (
          <div key={i} className="bg-white p-3 rounded shadow">
            <div className="font-semibold">{d.date} — مزاج: {d.mood}</div>
            <div className="text-slate-600">{d.notes}</div>
          </div>
        ))}
      </div>
    </div>
  )
}

function Workshops() {
  const [ws, setWs] = React.useState(workshopsData)
  function reserve(id) {
    setWs(ws.map(w => w.id===id ? { ...w, seats: Math.max(0, w.seats-1) } : w))
    alert('تم حجز مقعد (تجريبي)')
  }
  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold">الورش والأنشطة</h2>
        <p className="text-slate-600">التقويم والحجوزات</p>
      </div>
      {ws.map(w => (
        <div key={w.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
          <div>
            <div className="font-semibold">{w.title}</div>
            <div className="text-sm text-slate-500">{w.date}</div>
            <div className="text-sm text-slate-500">الأماكن المتبقية: {w.seats}</div>
          </div>
          <div>
            <button onClick={() => reserve(w.id)} className="px-3 py-2 bg-sky-600 text-white rounded">حجز</button>
          </div>
        </div>
      ))}
    </div>
  )
}

function MapPage() {
  const [info, setInfo] = React.useState(null)
  function show(name, desc) { setInfo({ name, desc }) }
  return (
    <div className="space-y-4">
      <div className="bg-white p-4 rounded shadow">
        <h2 className="font-bold">خريطة المدينة</h2>
        <p className="text-slate-600">اضغط على أي مكان لعرض معلوماته</p>
      </div>
      <div className="bg-gradient-to-b from-sky-50 to-white p-6 rounded shadow grid md:grid-cols-3 gap-4">
        <div className="bg-white p-3 rounded shadow cursor-pointer" onClick={() => show('قاعة الجلسات', 'قاعة الجلسات تقع في المبنى أ — تحوي 6 غرف علاج')}>قاعة الجلسات</div>
        <div className="bg-white p-3 rounded shadow cursor-pointer" onClick={() => show('الورشة', 'قاعة الفنون والورش — الطابق الأرضي')}>الورشة</div>
        <div className="bg-white p-3 rounded shadow cursor-pointer" onClick={() => show('الساحة المفتوحة', 'مكان للاسترخاء وتمارين التأمل')}>الساحة</div>
      </div>
      {info && <div className="bg-white p-4 rounded shadow"><h3 className="font-semibold">{info.name}</h3><p className="text-slate-600">{info.desc}</p><div className="mt-2"><button onClick={() => alert('تم حجز المكان (تجريبي)')} className="px-3 py-2 bg-sky-600 text-white rounded">حجز</button></div></div>}
    </div>
  )
}

function SOS() {
  const [result, setResult] = React.useState(null)
  function send() {
    if (!navigator.geolocation) return setResult('الجهاز لا يدعم تحديد الموقع')
    navigator.geolocation.getCurrentPosition(pos => {
      setResult('تم إرسال طلب المساعدة. الموقع التقريبي: ' + pos.coords.latitude.toFixed(5) + ', ' + pos.coords.longitude.toFixed(5))
    }, () => setResult('تم إرسال طلب المساعدة - الموقع غير متاح'))
  }
  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-bold">زر الطوارئ (SOS)</h2>
      <p className="text-slate-600">عند الضغط يتم إرسال إشعار للمشرفين (تجريبي).</p>
      <div className="mt-4">
        <button onClick={send} className="bg-red-600 text-white px-4 py-2 rounded">إرسال طلب مساعدة الآن</button>
      </div>
      {result && <div className="mt-3 text-slate-600">{result}</div>}
    </div>
  )
}

function Profile() {
  const [user, setUser] = useLocalState('ruuh_user', null)
  const navigate = useNavigate()
  function edit() {
    const name = prompt('الاسم', user?.name || '')
    if (name) { setUser({ ...user, name }) }
  }
  function logout() { localStorage.removeItem('ruuh_user'); navigate('/') }

  if (!user) return (<div className="bg-white p-4 rounded shadow text-slate-600">لم يتم تسجيل الدخول. <Link to="/auth" className="text-sky-600">تسجيل / دخول</Link></div>)
  return (
    <div className="bg-white p-4 rounded shadow space-y-3">
      <div className="font-bold">{user.name}</div>
      <div className="text-sm text-slate-500">{user.email} — {user.role}</div>
      <div className="flex gap-2">
        <button onClick={edit} className="px-3 py-2 bg-slate-100 rounded">تعديل</button>
        <button onClick={logout} className="px-3 py-2 bg-slate-100 rounded">تسجيل خروج</button>
      </div>
    </div>
  )
}

// --- App ---
export default function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/plan" element={<Plan />} />
          <Route path="/booking" element={<Booking />} />
          <Route path="/daily" element={<Daily />} />
          <Route path="/workshops" element={<Workshops />} />
          <Route path="/map" element={<MapPage />} />
          <Route path="/sos" element={<SOS />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </Router>
  )
}
