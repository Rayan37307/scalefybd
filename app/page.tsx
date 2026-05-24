'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { ArrowRight, BarChart3, Zap, TrendingUp, CheckCircle } from 'lucide-react'

export default function Home() {
  return (
    <main className="bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-lg">S</span>
            </div>
            <span className="font-bold text-xl">Scalefy</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <Link href="#approach" className="text-sm hover:text-muted-foreground transition">Approach</Link>
            <Link href="#services" className="text-sm hover:text-muted-foreground transition">Services</Link>
            <Link href="#results" className="text-sm hover:text-muted-foreground transition">Results</Link>
            <Link href="#contact" className="text-sm hover:text-muted-foreground transition">Contact</Link>
          </div>
          <Button className="bg-primary hover:bg-primary/90 text-primary-foreground">Get Started</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden pt-20 pb-32 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="flex flex-col gap-8">
              <div className="inline-block">
                <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Growth Agency</span>
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight text-pretty">
                We Scale Ecommerce Brands Past Their <span className="text-primary">Growth Plateaus</span>
              </h1>
              
              <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                Over <strong className="text-foreground">$50M+ generated for 40+ brands</strong> through data-driven ad strategy and conversion optimization. We turn growth barriers into breakthrough opportunities.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-base gap-2">
                  Schedule Consultation <ArrowRight className="w-4 h-4" />
                </Button>
                <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
                  See Our Work
                </Button>
              </div>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 pt-8 border-t border-border">
                <div>
                  <div className="text-3xl font-bold">300%</div>
                  <p className="text-sm text-muted-foreground">Avg Revenue Growth</p>
                </div>
                <div>
                  <div className="text-3xl font-bold">40+</div>
                  <p className="text-sm text-muted-foreground">Brands Scaled</p>
                </div>
                <div>
                  <div className="text-3xl font-bold">$50M+</div>
                  <p className="text-sm text-muted-foreground">Generated Revenue</p>
                </div>
              </div>
            </div>

            {/* Right Visual - Revenue Growth Chart */}
            <div className="relative hidden lg:block h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl blur-3xl"></div>
              <div className="relative h-full bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl border border-border flex flex-col items-center justify-center p-8">
                {/* Simplified Line Chart */}
                <div className="w-full h-full flex flex-col justify-end gap-2 pb-6">
                  <div className="flex items-end justify-between gap-1 h-48">
                    {[2, 3, 4, 6, 8, 11, 14, 16, 18, 20, 22, 24].map((height, i) => (
                      <div key={i} className="flex-1 bg-primary/60 rounded-t transition-all hover:bg-primary" style={{height: `${height * 8}px`}}></div>
                    ))}
                  </div>
                  <div className="text-center mt-4">
                    <p className="text-sm font-semibold text-foreground">18-Month Revenue Growth</p>
                    <p className="text-xs text-muted-foreground mt-1">Average client trajectory: $2M → $8.5M</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section id="approach" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Approach</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine data-driven strategy with creative execution to unlock your ecommerce potential.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: TrendingUp,
                title: 'Strategic Audit',
                description: 'Deep dive into your business. We analyze your funnel, competitors, and market to identify growth opportunities.'
              },
              {
                icon: Zap,
                title: 'Custom Roadmap',
                description: 'Build a tailored growth plan. Quarter-by-quarter milestones designed specifically for your ecommerce goals.'
              },
              {
                icon: CheckCircle,
                title: 'Execution & Optimization',
                description: 'We implement, test, and optimize. From paid ads to conversion rate, every channel drives measurable results.'
              }
            ].map((step, idx) => (
              <div key={idx} className="relative p-8 bg-background border border-border rounded-xl hover:border-primary/50 transition group">
                <div className="absolute -top-4 -left-4 w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold text-sm">
                  {idx + 1}
                </div>
                <step.icon className="w-10 h-10 text-primary mb-4 group-hover:scale-110 transition" />
                <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold mb-4">Our Core Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A complete ecommerce growth toolkit. We handle strategy, execution, and optimization across the entire customer journey.
            </p>
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {[
              {
                title: 'Ecommerce Storefront & Dashboard Development',
                description: 'Custom-built storefronts and admin dashboards designed for conversion and operational efficiency.'
              },
              {
                title: 'Paid Advertising Management',
                description: 'Strategic Google & Meta ad campaigns optimized for profitability, not just volume.'
              },
              {
                title: 'Conversion Rate Optimization',
                description: 'Testing and optimization across product pages, checkout flows, and landing pages.'
              },
              {
                title: 'Email Marketing & Automation',
                description: 'Retention-focused email programs that drive repeat revenue and customer loyalty.'
              },
              {
                title: 'Funnel Analysis & Strategy',
                description: 'Deep-dive audits identifying bottlenecks and growth opportunities in your entire funnel.'
              },
              {
                title: 'Customer Analytics & Insights',
                description: 'Data strategy and dashboards that inform every growth decision we make.'
              }
            ].map((service, idx) => (
              <div key={idx} className="p-6 bg-background border border-border rounded-lg hover:border-primary/50 hover:shadow-lg transition group">
                <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition">{service.title}</h3>
                <p className="text-sm text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>

          {/* How We Work - Quick Overview */}
          <div className="bg-background border border-border rounded-xl p-8 md:p-12">
            <h3 className="text-2xl font-bold mb-8">How We Work</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  step: '1',
                  title: 'Audit & Strategy',
                  details: 'We analyze your business, identify gaps, and build a custom growth roadmap tailored to your goals.'
                },
                {
                  step: '2',
                  title: 'Implementation',
                  details: 'Our team executes across paid ads, conversion optimization, and retention—managing everything end-to-end.'
                },
                {
                  step: '3',
                  title: 'Testing & Optimization',
                  details: 'We continuously test, measure, and refine. Every tactic is tracked against your KPIs for measurable results.'
                }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col">
                  <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold mb-4">
                    {item.step}
                  </div>
                  <h4 className="text-lg font-bold mb-2">{item.title}</h4>
                  <p className="text-muted-foreground text-sm leading-relaxed">{item.details}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Results Section */}
      <section id="results" className="py-20 px-4 sm:px-6 lg:px-8 bg-primary text-primary-foreground">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl sm:text-5xl font-bold mb-16 text-center">Results That Speak</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { metric: '300%', label: 'Avg Revenue Increase', desc: 'Within 12 months' },
              { metric: '45%', label: 'Conversion Rate Lift', desc: 'Across all channels' },
              { metric: '2.5x', label: 'ROAS Improvement', desc: 'In paid advertising' },
              { metric: '92%', label: 'Client Retention', desc: 'Highest in industry' }
            ].map((result, idx) => (
              <div key={idx} className="text-center">
                <div className="text-5xl font-bold mb-2">{result.metric}</div>
                <h3 className="font-semibold mb-1">{result.label}</h3>
                <p className="text-primary-foreground/70 text-sm">{result.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Study Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative h-80 bg-gradient-to-br from-primary/10 to-accent/10 rounded-2xl border border-border overflow-hidden">
              {/* Before/After Revenue Comparison */}
              <div className="h-full flex items-center justify-center p-8">
                <div className="flex gap-8 w-full h-full items-end justify-center">
                  {/* Before */}
                  <div className="text-center">
                    <div className="w-24 h-32 bg-primary/30 rounded-t mb-3 flex items-end justify-center pb-2">
                      <span className="text-xs font-bold text-primary-foreground">$2M</span>
                    </div>
                    <p className="text-xs font-semibold text-foreground">Before</p>
                    <p className="text-2xs text-muted-foreground">Year 1</p>
                  </div>
                  
                  {/* Arrow */}
                  <div className="flex items-center gap-2 mb-8">
                    <div className="w-8 h-0.5 bg-primary"></div>
                    <ArrowRight className="w-5 h-5 text-primary flex-shrink-0" />
                    <div className="w-8 h-0.5 bg-primary"></div>
                  </div>
                  
                  {/* After */}
                  <div className="text-center">
                    <div className="w-24 h-64 bg-primary rounded-t mb-3 flex items-end justify-center pb-3">
                      <span className="text-sm font-bold text-primary-foreground">$8.5M</span>
                    </div>
                    <p className="text-xs font-semibold text-foreground">After</p>
                    <p className="text-2xs text-muted-foreground">18 months</p>
                  </div>
                </div>
              </div>
              
              {/* Growth percentage overlay */}
              <div className="absolute top-4 right-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-bold">
                +325% Growth
              </div>
            </div>
            
            <div className="flex flex-col gap-6">
              <div>
                <span className="text-sm font-semibold text-primary uppercase">Case Study</span>
                <h3 className="text-3xl sm:text-4xl font-bold mt-2">From $2M to $8.5M in 18 Months</h3>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                A mid-market fashion brand was plateauing at $2M annual revenue. We identified critical gaps in their funnel, optimized their ad spend strategy, and implemented a comprehensive email retention program.
              </p>

              <div className="space-y-4">
                {[
                  'Increased conversion rate from 1.2% to 2.8%',
                  'Reduced customer acquisition cost by 38%',
                  'Built email program generating 22% of revenue',
                  'Scaled paid ad budget 4.2x profitably'
                ].map((point, idx) => (
                  <div key={idx} className="flex gap-3">
                    <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p>{point}</p>
                  </div>
                ))}
              </div>

              <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground text-base gap-2 mt-4">
                View All Case Studies <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6">Ready to Scale?</h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Let&apos;s talk about your growth goals. Book a free consultation with our team to explore opportunities for your ecommerce business.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground text-base gap-2">
              Schedule Free Consultation <ArrowRight className="w-4 h-4" />
            </Button>
            <Button size="lg" variant="outline" className="border-primary text-primary hover:bg-primary/5">
              hello@scalefy.com
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground py-12 px-4 sm:px-6 lg:px-8 border-t border-primary/20">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-primary-foreground rounded flex items-center justify-center">
                  <span className="text-primary font-bold text-lg">S</span>
                </div>
                <span className="font-bold text-lg">Scalefy</span>
              </div>
              <p className="text-primary-foreground/70 text-sm">Growth agency for ambitious ecommerce brands.</p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li><Link href="#" className="hover:text-primary-foreground transition">About</Link></li>
                <li><Link href="#" className="hover:text-primary-foreground transition">Blog</Link></li>
                <li><Link href="#" className="hover:text-primary-foreground transition">Careers</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Services</h4>
              <ul className="space-y-2 text-sm text-primary-foreground/70">
                <li><Link href="#" className="hover:text-primary-foreground transition">Strategy</Link></li>
                <li><Link href="#" className="hover:text-primary-foreground transition">Analytics</Link></li>
                <li><Link href="#" className="hover:text-primary-foreground transition">Optimization</Link></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-sm text-primary-foreground/70 mb-2">hello@scalefy.com</p>
              <p className="text-sm text-primary-foreground/70">Schedule a call anytime</p>
            </div>
          </div>
          
          <div className="border-t border-primary-foreground/10 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-primary-foreground/70">
            <p>&copy; 2026 Scalefy. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="#" className="hover:text-primary-foreground transition">Privacy</Link>
              <Link href="#" className="hover:text-primary-foreground transition">Terms</Link>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
