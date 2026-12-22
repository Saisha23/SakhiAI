import { useEffect, useRef, useState, type FormEvent } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  ArrowRight, Award, BookOpen, Check, ChevronDown, Download, Edit3,
  Menu, MessageCircle, Monitor, Phone, Play, Plus, Quote, Star,
  Upload, Users, X, MapPin, GraduationCap, Languages, Trash2
} from 'lucide-react'
import './App.css'

type Review = {
  id: string
  name: string
  rating: number
  text: string
  date: string
  hidden?: boolean
}

const WHATSAPP = 'https://wa.me/919811603711'
const REVIEW_KEY = 'german-school-reviews-v1'

const courses = [
  { level: 'A1', title: 'Beginner', text: 'Build a confident foundation in German language and everyday communication.', items: ['Alphabet & pronunciation', 'Greetings & introductions', 'Basic vocabulary & numbers', 'Simple sentence construction'] },
  { level: 'A2', title: 'Elementary', text: 'Expand everyday language and communicate naturally in familiar situations.', items: ['Everyday conversations', 'Vocabulary expansion', 'Grammar development', 'Practical application'] },
  { level: 'B1', title: 'Intermediate', text: 'Develop independence through speaking, listening, reading and writing practice.', items: ['Expressing opinions', 'Familiar discussions', 'Intermediate grammar', 'Listening & reading'] },
  { level: 'B2', title: 'Upper Intermediate', text: 'Communicate effectively and confidently in complex professional and social contexts.', items: ['Advanced conversation', 'Professional communication', 'Complex sentence structures', 'Advanced vocabulary'] },
]

const faqs = [
  ['Who can join German language classes?', 'Classes are suitable for school students, college students, university aspirants, working professionals and complete beginners.'],
  ['Are online classes available?', 'Yes. Online classes are available for learners who prefer to study from anywhere.'],
  ['Where are offline classes conducted?', 'Offline classes are conducted in Central Noida. Contact us on WhatsApp for the exact location.'],
  ['Are one-to-one classes available?', 'Yes. Personalised one-to-one coaching can be arranged based on availability.'],
  ['Are detailed study notes provided?', 'Detailed grammar notes and structured learning resources are part of the teaching approach.'],
  ['Is a free demo class available?', 'Yes. You can book a free demo class by submitting the contact form or WhatsApping directly.'],
  ['What German proficiency levels are covered?', 'The learning pathway follows CEFR levels A1, A2, B1 and B2. Availability for individual levels may vary.'],
  ['Can complete beginners join?', 'Absolutely. The A1 beginner level starts with pronunciation, vocabulary and the fundamentals of grammar.'],
  ['How do I enrol?', 'Send a WhatsApp enquiry with your level, preferred class mode and learning goals.'],
]

const videos = [
  { title: 'German Grammar', label: 'STRUKTUR', url: '', color: 'cream' },
  { title: 'German Vocabulary', label: 'WÖRTER', url: '', color: 'burgundy' },
  { title: 'German Speaking Practice', label: 'SPRECHEN', url: '', color: 'gold' },
  { title: 'German for Beginners', label: 'ANFANG', url: '', color: 'charcoal' },
]

function readReviews(): Review[] {
  try {
    const saved = localStorage.getItem(REVIEW_KEY)
    if (!saved) return []
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed.filter((r) => r && typeof r.name === 'string' && typeof r.rating === 'number') : []
  } catch {
    return []
  }
}

