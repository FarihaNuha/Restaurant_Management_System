import { Link } from 'react-router-dom'
import { ROUTES } from '@/router/routes'
import { Button } from '@/components/ui/button'

export default function LandingPage() {
  return (
    <div className="bg-surface text-on-surface">
      <header className="bg-surface/80 backdrop-blur-[24px] border-b border-white/10 fixed w-full top-0 z-50 h-20 px-margin-safe flex justify-between items-center">
        <div className="flex items-center gap-12">
          <span className="font-headline text-headline-md font-bold tracking-tighter text-primary">
            Epicure RMS
          </span>
          <nav className="hidden md:flex gap-8">
            <a className="text-primary font-bold border-b-2 border-primary pb-1" href="#">
              Home
            </a>
            <a className="text-on-surface-variant hover:text-on-surface transition-colors" href="#features">
              Features
            </a>
            <a className="text-on-surface-variant hover:text-on-surface transition-colors" href="#pricing">
              Pricing
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <Link to={ROUTES.LOGIN}>
            <Button variant="ghost">Sign In</Button>
          </Link>
          <Link to={ROUTES.REGISTER}>
            <Button>Get Started</Button>
          </Link>
        </div>
      </header>

      <main>
        <section className="relative h-screen min-h-[800px] flex items-center overflow-hidden bg-surface-container-lowest pt-20">
          <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/80 to-transparent" />
          <div className="absolute inset-0" style={{
            background: 'radial-gradient(circle at 50% 50%, rgba(255, 134, 0, 0.1) 0%, transparent 70%)'
          }} />

          <div className="relative z-10 w-full px-margin-safe max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 text-left space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 glass-panel rounded-full border border-primary/20 text-primary">
                <span className="material-symbols-outlined text-lg">stars</span>
                <span className="font-label text-label-sm uppercase tracking-widest">
                  Michelin Registry Edition
                </span>
              </div>
              <h1 className="font-display text-display-lg lg:text-[72px] leading-tight text-on-surface">
                The Future of{' '}
                <span className="text-primary italic">Fine Dining</span> Operations
              </h1>
              <p className="font-body text-body-lg text-on-surface-variant max-w-xl">
                Streamline your establishment with digital alchemy. Real-time kitchen management,
                AI-driven inventory, and POS systems designed for the world's most demanding culinary spaces.
              </p>
              <div className="flex flex-wrap gap-6 pt-4">
                <Link to={ROUTES.REGISTER}>
                  <Button size="lg" className="text-lg px-10 py-4">
                    Start Managing
                    <span className="material-symbols-outlined ml-2">arrow_forward</span>
                  </Button>
                </Link>
                <Button variant="outline" size="lg" className="text-lg px-10 py-4">
                  Book Demo
                </Button>
              </div>
            </div>
          </div>
        </section>

        <section id="features" className="py-32 px-margin-safe">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-24">
              <h2 className="font-headline text-headline-lg text-primary mb-4">
                Orchestrated Precision
              </h2>
              <p className="font-body text-body-lg text-on-surface-variant max-w-2xl mx-auto">
                A seamless ecosystem of tools designed to harmonize front-of-house elegance with
                back-of-house efficiency.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  icon: 'point_of_sale',
                  title: 'Fluid POS',
                  desc: 'A tactile, lightning-fast interface designed for high-pressure service.',
                },
                {
                  icon: 'local_fire_department',
                  title: 'Kitchen Command',
                  desc: 'Visual order management with intelligent pacing for peak perfection.',
                },
                {
                  icon: 'query_stats',
                  title: 'AI Analytics',
                  desc: 'Predictive inventory and labor forecasting for Michelin standards.',
                },
              ].map((feature, i) => (
                <div
                  key={i}
                  className="glass-panel p-panel-padding rounded-[32px] group hover:bg-white/5 transition-all duration-500"
                >
                  <div className="w-16 h-16 bg-surface-container-high rounded-2xl flex items-center justify-center mb-8 border border-white/5 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined text-primary text-4xl">
                      {feature.icon}
                    </span>
                  </div>
                  <h3 className="font-headline text-headline-md text-on-surface mb-4">
                    {feature.title}
                  </h3>
                  <p className="font-body text-body-md text-on-surface-variant mb-8">{feature.desc}</p>
                  <div className="h-1 w-0 bg-primary group-hover:w-full transition-all duration-500" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="pricing" className="py-32 px-margin-safe bg-surface-container-lowest relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 blur-[120px] rounded-full" />
          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-24">
              <h2 className="font-headline text-headline-lg text-on-surface mb-4">Select Your Tier</h2>
              <p className="font-body text-body-lg text-on-surface-variant">
                Scaled for elite hospitality standards.
              </p>
            </div>
            <div className="flex flex-col lg:flex-row gap-8 items-stretch">
              {[
                {
                  name: 'Essential',
                  price: '$299',
                  features: ['Up to 5 POS Stations', 'Standard Inventory'],
                  highlighted: false,
                },
                {
                  name: 'Michelin Edition',
                  price: '$899',
                  features: [
                    'Unlimited POS & Mobile',
                    'Real-time Inventory AI',
                    '24/7 Priority Concierge',
                    'White-label Loyalty App',
                  ],
                  highlighted: true,
                },
                {
                  name: 'Corporate',
                  price: 'Custom',
                  features: ['Multi-location Sync', 'Custom ERP Integration', 'Dedicated Solutions Team'],
                  highlighted: false,
                },
              ].map((tier, i) => (
                <div
                  key={i}
                  className={
                    tier.highlighted
                      ? 'bg-surface-container-high p-[2px] rounded-[40px] shadow-[0_0_50px_rgba(255,183,125,0.1)]'
                      : 'glass-panel p-panel-padding rounded-[40px] border border-white/5 flex flex-col flex-1'
                  }
                >
                  <div
                    className={
                      tier.highlighted
                        ? 'bg-surface-container-high h-full w-full rounded-[38px] p-panel-padding flex flex-col border-2 border-primary/30 relative'
                        : 'flex flex-col flex-1'
                    }
                  >
                    {tier.highlighted && (
                      <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-on-primary-container px-6 py-1 rounded-full font-label text-label-sm font-bold uppercase tracking-widest">
                        Most Prestigious
                      </div>
                    )}
                    <span className="font-label text-label-sm uppercase tracking-widest text-on-surface-variant mb-4">
                      {tier.name}
                    </span>
                    <div className="mb-8">
                      <span className="font-display text-display-lg text-on-surface">{tier.price}</span>
                      {tier.price !== 'Custom' && (
                        <span className="text-on-surface-variant">/mo</span>
                      )}
                    </div>
                    <ul className="space-y-6 flex-grow">
                      {tier.features.map((f, j) => (
                        <li key={j} className="flex items-center gap-3 text-body-md">
                          <span className="material-symbols-outlined text-primary">check_circle</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Button
                      className="mt-12 w-full"
                      size="lg"
                      variant={tier.highlighted ? 'default' : 'outline'}
                    >
                      {tier.highlighted ? 'Ascend to Michelin' : 'Get Started'}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 px-margin-safe overflow-hidden">
          <div className="max-w-5xl mx-auto glass-panel p-16 rounded-[48px] border border-white/10 text-center relative overflow-hidden">
            <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-primary/20 blur-[100px] rounded-full" />
            <h2 className="font-display text-display-lg text-on-surface mb-8">
              Ready to Elevate Your Service?
            </h2>
            <p className="font-body text-body-lg text-on-surface-variant mb-12 max-w-2xl mx-auto">
              Join the ranks of the world's finest restaurants already using Epicure to master the
              art of the dining experience.
            </p>
            <Link to={ROUTES.REGISTER}>
              <Button size="lg" className="text-lg px-12 py-5 rounded-2xl">
                Get Started Today
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <footer className="bg-surface-container-lowest py-20 px-margin-safe border-t border-white/5">
        <div className="max-w-7xl mx-auto text-center text-on-surface-variant">
          <p>&copy; 2024 Epicure RMS. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
