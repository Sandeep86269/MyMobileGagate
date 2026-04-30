import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Phone, MessageCircle, CalendarCheck, ChevronRight, CheckCircle2, MapPin, Star, ArrowRight, Wrench, ShieldCheck, Clock3, Sparkles } from 'lucide-react';
import { brand, heroImages, nav, process, reviews, services, trust } from './data/siteData';

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.16, 1, 0.3, 1] } },
};

function Button({ children, href, variant = 'primary', className = '', ...props }) {
  const base = 'inline-flex tap-target items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-black transition duration-200 focus:outline-none focus:ring-4 focus:ring-blue-500/20 active:scale-[0.98]';
  const variants = {
    primary: 'bg-blue-600 text-white shadow-glow hover:bg-blue-700',
    green: 'bg-emerald-500 text-white shadow-[0_18px_45px_rgba(16,185,129,.24)] hover:bg-emerald-600',
    orange: 'bg-orange-500 text-white shadow-[0_18px_45px_rgba(249,115,22,.24)] hover:bg-orange-600',
    white: 'bg-white text-slate-950 shadow-premium hover:bg-slate-50',
    outline: 'border border-slate-200 bg-white text-slate-800 hover:border-blue-200 hover:bg-blue-50',
  };
  if (href) return <a href={href} className={`${base} ${variants[variant]} ${className}`} {...props}>{children}</a>;
  return <button className={`${base} ${variants[variant]} ${className}`} {...props}>{children}</button>;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/70 bg-white/82 backdrop-blur-2xl">
      <div className="container-px flex h-18 items-center justify-between py-3">
        <a href="#home" className="flex items-center gap-3" aria-label="MyMobileGarage home">
          <span className="grid h-11 w-11 place-items-center rounded-2xl bg-gradient-to-br from-blue-600 to-emerald-500 text-white shadow-glow"><Wrench size={23} /></span>
          <span className="text-xl font-black tracking-tight">MyMobile<span className="text-blue-600">Garage</span></span>
        </a>
        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) => <a key={item.label} href={item.href} className="text-sm font-bold text-slate-600 hover:text-blue-600">{item.label}</a>)}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <Button href={`tel:${brand.phoneHref}`} variant="outline"><Phone size={17} /> Call</Button>
          <Button href="#book" variant="orange"><CalendarCheck size={17} /> Book Repair</Button>
        </div>
        <button onClick={() => setOpen(!open)} className="grid h-11 w-11 place-items-center rounded-2xl bg-slate-100 lg:hidden" aria-label="Toggle menu">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <div className="border-t border-slate-100 bg-white p-4 lg:hidden">
          {nav.map((item) => <a key={item.label} onClick={() => setOpen(false)} href={item.href} className="block rounded-2xl px-4 py-3 font-bold text-slate-700 hover:bg-slate-50">{item.label}</a>)}
          <div className="mt-3 grid grid-cols-2 gap-3"><Button href={`tel:${brand.phoneHref}`}>Call</Button><Button href="#book" variant="orange">Book</Button></div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-mesh pt-24">
      <div className="absolute left-1/2 top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-blue-400/20 blur-3xl" />
      <div className="container-px grid items-center gap-10 py-10 lg:grid-cols-[1.02fr_.98fr] lg:py-20">
        <motion.div initial="hidden" animate="show" variants={fadeUp}>
          <div className="inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-sm font-black text-blue-700 shadow-sm backdrop-blur">
            <Sparkles size={16} /> Premium doorstep mobile repair
          </div>
          <h1 className="mt-6 max-w-4xl text-4xl font-black leading-[1.03] tracking-[-0.04em] text-slate-950 sm:text-6xl lg:text-7xl">
            Fast & Reliable Mobile Repair at Your Doorstep
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
            Get screen, battery, charging, motherboard, and water-damage repairs from certified technicians with genuine parts and written warranty.
          </p>
          <div className="mt-8 grid gap-3 sm:flex">
            <Button href={`tel:${brand.phoneHref}`}><Phone size={19} /> Call Now</Button>
            <Button href={brand.whatsapp} variant="green"><MessageCircle size={19} /> WhatsApp</Button>
            <Button href="#book" variant="orange"><CalendarCheck size={19} /> Book Repair</Button>
          </div>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {['30 sec booking', 'Same-day slots', '90-day warranty'].map((item) => (
              <div key={item} className="rounded-2xl border border-white/70 bg-white/75 p-3 text-center text-xs font-black text-slate-700 shadow-sm backdrop-blur sm:text-sm">
                <CheckCircle2 className="mx-auto mb-1 h-5 w-5 text-emerald-500" />{item}
              </div>
            ))}
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, scale: .96, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .7, ease: [0.16, 1, 0.3, 1] }} className="relative">
          <div className="relative overflow-hidden rounded-[2rem] bg-white p-3 shadow-premium">
            <img src={heroImages.main} alt="Professional mobile repair technician working on a smartphone" className="h-[430px] w-full rounded-[1.5rem] object-cover lg:h-[590px]" loading="eager" />
            <div className="absolute inset-x-3 bottom-3 rounded-b-[1.5rem] bg-gradient-to-t from-slate-950/80 to-transparent p-6 pt-24 text-white">
              <p className="text-sm font-bold text-blue-100">Live repair quality check</p>
              <p className="mt-1 text-2xl font-black">Certified technician assigned</p>
            </div>
          </div>
          <div className="absolute -left-2 top-8 hidden rounded-3xl bg-white p-3 shadow-premium sm:block">
            <img src={heroImages.chip} alt="Phone motherboard chip repair" className="h-24 w-32 rounded-2xl object-cover" loading="lazy" />
            <p className="mt-2 text-xs font-black">Chip-level repair</p>
          </div>
          <div className="absolute -bottom-5 right-4 rounded-3xl border border-white/80 bg-white/90 p-4 shadow-premium backdrop-blur">
            <div className="flex items-center gap-3"><div className="grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-600"><Clock3 /></div><div><p className="font-black">45–90 min</p><p className="text-xs font-semibold text-slate-500">Common repair time</p></div></div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="container-px py-20">
      <motion.div initial="hidden" whileInView="show" viewport={{ once: true }} variants={fadeUp} className="mx-auto max-w-3xl text-center">
        <p className="eyebrow">Repair services</p>
        <h2 className="section-title">Everything your phone needs, handled by experts</h2>
        <p className="mt-5 text-slate-600">Service cards are designed for quick decisions: issue, estimate, time, and one-tap booking.</p>
      </motion.div>
      <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <motion.article key={service.title} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-80px' }} variants={fadeUp} className="group overflow-hidden rounded-[2rem] bg-white shadow-[0_16px_45px_rgba(15,23,42,.07)] ring-1 ring-slate-200/70 transition duration-300 hover:-translate-y-1 hover:shadow-premium">
              <div className="relative h-52 overflow-hidden">
                <img src={service.image} alt={`${service.title} service`} loading="lazy" className="h-full w-full object-cover transition duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-xs font-black text-blue-700 backdrop-blur">{service.category}</span>
                <div className="absolute bottom-4 left-4 grid h-12 w-12 place-items-center rounded-2xl bg-white text-blue-600 shadow-lg"><Icon /></div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-black text-slate-950">{service.title}</h3>
                <p className="mt-3 min-h-[72px] text-sm leading-6 text-slate-600">{service.description}</p>
                <div className="mt-5 flex items-center justify-between rounded-2xl bg-slate-50 p-3">
                  <span className="text-xs font-black text-slate-500">{service.time}</span>
                  <span className="text-sm font-black text-emerald-600">{service.price}</span>
                </div>
                <Button href="#book" variant="outline" className="mt-5 w-full">Book this service <ArrowRight size={16} /></Button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}

