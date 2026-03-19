import Link from 'next/link'
import { ArrowRight, Package, Clock, Star, BookOpen } from 'lucide-react'

export default function HomePage() {
  const features = [
    { icon: Package, title: 'Hostel Delivery', desc: 'Delivered right to your room door' },
    { icon: Clock, title: 'Fast Orders', desc: 'Same-day delivery to all 3 hostels' },
    { icon: Star, title: 'Quality Notes', desc: 'Curated, well-structured study material' },
  ]

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden">
        {/* Background glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-amber-500/5 rounded-full blur-[80px]" />
        </div>

        <div className="relative max-w-5xl mx-auto px-4 pt-16 pb-12 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-1.5 text-xs text-amber-400 font-medium mb-6 animate-fade-in">
            <BookOpen className="w-3.5 h-3.5" />
            Available for all 3 hostels
          </div>

          {/* Heading */}
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 leading-tight animate-fade-up">
            Study smarter,
            <br />
            <span className="text-amber-400">not harder.</span>
          </h1>

          <p className="text-white/50 text-base sm:text-lg max-w-md mx-auto mb-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            Get high-quality study notes delivered straight to your hostel room. No trips. No hassle.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <Link href="/store" className="btn-primary inline-flex items-center justify-center gap-2 text-base py-3 px-8">
              Browse Notes
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link href="/store" className="btn-outline inline-flex items-center justify-center gap-2 text-base py-3 px-8">
              View All Subjects
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-5xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {features.map(({ icon: Icon, title, desc }, i) => (
            <div
              key={title}
              className="card p-5 animate-fade-up"
              style={{ animationDelay: `${0.2 + i * 0.1}s`, opacity: 0 }}
            >
              <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center mb-3">
                <Icon className="w-5 h-5 text-amber-400" />
              </div>
              <h3 className="font-semibold text-white text-sm mb-1">{title}</h3>
              <p className="text-white/40 text-xs">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="max-w-5xl mx-auto px-4 pb-16">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-amber-500/10 via-amber-500/5 to-transparent border border-amber-500/20 p-8 text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent pointer-events-none" />
          <p className="text-white/40 text-xs font-medium uppercase tracking-wider mb-2">Ready to ace exams?</p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white mb-4">
            Order your notes today
          </h2>
          <Link href="/store" className="btn-primary inline-flex items-center gap-2">
            Go to Store <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
