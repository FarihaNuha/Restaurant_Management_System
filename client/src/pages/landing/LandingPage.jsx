import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ROUTES } from '@/router/routes'
import Button from '@/components/ui/button'
import { FeatureCard, PricingCard } from '@/components/cards'
import { ScrollReveal, Parallax, HoverTilt } from '@/components/animation'
import GlassPanel from '@/components/ui/glass-panel'
import { ANIMATION_VARIANTS } from '@/lib/tokens'

const features = [
  { icon: 'point_of_sale', title: 'Fluid POS', description: 'A tactile, lightning-fast interface designed for high-pressure service. One-tap modifications and instant kitchen syncing.' },
  { icon: 'local_fire_department', title: 'Kitchen Command', description: 'Visual order management with intelligent pacing. Ensure every plate arrives at the peak of perfection.' },
  { icon: 'query_stats', title: 'AI Analytics', description: 'Predictive inventory and labor forecasting. Data-driven insights that help you maintain your Michelin standards.' },
]

const tiers = [
  { name: 'Essential', price: '$299', features: ['Up to 5 POS Stations', 'Standard Inventory'], highlighted: false },
  { name: 'Michelin Edition', price: '$899', features: ['Unlimited POS & Mobile', 'Real-time Inventory AI', '24/7 Priority Concierge', 'White-label Loyalty App'], highlighted: true, badge: 'Most Prestigious', actionLabel: 'Ascend to Michelin' },
  { name: 'Corporate', price: 'Custom', features: ['Multi-location Sync', 'Custom ERP Integration', 'Dedicated Solutions Team'], highlighted: false, period: '', actionLabel: 'Contact Sales' },
]

export default function LandingPage() {
  return (
    <div className="bg-surface text-on-surface overflow-x-hidden">
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="bg-surface/80 backdrop-blur-[24px] border-b border-white/10 fixed w-full top-0 z-50 h-20 px-margin-safe flex justify-between items-center"
      >
        <div className="flex items-center gap-12">
          <span className="font-headline text-headline-md font-bold tracking-tighter text-primary">Epicure RMS</span>
          <nav className="hidden md:flex gap-8">
            <a className="text-primary font-bold border-b-2 border-primary pb-1" href="#">Home</a>
            <a className="text-on-surface-variant hover:text-on-surface transition-colors" href="#features">Features</a>
            <a className="text-on-surface-variant hover:text-on-surface transition-colors" href="#pricing">Pricing</a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Link to={ROUTES.LOGIN}><Button variant="ghost">Sign In</Button></Link>
          <Link to={ROUTES.REGISTER}><Button>Get Started</Button></Link>
        </div>
      </motion.header>

      <main>
        <section className="relative h-screen min-h-[800px] flex items-center overflow-hidden bg-surface-container-lowest pt-20">
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-transparent z-10" />
          <div className="absolute inset-0 hero-gradient" />

          <div className="relative z-20 w-full px-margin-safe max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <motion.div className="flex-1 text-left space-y-8" variants={ANIMATION_VARIANTS.reveal} initial="hidden" animate="visible">
              <GlassPanel className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/20 text-primary">
                <span className="material-symbols-outlined text-lg" style={{ fontVariationSettings: "'FILL' 1" }}>stars</span>
                <span className="font-label text-label-sm uppercase tracking-widest">Michelin Registry Edition</span>
              </GlassPanel>
              <h1 className="font-display text-display-lg lg:text-[72px] leading-tight text-on-surface">
                The Future of <span className="text-primary italic">Fine Dining</span> Operations
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant max-w-xl">
                Streamline your establishment with digital alchemy. Real-time kitchen management, AI-driven inventory, and POS systems designed for the world's most demanding culinary spaces.
              </p>
              <div className="flex flex-wrap gap-6 pt-4">
                <Link to={ROUTES.REGISTER}>
                  <Button variant="neumorphic" size="xl">Start Managing</Button>
                </Link>
                <Button variant="glass" size="xl">Book Demo</Button>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="features" className="py-32 px-margin-safe">
          <div className="max-w-7xl mx-auto">
            <ScrollReveal>
              <div className="text-center mb-24">
                <h2 className="font-headline text-headline-lg text-primary mb-4">Orchestrated Precision</h2>
                <p className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                  A seamless ecosystem of tools designed to harmonize front-of-house elegance with back-of-house efficiency.
                </p>
              </div>
            </ScrollReveal>
            <motion.div className="grid grid-cols-1 md:grid-cols-3 gap-8" variants={ANIMATION_VARIANTS.staggerContainer} initial="hidden" whileInView="visible" viewport={{ once: true }}>
              {features.map((f, i) => (
                <motion.div key={i} variants={ANIMATION_VARIANTS.staggerItem}>
                  <FeatureCard {...f} />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="pricing" className="py-32 px-margin-safe bg-surface-container-lowest relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full" />
          <div className="max-w-7xl mx-auto relative z-10">
            <ScrollReveal>
              <div className="text-center mb-24">
                <h2 className="font-headline text-headline-lg text-on-surface mb-4">Select Your Tier</h2>
                <p className="font-body text-body-lg text-on-surface-variant">Scaled for elite hospitality standards.</p>
              </div>
            </ScrollReveal>
            <div className="flex flex-col lg:flex-row gap-8 items-stretch">
              {tiers.map((tier, i) => (
                <ScrollReveal key={i} delay={i * 0.1}>
                  <HoverTilt maxTilt={5}>
                    <PricingCard {...tier} />
                  </HoverTilt>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 px-margin-safe overflow-hidden">
          <ScrollReveal>
            <div className="max-w-5xl mx-auto glass-panel p-16 rounded-[48px] border border-white/10 text-center relative overflow-hidden">
              <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary/20 blur-[100px] rounded-full" />
              <h2 className="font-display text-display-lg text-on-surface mb-8">Ready to Elevate Your Service?</h2>
              <p className="font-body text-body-lg text-on-surface-variant mb-12 max-w-2xl mx-auto">
                Join the ranks of the world's finest restaurants already using Epicure.
              </p>
              <Link to={ROUTES.REGISTER}>
                <Button variant="neumorphic" size="xl">Get Started Today</Button>
              </Link>
            </div>
          </ScrollReveal>
        </section>
      </main>

      <footer className="bg-surface-container-lowest py-20 px-margin-safe border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center text-on-surface-variant text-body-md">
          <p>&copy; 2024 Epicure RMS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
