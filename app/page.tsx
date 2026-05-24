'use client'

import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, Globe, TrendingUp, BarChart3, RefreshCw, Check, X, Menu } from 'lucide-react'
import { useScrollAnimation } from '@/hooks/useScrollAnimation'
import { useStaggerAnimation } from '@/hooks/useLoadAnimation'

gsap.registerPlugin(ScrollTrigger)

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)

  const heroRef = useRef<HTMLElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const caseStudyRef = useRef<HTMLDivElement>(null)
  const footerRef = useRef<HTMLElement>(null)
  const ctaRef = useRef<HTMLElement>(null)

  const problemRef = useScrollAnimation()
  const whyItWorksRef = useScrollAnimation()
  const servicesHeaderRef = useScrollAnimation({ y: 20, duration: 0.7 })
  const howWeWorkHeaderRef = useScrollAnimation({ y: 20, duration: 0.7 })
  const resultsHeaderRef = useScrollAnimation({ y: 20, duration: 0.7 })

  const servicesRef = useStaggerAnimation()
  const howWeWorkRef = useStaggerAnimation({ stagger: 0.15 })
  const resultsMetricsRef = useStaggerAnimation({ stagger: 0.1 })
  const chainRef = useStaggerAnimation({ stagger: 0.08, y: 10 })

  // Nav on load
  useEffect(() => {
    const nav = navRef.current
    if (!nav) return
    const ctx = gsap.context(() => {
      gsap.fromTo(nav, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' })
    })
    return () => ctx.revert()
  }, [])

  // Hero timeline on load
  useEffect(() => {
    const hero = heroRef.current
    if (!hero) return
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.2 })
      tl.fromTo('.hero-badge', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' })
        .fromTo('.hero-heading', { opacity: 0, y: 32 }, { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' }, '-=0.2')
        .fromTo('.hero-sub', { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out', stagger: 0.12 }, '-=0.4')
        .fromTo('.hero-buttons', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out' }, '-=0.3')
        .fromTo('.hero-stats', { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power2.out', stagger: 0.1 }, '-=0.2')
    }, hero)
    return () => ctx.revert()
  }, [])

  // Case study fade in
  useEffect(() => {
    const el = caseStudyRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
      })
    })
    return () => ctx.revert()
  }, [])

  // CTA fade in
  useEffect(() => {
    const el = ctaRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, duration: 0.9, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 85%', toggleActions: 'play none none none' },
      })
    })
    return () => ctx.revert()
  }, [])

  // Footer fade in
  useEffect(() => {
    const el = footerRef.current
    if (!el) return
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { opacity: 0, y: 30 }, {
        opacity: 1, y: 0, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: 'play none none none' },
      })
    })
    return () => ctx.revert()
  }, [])

  return (
    <main className="bg-background text-foreground overflow-x-hidden">

      {/* Nav */}
      <nav ref={navRef} className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="font-bold text-xl">Scalefy</Link>
          <div className="hidden md:flex items-center gap-8 text-sm">
            <Link href="#services" className="hover:text-primary transition-colors">Services</Link>
            <Link href="#how-we-work" className="hover:text-primary transition-colors">How We Work</Link>
            <Link href="#results" className="hover:text-primary transition-colors">Results</Link>
            <Link href="#contact" className="hover:text-primary transition-colors">Contact</Link>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground hidden md:flex">
            Get a Growth Breakdown
          </Button>
          <button
            className="md:hidden p-2 rounded-md hover:bg-muted transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
        {menuOpen && (
          <div className="md:hidden border-t border-border bg-background px-6 py-4 flex flex-col gap-4">
            {[
              { href: '#services', label: 'Services' },
              { href: '#how-we-work', label: 'How We Work' },
              { href: '#results', label: 'Results' },
              { href: '#contact', label: 'Contact' },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm hover:text-primary transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground mt-2 w-full">
              Get a Growth Breakdown
            </Button>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section ref={heroRef} className="pt-24 pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-4xl">
            <span className="hero-badge inline-block text-xs font-semibold uppercase tracking-widest text-primary mb-6 bg-primary/10 px-3 py-1 rounded-full">
              Ecommerce Growth Studio
            </span>
            <h1 className="hero-heading text-5xl sm:text-6xl lg:text-7xl leading-[1.1] mb-6">
              We build and scale ecommerce brands end-to-end.
            </h1>
            <p className="hero-sub text-xl text-muted-foreground mb-4 max-w-2xl leading-relaxed">
              Custom ecommerce websites, powerful dashboards, and performance-driven growth systems that turn traffic into predictable revenue.
            </p>
            <p className="hero-sub text-lg font-semibold mb-10">
              No guesswork. No disconnected marketing. Just one integrated system built for growth.
            </p>
            <div className="hero-buttons flex flex-wrap gap-4 mb-16">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 text-base h-12 px-6">
                Get a Growth Breakdown <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="border-border hover:border-primary hover:text-primary h-12 px-6 text-base">
                See Our Work
              </Button>
            </div>
          </div>

          <div className="border-t border-border pt-10">
            <p className="text-xs text-muted-foreground mb-8 uppercase tracking-widest font-medium">
              Trusted by ambitious ecommerce brands
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { value: '$50M+', label: 'Revenue Generated' },
                { value: '40+', label: 'Brands Scaled' },
                { value: '300%', label: 'Avg Growth Increase' },
                { value: '92%', label: 'Client Retention' },
              ].map((stat) => (
                <div key={stat.label} className="hero-stats">
                  <div className="text-4xl font-bold">{stat.value}</div>
                  <p className="text-sm text-muted-foreground mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Problem */}
      <section ref={problemRef} className="py-24 px-6 bg-foreground text-background">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl sm:text-5xl leading-tight mb-2">
            Most ecommerce brands don't have a traffic problem.
          </h2>
          <h2 className="text-4xl sm:text-5xl leading-tight text-primary mb-14">
            They have a system problem.
          </h2>

          <p className="text-lg text-background/60 mb-6">You can:</p>
          <div className="space-y-3 mb-10">
            {['Run ads', 'Improve your website', 'Send emails'].map((item) => (
              <div key={item} className="flex items-center gap-3">
                <X className="w-5 h-5 text-primary/50 flex-shrink-0" />
                <span className="text-xl font-medium text-background/40 line-through decoration-primary/40">{item}</span>
              </div>
            ))}
          </div>

          <p className="text-xl text-background/70 mb-8">
            But if they don't work together, growth always hits a ceiling.
          </p>
          <p className="text-2xl font-bold text-background mb-1">That's where we come in.</p>
          <p className="text-4xl font-bold text-primary">We build the entire engine.</p>
        </div>
      </section>

      {/* What We Do */}
      <section id="services" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div ref={servicesHeaderRef} className="mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">What We Do</span>
            <h2 className="text-4xl sm:text-5xl mt-3">One studio. Four systems.</h2>
          </div>

          <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[
              {
                icon: Globe,
                title: 'Custom Ecommerce Development',
                desc: "High-performance storefronts built for conversion, speed, and scalability. We design and develop ecommerce platforms that don't just look good—they sell.",
              },
              {
                icon: TrendingUp,
                title: 'Growth & Paid Ads Systems',
                desc: 'Meta + Google ad systems built for profitability, not vanity metrics. We focus on CAC, ROAS, and scalable acquisition loops.',
              },
              {
                icon: BarChart3,
                title: 'Custom Dashboards & Analytics',
                desc: 'Real-time business visibility. Track revenue, ad performance, customer behavior, and funnel leaks so decisions come from data, not guesswork.',
              },
              {
                icon: RefreshCw,
                title: 'Conversion & Retention Engine',
                desc: 'We optimize your entire funnel: landing pages, product pages, checkout flow, and email automation. More conversions. More repeat buyers.',
              },
            ].map((s) => (
              <div key={s.title} className="p-8 border border-border rounded-2xl hover:border-primary/50 hover:bg-primary/5 transition-all group">
                <s.icon className="w-10 h-10 text-primary mb-5" />
                <h3 className="text-xl font-bold mb-3">{s.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Work */}
      <section id="how-we-work" className="py-24 px-6 bg-muted/40">
        <div className="max-w-6xl mx-auto">
          <div ref={howWeWorkHeaderRef} className="mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Process</span>
            <h2 className="text-4xl sm:text-5xl mt-3">Simple system. Serious execution.</h2>
          </div>

          <div ref={howWeWorkRef} className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                step: '01',
                title: 'Audit & Opportunity Mapping',
                desc: "We break down your entire business: traffic, funnel, product, retention, ads. We find what's leaking money.",
                points: ['Traffic analysis', 'Funnel breakdown', 'Product + retention audit', 'Ad structure review'],
              },
              {
                step: '02',
                title: 'Build the System',
                desc: 'We design and develop everything connected.',
                points: ['Ecommerce platform', 'Tracking + dashboards', 'Ad structure', 'Conversion funnels'],
              },
              {
                step: '03',
                title: 'Scale & Optimize',
                desc: 'We don\'t "launch and leave". We test aggressively, optimize weekly, and scale what prints profit.',
                points: ['Weekly optimization', 'Aggressive testing', 'Scale winning channels', 'Monthly reporting'],
              },
            ].map((step) => (
              <div key={step.step}>
                <div className="text-7xl font-bold text-primary/15 leading-none mb-4">{step.step}</div>
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm mb-5 leading-relaxed">{step.desc}</p>
                <ul className="space-y-2">
                  {step.points.map((p) => (
                    <li key={p} className="flex items-center gap-2 text-sm">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Results */}
      <section id="results" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div ref={resultsHeaderRef} className="mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Results</span>
            <h2 className="text-4xl sm:text-5xl mt-3">Real numbers. Real scale.</h2>
          </div>

          <div ref={resultsMetricsRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
            {[
              { value: '300%', label: 'Average Revenue Growth', sub: '12 months' },
              { value: '45%', label: 'Conversion Rate Increase', sub: 'Avg across clients' },
              { value: '2.5x', label: 'ROAS Improvement', sub: 'Paid ad accounts' },
              { value: '38%', label: 'Lower Acquisition Cost', sub: 'After optimization' },
            ].map((m) => (
              <div key={m.label} className="p-6 bg-primary/5 border border-primary/20 rounded-2xl">
                <div className="text-4xl font-bold text-primary">{m.value}</div>
                <p className="font-semibold text-sm mt-1 mb-1">{m.label}</p>
                <p className="text-xs text-muted-foreground">{m.sub}</p>
              </div>
            ))}
          </div>

          {/* Case Study */}
          <div ref={caseStudyRef} className="border border-border rounded-2xl overflow-hidden">
            <div className="bg-primary/10 border-b border-border px-8 py-3">
              <span className="text-xs font-bold uppercase tracking-widest text-primary">Case Study</span>
            </div>
            <div className="p-8 md:p-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h3 className="text-3xl font-bold mb-4">From $2M → $8.5M in 18 Months</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  A mid-market ecommerce brand was stuck at a revenue plateau with rising ad costs and weak retention. We rebuilt their system from scratch.
                </p>
                <p className="text-sm font-semibold mb-3 uppercase tracking-wider text-muted-foreground">What changed:</p>
                <ul className="space-y-3 mb-0">
                  {[
                    'Redesigned conversion-focused storefront',
                    'Rebuilt paid ads structure for profitability',
                    'Implemented retention email automation',
                    'Created performance tracking dashboard',
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3 text-sm">
                      <Check className="w-4 h-4 text-primary flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: '1.2% → 2.8%', label: 'Conversion rate' },
                  { value: '4.2x', label: 'Scaled ad spend profitably' },
                  { value: '22%', label: 'Revenue from email alone' },
                  { value: '+325%', label: 'Total revenue growth' },
                ].map((r) => (
                  <div key={r.label} className="bg-primary/5 border border-primary/20 rounded-xl p-5 text-center">
                    <div className="text-2xl font-bold text-primary">{r.value}</div>
                    <p className="text-xs text-muted-foreground mt-1 leading-snug">{r.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Works */}
      <section ref={whyItWorksRef} className="py-24 px-6 bg-foreground text-background">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-primary mb-6 inline-block">
            Why It Works
          </span>
          <h2 className="text-4xl sm:text-5xl mb-4">
            Because we don't treat your business like separate pieces.
          </h2>
          <p className="text-lg text-background/60 mb-12">We connect everything:</p>

          <div ref={chainRef} className="flex flex-wrap items-center justify-center gap-y-3 gap-x-1">
            {['Traffic', 'Storefront', 'Conversion', 'Retention', 'Analytics', 'Scaling'].map((item, i, arr) => (
              <div key={item} className="flex items-center gap-1">
                <span className="bg-primary/20 text-primary px-4 py-2 rounded-full text-sm font-semibold border border-primary/30">
                  {item}
                </span>
                {i < arr.length - 1 && <ArrowRight className="w-4 h-4 text-primary/50 flex-shrink-0" />}
              </div>
            ))}
          </div>

          <p className="text-2xl font-bold text-primary mt-12">
            That's how modern ecommerce actually grows.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} id="contact" className="py-24 px-6">
        <div className="max-w-xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl mb-6">Ready to build a real growth system?</h2>
          <p className="text-lg text-muted-foreground mb-4">If you're tired of:</p>
          <ul className="space-y-2 mb-8 text-left max-w-xs mx-auto">
            {["Guessing what's working", 'Wasting ad spend', 'Hitting revenue ceilings'].map((pain) => (
              <li key={pain} className="flex items-center gap-2 text-muted-foreground text-sm">
                <X className="w-4 h-4 text-primary/50 flex-shrink-0" />
                {pain}
              </li>
            ))}
          </ul>
          <p className="text-2xl font-bold mb-8">Let's fix the system.</p>
          <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground gap-2 text-base h-12 px-8 w-full sm:w-auto">
            Get Your Growth Breakdown <ArrowRight className="w-4 h-4" />
          </Button>
          <p className="text-sm text-muted-foreground mt-4">
            We'll analyze your current setup and show exactly what's blocking scale.
          </p>

          <div className="mt-12 pt-8 border-t border-border space-y-1">
            <p className="font-semibold">hello@scalefy.com</p>
            <p className="text-sm text-muted-foreground">Schedule a call anytime</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer ref={footerRef} className="border-t border-border py-14 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
            <div>
              <div className="text-2xl font-bold mb-3">Scalefy</div>
              <p className="text-muted-foreground max-w-sm leading-relaxed text-sm">
                We build and scale ecommerce systems that convert traffic into predictable revenue.
              </p>
            </div>
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-muted-foreground mb-4">Services</p>
              <div className="flex flex-wrap gap-2 mb-6">
                {['Strategy', 'Development', 'Growth', 'Analytics', 'Optimization'].map((s) => (
                  <span key={s} className="text-sm text-muted-foreground bg-muted/60 border border-border px-3 py-1 rounded-full">
                    {s}
                  </span>
                ))}
              </div>
              <div className="space-y-1 text-sm text-muted-foreground">
                <p>hello@scalefy.com</p>
                <p>Schedule a call anytime</p>
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
            <p>© 2026 Scalefy. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-foreground transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-foreground transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