function TrustProcess() {
  return (
    <section id="about" className="bg-slate-950 py-20 text-white">
      <div className="container-px">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <p className="eyebrow text-emerald-400">Why choose us</p>
            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-5xl">Built for trust from the first tap</h2>
            <p className="mt-5 leading-8 text-slate-300">We reduce risk with transparent diagnosis, tested parts, professional tools, warranty support, and clear communication at every step.</p>
            <div className="mt-8 grid grid-cols-2 gap-3">
              {trust.map((item) => { const Icon = item.icon; return <div key={item.title} className="rounded-3xl border border-white/10 bg-white/[.05] p-5"><Icon className="h-8 w-8 text-emerald-400" /><h3 className="mt-4 font-black">{item.title}</h3><p className="mt-2 text-sm leading-6 text-slate-400">{item.text}</p></div>; })}
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/[.04] p-4 sm:p-6">
            {process.map((item, index) => (
              <div key={item.step} className={`flex gap-4 py-5 ${index !== process.length - 1 ? 'border-b border-white/10' : ''}`}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-slate-950 font-black">{item.step}</span>
                <div><h3 className="text-lg font-black">{item.title}</h3><p className="mt-1 text-sm leading-6 text-slate-400">{item.text}</p></div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Reviews() {
  return (
    <section id="reviews" className="container-px py-20">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div><p className="eyebrow">Customer proof</p><h2 className="section-title">Loved for speed, quality and honesty</h2></div>
        <div className="flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-black text-orange-600"><Star fill="currentColor" size={18} /> 4.9 average rating</div>
      </div>
      <div className="mt-10 flex snap-x gap-5 overflow-x-auto pb-3 md:grid md:grid-cols-4 md:overflow-visible">
        {reviews.map((review) => (
          <article key={review.name} className="min-w-[82%] snap-center rounded-[2rem] bg-white p-6 shadow-[0_14px_40px_rgba(15,23,42,.06)] ring-1 ring-slate-200/70 sm:min-w-[360px] md:min-w-0">
            <div className="flex gap-1 text-orange-400">{Array.from({ length: review.rating }).map((_, i) => <Star key={i} size={17} fill="currentColor" />)}</div>
            <p className="mt-5 min-h-[120px] leading-7 text-slate-700">“{review.text}”</p>
            <div className="mt-6 flex items-center gap-3"><div className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-emerald-500 font-black text-white">{review.name[0]}</div><div><p className="font-black">{review.name}</p><p className="text-sm font-semibold text-slate-500">{review.area}</p></div></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="bg-white py-20">
      <div id="book" className="container-px grid gap-8 lg:grid-cols-[.9fr_1.1fr]">
        <div className="overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-600 via-blue-700 to-emerald-600 p-7 text-white shadow-glow sm:p-9">
          <p className="text-xs font-black uppercase tracking-[.25em] text-blue-100">Contact / Book repair</p>
          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-5xl">Get a repair estimate today</h2>
          <p className="mt-5 leading-8 text-blue-50">Share your device and issue. Our team will call or WhatsApp you with the fastest repair option.</p>
          <div className="mt-8 space-y-3">
            <Button href={`tel:${brand.phoneHref}`} variant="white" className="w-full justify-start"><Phone size={18} /> {brand.phone}</Button>
            <Button href={brand.whatsapp} variant="green" className="w-full justify-start"><MessageCircle size={18} /> Chat on WhatsApp</Button>
            <div className="flex min-h-12 items-center gap-2 rounded-2xl bg-white/12 px-5 py-3 text-sm font-bold backdrop-blur"><MapPin size={18} /> {brand.address}</div>
          </div>
          <div className="mt-8 overflow-hidden rounded-3xl border border-white/20 bg-white/10">
            <iframe title="PhoneFix Pro location map" className="h-64 w-full" loading="lazy" src="https://maps.google.com/maps?q=Sundar%20Nagar%20Mandi%20Himachal%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed" />
          </div>
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="rounded-[2rem] bg-slate-50 p-5 shadow-premium ring-1 ring-slate-200 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            {[['Name', 'Your full name'], ['Phone', 'Mobile number'], ['Device', 'iPhone 13 / Samsung S22'], ['Issue', 'Screen / Battery / Charging']].map(([label, placeholder]) => (
              <label key={label} className="text-sm font-black text-slate-700">{label}<input required className="mt-2 h-14 w-full rounded-2xl border border-slate-200 bg-white px-4 font-semibold outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10" placeholder={placeholder} /></label>
            ))}
          </div>
          <label className="mt-4 block text-sm font-black text-slate-700">Message<textarea className="mt-2 min-h-32 w-full rounded-2xl border border-slate-200 bg-white px-4 py-4 font-semibold outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-500/10" placeholder="Briefly describe the problem..." /></label>
          <Button variant="orange" className="mt-5 w-full text-base">Submit Repair Request <ChevronRight size={18} /></Button>
          <p className="mt-4 text-center text-xs font-semibold text-slate-500">No spam. We contact you only for your repair request.</p>
        </form>
      </div>
    </section>
  );
}

function StickyCta() {
  return (
    <>
      <a href={brand.whatsapp} className="fixed bottom-24 right-4 z-40 grid h-14 w-14 place-items-center rounded-full bg-emerald-500 text-white shadow-[0_20px_50px_rgba(16,185,129,.38)] transition hover:scale-105 md:bottom-6" aria-label="Chat on WhatsApp"><MessageCircle /></a>
      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 gap-2 border-t border-slate-200 bg-white/95 p-3 shadow-2xl backdrop-blur md:hidden">
        <a href={`tel:${brand.phoneHref}`} className="rounded-2xl bg-blue-600 py-3 text-center text-xs font-black text-white">Call Now</a>
        <a href={brand.whatsapp} className="rounded-2xl bg-emerald-500 py-3 text-center text-xs font-black text-white">WhatsApp</a>
        <a href="#book" className="rounded-2xl bg-orange-500 py-3 text-center text-xs font-black text-white">Book Repair</a>
      </div>
    </>
  );
}

export default function App() {
  return (
    <main className="min-h-screen overflow-x-hidden pb-20 md:pb-0">
      <Navbar />
      <Hero />
      <Services />
      <TrustProcess />
      <Reviews />
      <Contact />
      <footer className="bg-slate-950 px-4 py-10 text-center text-sm font-semibold text-slate-400">© 2026 MyMobileGarage. Premium mobile repair and doorstep service. Built for fast calls, WhatsApp leads and repair bookings.</footer>
      <StickyCta />
    </main>
  );
}