function SectionTitle({ eyebrow, title, text, dark = false }: { eyebrow: string; title: string; text?: string; dark?: boolean }) {
  return (
    <motion.div className={`section-title ${dark ? 'title-dark' : ''}`} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .35 }}>
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </motion.div>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  const links = [
    ['Home', 'home'], ['Courses & Classes', 'courses'], ['Why Learn', 'why'], ['Reviews', 'reviews'],
    ['YouTube', 'youtube'], ['Contact', 'contact'],
  ]
  return (
    <header className={scrolled ? 'navbar scrolled' : 'navbar'}>
      <a className="brand" href="#home" aria-label="German Language School home">
        <span className="brand-mark">DE</span>
        <span><strong>German Language</strong><small>School</small></span>
      </a>
      <nav className={open ? 'nav-links open' : 'nav-links'} aria-label="Main navigation">
        {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="nav-cta" href="#contact">Book a free demo <ArrowRight size={16} /></a>
      <button className="menu-button" onClick={() => setOpen(!open)} aria-label="Toggle navigation" aria-expanded={open}>
        {open ? <X /> : <Menu />}
      </button>
    </header>
  )
}

function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 700], [0, 90])
  return (
    <section id="home" className="hero">
      <motion.div className="hero-grid" style={{ y }}>
        <div className="hero-copy">
          <motion.span className="hero-kicker" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>German Language School · Central Noida</motion.span>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .12, duration: .7 }}>
            Unlock the <em>Power</em><br />of German.
          </motion.h1>
          <motion.p className="hero-lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .25 }}>
            Learn German. Expand Your Horizons. Build Your Future.
          </motion.p>
          <motion.p className="hero-description" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .38 }}>
            Engaging, expert-led classes for students, university aspirants, working professionals and language enthusiasts.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .48 }}>
            <a className="button primary" href="#contact">Book Your Free Demo <ArrowRight size={18} /></a>
            <a className="button secondary" href="#courses">Explore Courses</a>
          </motion.div>
          <motion.div className="hero-proof" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .62 }}>
            <div><Award /><span><b>B2 Certified</b><small>Goethe-Institut, London</small></span></div>
            <div><Languages /><span><b>7+ Years</b><small>Teaching experience</small></span></div>
            <div><Monitor /><span><b>Online & Offline</b><small>Flexible class modes</small></span></div>
          </motion.div>
        </div>
        <div className="hero-visual">
          <motion.div className="arch-card" initial={{ opacity: 0, scale: .94, x: 40 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: .9 }}>
            <img src="https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=1200&q=85" alt="Historic Berlin architecture with a German-inspired city view" />
            <div className="arch-caption"><span>BERLIN</span><b>52.5200° N</b></div>
          </motion.div>
          <motion.div className="floating-word word-one" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 4 }}>Guten Tag</motion.div>
          <motion.div className="floating-word word-two" animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 5 }}>Willkommen</motion.div>
          <div className="hero-monogram">D<br />E</div>
        </div>
      </motion.div>
      <div className="hero-marquee"><span>SPRECHEN · VERSTEHEN · SCHREIBEN ·</span><span>SPRECHEN · VERSTEHEN · SCHREIBEN ·</span></div>
    </section>
  )
}

function Courses() {
  return (
    <section id="courses" className="courses section">
      <div className="container">
        <SectionTitle eyebrow="CEFR Learning Pathway" title="A clear route to German fluency" text="Four structured levels, aligned with the Common European Framework of Reference for Languages." />
        <div className="course-grid">
          {courses.map((course, i) => (
            <motion.article className={`course-card course-${i}`} key={course.level} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .08 }}>
              <div className="course-top"><span>{String(i + 1).padStart(2, '0')}</span><b>{course.level}</b></div>
              <h3>{course.title}</h3>
              <p>{course.text}</p>
              <ul>{course.items.map((item) => <li key={item}><Check size={14} />{item}</li>)}</ul>
              <a href="#contact">Explore course <ArrowRight size={16} /></a>
            </motion.article>
          ))}
        </div>

        <div className="formats">
          {[
            [Users, 'Group Classes', 'Small batches, interactive sessions and personalised attention.'],
            [GraduationCap, 'One-to-One', 'Individual attention and a completely customised learning experience.'],
            [Monitor, 'Online Classes', 'Learn German conveniently from anywhere.'],
            [MapPin, 'Offline Classes', 'In-person sessions in Central Noida.'],
          ].map(([Icon, title, text]) => {
            const I = Icon as typeof Users
            return <motion.div className="format" key={String(title)} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}><I /><h3>{String(title)}</h3><p>{String(text)}</p></motion.div>
          })}
        </div>
        <div className="methodology">
          <div className="method-heading"><span>How you will learn</span><h3>Practice that turns knowledge into confidence.</h3></div>
          <div className="method-pills">
            {['Speaking & conversation', 'Grammar with detailed notes', 'Vocabulary building', 'Listening & reading', 'Writing & application'].map((pill, i) => <span key={pill}><b>0{i + 1}</b>{pill}</span>)}
          </div>
        </div>
      </div>
    </section>
  )
}

function Audience() {
  const groups = [
    ['01', 'School Students', 'Build a strong foundation and explore future study opportunities.'],
    ['02', 'College Students', 'Prepare for higher education, exchange programmes and university admissions.'],
    ['03', 'Working Professionals', 'Develop professional communication for international careers.'],
    ['04', 'Beginners & Enthusiasts', 'Start from the basics and discover the joy of a new language.'],
  ]
  return (
    <section className="audience section">
      <div className="container">
        <SectionTitle eyebrow="For every learner" title="Who can learn German?" />
        <div className="audience-grid">{groups.map(([num, title, text]) => <motion.article key={title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}><span>{num}</span><h3>{title}</h3><p>{text}</p></motion.article>)}</div>
      </div>
    </section>
  )
}

function WhyRashmi() {
  const items = [
    [Award, 'B2 Certified', 'B2 certified from Goethe-Institut, London.'],
    [BookOpen, '7+ Years Experience', 'Over seven years of German language teaching experience.'],
    [Languages, 'Real-World Experience', 'Lived in a German-speaking country and used German in everyday situations.'],
    [Users, 'Personal Attention', 'Small batches and individual coaching.'],
    [GraduationCap, 'Structured Learning', 'Detailed grammar notes, vocabulary resources and organised material.'],
    [MessageCircle, 'Student-Centred', 'Practical communication skills and confidence are always the focus.'],
  ]
  return (
    <section id="why" className="why section">
      <div className="container why-layout">
        <motion.div className="why-quote" initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
          <span className="eyebrow">Why Learn With Rashmi</span>
          <Quote size={42} strokeWidth={1} />
          <blockquote>Learning German is more than memorising words. It is about developing the confidence to communicate, discovering new cultures and opening doors to opportunities around the world.</blockquote>
          <div className="signature" aria-hidden="true"></div>
        </motion.div>
        <div className="why-grid">
          {items.map(([Icon, title, text]) => {
            const I = Icon as typeof Award
            return <motion.article key={String(title)} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <I /><h3>{String(title)}</h3><p>{String(text)}</p>
            </motion.article>
          })}
        </div>
      </div>
    </section>
  )
}

function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([])
  const [formOpen, setFormOpen] = useState(false)
  const [manageOpen, setManageOpen] = useState(false)
  const [ownerMode, setOwnerMode] = useState(false)
  const [editing, setEditing] = useState<Review | null>(null)
  const [notice, setNotice] = useState('')
  const fileRef = useRef<HTMLInputElement>(null)
  useEffect(() => setReviews(readReviews()), [])
  const visible = reviews.filter((r) => !r.hidden)
  const average = visible.length ? visible.reduce((sum, r) => sum + r.rating, 0) / visible.length : 0

  const saveReviews = (next: Review[]) => {
    setReviews(next)
    localStorage.setItem(REVIEW_KEY, JSON.stringify(next))
  }

  return (
    <section id="reviews" className="reviews section">
      <div className="container">
        <SectionTitle eyebrow="Community Reviews" title="Learn through trust" text="A local review experience for this browser. New reviews are not published to other devices." />
        <div className="review-summary">
          <div className="rating-score"><strong>{average ? average.toFixed(1) : '—'}</strong><div><div className="stars">{[1,2,3,4,5].map((n) => <Star key={n} fill={n <= Math.round(average) ? 'currentColor' : 'none'} />)}</div><small>{visible.length} local review{visible.length === 1 ? '' : 's'}</small></div></div>
          <div className="rating-bars">{[5,4,3,2,1].map((n) => { const count = visible.filter((r) => r.rating === n).length; const pct = visible.length ? count / visible.length * 100 : 0; return <div key={n}><span>{n}</span><Star size={12} fill="currentColor" /><i><b style={{ width: `${pct}%` }} /></i><small>{count}</small></div> })}</div>
          <div className="review-actions"><button className="button dark" onClick={() => setFormOpen(true)}><Plus size={16} /> Write a review</button><button className="owner-button" onClick={() => setManageOpen(true)}>Manage reviews</button></div>
        </div>
        {notice && <div className="notice">{notice}</div>}
        <div className="review-list">
          {(ownerMode ? reviews : visible).map((review) => <motion.article className="review-card" key={review.id} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="reviewer"><span>{review.name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase()}</span><div><b>{review.name}</b><time>{new Date(review.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</time></div></div>
            <div className="stars small">{[1,2,3,4,5].map((n) => <Star key={n} size={14} fill={n <= review.rating ? 'currentColor' : 'none'} />)}</div>
            <p>{review.text}</p>
            {ownerMode && <div className="review-controls"><button onClick={() => setEditing(review)}><Edit3 size={14} /> Edit</button><button onClick={() => saveReviews(reviews.map((r) => r.id === review.id ? { ...r, hidden: !r.hidden } : r))}>{review.hidden ? 'Show' : 'Hide'}</button><button onClick={() => saveReviews(reviews.filter((r) => r.id !== review.id))}><Trash2 size={14} /> Delete</button></div>}
          </motion.article>)}
          {visible.length === 0 && <div className="empty-reviews"><Quote /><h3>No reviews in this browser yet</h3><p>Be the first to add a local review.</p></div>}
        </div>
      </div>
      {formOpen && <ReviewModal title="Write a review" onClose={() => setFormOpen(false)} onSave={(review) => { saveReviews([review, ...reviews]); setNotice('Thank you. Your review has been added locally.'); setFormOpen(false) }} />}
      {editing && <ReviewModal title="Edit review" review={editing} onClose={() => setEditing(null)} onSave={(updated) => { saveReviews(reviews.map((r) => r.id === updated.id ? updated : r)); setEditing(null); setNotice('Review updated.') }} />}
      {manageOpen && <div className="modal-backdrop" role="dialog" aria-modal="true"><div className="modal owner-modal"><button className="modal-close" onClick={() => setManageOpen(false)}><X /></button><h3>Local owner mode</h3><p>This is a browser-only management mode, not secure authentication. A shared backend is required for cross-device moderation.</p><label><input type="checkbox" checked={ownerMode} onChange={(e) => setOwnerMode(e.target.checked)} /> Enable management controls</label><div className="owner-tools"><button onClick={() => { const blob = new Blob([JSON.stringify(reviews, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'german-school-reviews.json'; a.click(); URL.revokeObjectURL(url) }}><Download size={16} /> Export JSON</button><button onClick={() => fileRef.current?.click()}><Upload size={16} /> Import JSON</button><input ref={fileRef} hidden type="file" accept="application/json" onChange={(e) => { const file = e.target.files?.[0]; if (!file) return; const reader = new FileReader(); reader.onload = () => { try { const imported = JSON.parse(String(reader.result)); if (!Array.isArray(imported)) throw new Error(); saveReviews(imported); setNotice('Reviews imported successfully.') } catch { setNotice('The selected JSON file could not be imported.') } }; reader.readAsText(file) }} /></div></div></div>}
    </section>
  )
}

function ReviewModal({ title, review, onClose, onSave }: { title: string; review?: Review; onClose: () => void; onSave: (review: Review) => void }) {
  const [name, setName] = useState(review?.name ?? '')
  const [rating, setRating] = useState(review?.rating ?? 5)
  const [text, setText] = useState(review?.text ?? '')
  const [error, setError] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (name.trim().length < 2 || text.trim().length < 10) { setError('Please enter your name and a review of at least 10 characters.'); return }
    onSave({ id: review?.id ?? crypto.randomUUID(), name: name.trim(), rating, text: text.trim(), date: review?.date ?? new Date().toISOString(), hidden: review?.hidden })
  }
  return <div className="modal-backdrop" role="dialog" aria-modal="true"><form className="modal" onSubmit={submit}><button type="button" className="modal-close" onClick={onClose}><X /></button><h3>{title}</h3>{error && <div className="form-error">{error}</div>}<label>Name<input value={name} onChange={(e) => setName(e.target.value)} /></label><fieldset><legend>Rating</legend><div className="rating-input">{[1,2,3,4,5].map((n) => <button type="button" key={n} onClick={() => setRating(n)} aria-label={`${n} stars`}><Star fill={n <= rating ? 'currentColor' : 'none'} /></button>)}</div></fieldset><label>Review<textarea rows={5} value={text} onChange={(e) => setText(e.target.value)} /></label><button className="button primary" type="submit">Save review</button></form></div>
}

function YouTubeSection() {
  return (
    <section id="youtube" className="youtube section">
      <div className="container">
        <SectionTitle eyebrow="YouTube Learning Corner" title="Learn German with Rashmi" text="Explore German lessons, vocabulary, grammar explanations and practical language-learning resources." />
        <div className="video-grid">{videos.map((video) => <motion.article className={`video-card ${video.color}`} key={video.title} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          {video.url ? <iframe src={video.url} title={video.title} loading="lazy" allowFullScreen /> : <><div className="video-label">{video.label}</div><div className="video-title"><span>German<br />Language</span><b>0{videos.indexOf(video) + 1}</b></div><button className="play-button" aria-label={`Play ${video.title}`}><Play fill="currentColor" /></button></>}
          <footer><b>{video.title}</b><span>Lesson series</span></footer>
        </motion.article>)}</div>
        <div className="youtube-cta"><a className="button secondary" href="#" onClick={(e) => e.preventDefault()} aria-disabled="true">Visit Our YouTube Channel <ArrowRight size={16} /></a></div>
      </div>
    </section>
  )
}

function Contact() {
  const [values, setValues] = useState({ name: '', phone: '', email: '', age: '', level: '', mode: '', message: '' })
  const [error, setError] = useState('')
  const update = (key: keyof typeof values, value: string) => setValues((v) => ({ ...v, [key]: value }))
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!values.name.trim() || !values.phone.trim() || !values.age || !values.level || !values.mode) { setError('Please complete all required fields.'); return }
    if (!/^[+]?[\d\s-]{8,15}$/.test(values.phone)) { setError('Please enter a valid phone number.'); return }
    const message = `Hello Rashmi, I would like to book a free demo class.%0A%0AName: ${encodeURIComponent(values.name)}%0APhone: ${encodeURIComponent(values.phone)}%0AEmail: ${encodeURIComponent(values.email || 'Not provided')}%0AAge group: ${encodeURIComponent(values.age)}%0ACurrent level: ${encodeURIComponent(values.level)}%0APreferred mode: ${encodeURIComponent(values.mode)}%0AMessage: ${encodeURIComponent(values.message || 'Not provided')}`
    window.open(`${WHATSAPP}?text=${message}`, '_blank', 'noopener,noreferrer')
  }
  return (
    <section id="contact" className="contact section">
      <div className="container contact-layout">
        <div className="contact-info"><span className="eyebrow">Start Learning</span><h2>Ready to Begin Your German Learning Journey?</h2><p>Take the first step towards learning German. Get in touch and book your free demo class.</p><div className="contact-details"><a href="tel:+919811603711"><Phone /><span><small>Phone</small><b>+91 9811603711</b></span></a><div><MapPin /><span><small>Location</small><b>Central Noida, India</b></span></div><div><Monitor /><span><small>Class Modes</small><b>Online & Offline</b></span></div></div><a className="button whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer"><MessageCircle /> Chat on WhatsApp</a></div>
        <form className="contact-form" onSubmit={submit} noValidate>
          <h3>Book a free demo</h3>{error && <div className="form-error">{error}</div>}<div className="form-grid">
            <label>Full Name *<input value={values.name} onChange={(e) => update('name', e.target.value)} placeholder="Your name" /></label>
            <label>Phone Number *<input value={values.phone} onChange={(e) => update('phone', e.target.value)} placeholder="+91" /></label>
            <label>Email Address<input type="email" value={values.email} onChange={(e) => update('email', e.target.value)} placeholder="you@example.com" /></label>
            <label>Age Group *<select value={values.age} onChange={(e) => update('age', e.target.value)}><option value="">Select</option><option>School student</option><option>College student</option><option>Working professional</option><option>Other</option></select></label>
            <label>Current German Level *<select value={values.level} onChange={(e) => update('level', e.target.value)}><option value="">Select</option><option>Complete beginner</option><option>A1</option><option>A2</option><option>B1</option><option>B2</option><option>Not sure</option></select></label>
            <label>Preferred Learning Mode *<select value={values.mode} onChange={(e) => update('mode', e.target.value)}><option value="">Select</option><option>Online</option><option>Offline</option><option>Unsure</option></select></label>
          </div>
          <label>Message<textarea rows={4} value={values.message} onChange={(e) => update('message', e.target.value)} placeholder="Tell us about your learning goals" /></label>
          <button className="button primary" type="submit">Continue to WhatsApp <ArrowRight size={18} /></button><small className="form-note">Your enquiry opens in WhatsApp. It is sent only when you press Send.</small>
        </form>
      </div>
    </section>
  )
}

function FAQ() {
  const [open, setOpen] = useState(0)
  return <section className="faq section"><div className="container faq-layout"><SectionTitle eyebrow="Good to know" title="Frequently asked questions" /><div className="accordion">{faqs.map(([q, a], i) => <div className={open === i ? 'faq-item open' : 'faq-item'} key={q}><button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}><span>{String(i + 1).padStart(2, '0')}</span><b>{q}</b><ChevronDown /></button>{open === i && <motion.p initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>{a}</motion.p>}</div>)}</div></div></section>
}

function Footer() {
  return <footer className="footer"><div className="container"><div className="footer-top"><div className="footer-brand"><span className="brand-mark">DE</span><div><h3>German Language School</h3><p>Learn German. Expand Your Horizons.</p></div></div><div className="footer-links"><b>Explore</b><a href="#courses">Courses & Classes</a><a href="#why">Why Learn With Rashmi</a><a href="#reviews">Reviews</a><a href="#youtube">YouTube Learning</a></div><div className="footer-links"><b>Contact</b><a href="tel:+919811603711">+91 9811603711</a><span>Central Noida, India</span><a href={WHATSAPP} target="_blank" rel="noreferrer">WhatsApp</a></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} German Language School</span><span>Online & Offline German Classes</span></div></div></footer>
}

export default function App() {
  return <>
    <Navbar /><main><Hero /><Courses /><Audience /><WhyRashmi /><Testimonials /><YouTubeSection /><Contact /><FAQ /></main><Footer />
    <a className="floating-whatsapp" href={WHATSAPP} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp"><MessageCircle fill="currentColor" /></a>
  </>
}
