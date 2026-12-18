import {
  ArrowRight,
  BadgeDollarSign,
  ClipboardCheck,
  Clock,
  Mail,
  Phone,
  Quote,
  Scissors,
  Shovel,
  Siren,
  Star,
  Truck,
  TreePine,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react"
import ThemeToggle from "../theme/ThemeToggle"
import Branches from "./Branches"
import MobileMenu, { type NavItem } from "./MobileMenu"
import boltBanner from "@/assets/images/bolt-banner-2.webp"
import boltMark from "@/assets/images/bolt-mark.webp"
import zachInTractor from "@/assets/images/zach-in-tractor.webp?w=800&format=webp"
import zachInTractorSet from "@/assets/images/zach-in-tractor.webp?w=400;600;800;1200&format=webp&as=srcset"

const PHONE = "(254) 424-2553"
const PHONE_HREF = "tel:2544242553"
const EMAIL = "zach@boltscape.com"

const NAV: NavItem[] = [
  { label: "Services", id: "services" },
  { label: "Why BOLT", id: "about" },
  { label: "Reviews", id: "reviews" },
  { label: "Contact", id: "contact" },
]

const SERVICES: { icon: LucideIcon; title: string; text: string }[] = [
  { icon: TreePine, title: "Tree Services", text: "Tree removal, trimming, pruning, and emergency tree services" },
  { icon: Scissors, title: "Landscaping", text: "Complete landscape design, installation, and maintenance" },
  { icon: Shovel, title: "Lawn Care", text: "Regular mowing, fertilization, and lawn maintenance services" },
  { icon: Truck, title: "Cleanup Services", text: "Debris removal, storm cleanup, and property maintenance" },
]

const BENEFITS: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: BadgeDollarSign,
    title: "Competitive Pricing",
    text: "Fair, transparent pricing with no hidden fees or surprises",
  },
  { icon: Users, title: "Expert Team", text: "Experienced professionals with specialized equipment" },
  { icon: ClipboardCheck, title: "Free Estimates", text: "No-obligation quotes for all services" },
  { icon: Siren, title: "Emergency Services", text: "24/7 emergency tree removal and storm cleanup" },
]

const REVIEWS = [
  {
    name: "Sarah M.",
    text: "BOLT did an amazing job removing a large oak tree from our backyard. Professional, efficient, and cleaned up everything perfectly.",
  },
  {
    name: "Mike R.",
    text: "Their landscaping work transformed our front yard completely. Highly recommend for anyone looking for quality work.",
  },
  {
    name: "Jennifer L.",
    text: "Fast response for emergency tree removal after the storm. Great communication and fair pricing.",
  },
]

// Index matches Date.getDay(): 0 is Sunday
const HOURS = [
  { label: "Sunday", time: "Emergency Services Only", days: [0] },
  { label: "Monday - Friday", time: "7:00 AM - 6:00 PM", days: [1, 2, 3, 4, 5] },
  { label: "Saturday", time: "8:00 AM - 4:00 PM", days: [6] },
]

const CALL_BUTTON =
  "inline-flex items-center justify-center gap-3 rounded-full bg-spark px-8 py-4 text-lg font-bold text-bolt-950 shadow-lg shadow-spark/20 transition hover:-translate-y-0.5 hover:bg-spark-600"

// The logo goes back to the top of the page and leaves the plain address (no #top) in the address bar
function goToTop(e: React.MouseEvent) {
  e.preventDefault()
  window.scrollTo({ top: 0, behavior: "smooth" })
  window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search)
}

const Home = () => {
  const today = new Date().getDay()

  return (
    <div className="site flex min-h-screen flex-col bg-white text-bolt-900 transition-colors dark:bg-bolt-950 dark:text-bolt-100">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-white/10 bg-bolt-950/85 text-white backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between gap-4 px-4">
          <a href="/" onClick={goToTop} className="flex min-w-0 items-center gap-3">
            <img src={boltMark} alt="" width={36} height={36} className="size-9 shrink-0" />
            <span className="min-w-0">
              <span className="block text-sm leading-tight font-bold sm:truncate sm:text-lg">
                Branch Out Landscape &amp; Trees
              </span>
              <span className="hidden text-xs font-semibold tracking-[0.3em] text-bolt-300 sm:block">BOLT</span>
            </span>
          </a>

          <nav aria-label="Main" className="hidden items-center gap-8 text-sm font-medium lg:flex">
            {NAV.map(item => (
              <a key={item.id} href={`#${item.id}`} className="text-white/80 transition hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1 sm:gap-2">
            <ThemeToggle />
            <a
              href={PHONE_HREF}
              className="hidden items-center gap-2 rounded-full bg-spark px-5 py-2 text-sm font-bold whitespace-nowrap text-bolt-950 transition hover:bg-spark-600 xl:inline-flex"
            >
              <Phone className="size-4" /> {PHONE}
            </a>
            <a
              href={PHONE_HREF}
              aria-label={`Call ${PHONE}`}
              className="inline-flex size-10 items-center justify-center rounded-full bg-spark text-bolt-950 transition hover:bg-spark-600 xl:hidden"
            >
              <Phone className="size-4" />
            </a>
            <MobileMenu items={NAV} phone={PHONE} phoneHref={PHONE_HREF} />
          </div>
        </div>
      </header>

      <main>
        {/* Hero */}
        <section id="top" className="relative isolate overflow-hidden bg-bolt-950 text-white">
          <div className="absolute inset-0 -z-10 bg-[radial-gradient(60%_70%_at_78%_35%,rgba(23,97,99,0.55),transparent_70%)]" />
          <Branches className="absolute inset-x-0 bottom-0 -z-10 h-[26rem] w-full text-bolt-300/20 [mask-image:linear-gradient(to_top,black_35%,transparent)]" />
          <div className="container mx-auto grid items-center gap-12 px-4 py-16 md:py-24 lg:grid-cols-[1.15fr_1fr] lg:py-28">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-spark/40 bg-spark/10 px-4 py-1.5 text-sm font-semibold text-spark">
                <Zap className="size-4" />
                24/7 Emergency Tree Removal &amp; Storm Cleanup
              </p>
              <h1 className="mt-7 text-5xl leading-[1.02] font-black tracking-tight md:text-7xl">
                Professional <span className="text-spark">Tree &amp; Landscape</span> Services
              </h1>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-bolt-100/90 md:text-xl">
                Transform your outdoor space with BOLT's expert tree care, landscaping, and maintenance services. We
                bring years of experience and passion to every project.
              </p>
              <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
                <a href={PHONE_HREF} className={CALL_BUTTON}>
                  <Phone className="size-6" />
                  Call Now to Get a Free Quote
                </a>
                <a
                  href="#services"
                  className="inline-flex items-center justify-center gap-2 rounded-full px-6 py-4 text-lg font-semibold text-white/90 transition hover:text-spark"
                >
                  Our Services <ArrowRight className="size-5" />
                </a>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div aria-hidden="true" className="absolute -inset-4 rounded-[2.5rem] bg-bolt-600/30 blur-3xl" />
              <img
                src={boltBanner}
                alt="BOLT - Branch Out Landscape & Trees"
                width={600}
                height={600}
                className="relative w-full rounded-[2rem] shadow-2xl ring-1 ring-white/15"
              />
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="scroll-mt-16 bg-white py-20 transition-colors md:py-28 dark:bg-bolt-950">
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">Our Services</h2>
              <p className="mt-4 text-xl text-bolt-700 dark:text-bolt-300">
                From tree removal to complete landscape design, we offer comprehensive outdoor services
              </p>
            </div>

            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {SERVICES.map(({ icon: Icon, title, text }) => (
                <div
                  key={title}
                  className="group rounded-2xl border border-bolt-100 bg-bolt-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-spark hover:shadow-xl dark:border-bolt-800 dark:bg-bolt-900 dark:hover:shadow-spark/5"
                >
                  <span className="flex size-14 items-center justify-center rounded-xl bg-bolt-900 text-spark transition-colors group-hover:bg-spark group-hover:text-bolt-950 dark:bg-bolt-800">
                    <Icon className="size-7" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold">{title}</h3>
                  <p className="mt-2 leading-relaxed text-bolt-700 dark:text-bolt-300">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Why choose us */}
        <section id="about" className="scroll-mt-16 bg-bolt-50 py-20 transition-colors md:py-28 dark:bg-bolt-900">
          <div className="container mx-auto grid items-center gap-14 px-4 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-4 translate-y-4 rounded-[2rem] border-2 border-spark/70"
              />
              <img
                src={zachInTractor}
                srcSet={zachInTractorSet}
                sizes="(min-width: 1024px) 560px, (min-width: 480px) 448px, calc(100vw - 2rem)"
                alt="BOLT team member operating professional tree service equipment with specialized tractor and bucket lift"
                width={500}
                height={662}
                className="relative aspect-[4/5] w-full rounded-[2rem] object-cover object-top shadow-2xl"
              />
            </div>

            <div>
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">Why Choose BOLT?</h2>
              <p className="mt-5 text-lg leading-relaxed text-bolt-700 dark:text-bolt-300">
                With years of experience in the landscaping and tree service industry, we're committed to delivering
                exceptional results for every client.
              </p>

              <ul className="mt-9 grid gap-5 sm:grid-cols-2">
                {BENEFITS.map(({ icon: Icon, title, text }) => (
                  <li
                    key={title}
                    className="rounded-2xl border border-bolt-100 bg-white p-5 dark:border-bolt-800 dark:bg-bolt-950"
                  >
                    <span className="flex size-11 items-center justify-center rounded-lg bg-spark/20 text-bolt-900 dark:text-spark">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="mt-4 font-bold">{title}</h3>
                    <p className="mt-1 text-bolt-700 dark:text-bolt-300">{text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section id="reviews" className="scroll-mt-16 bg-white py-20 transition-colors md:py-28 dark:bg-bolt-950">
          <div className="container mx-auto px-4">
            <h2 className="max-w-2xl text-4xl font-black tracking-tight md:text-5xl">What Our Customers Say</h2>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {REVIEWS.map(review => (
                <figure
                  key={review.name}
                  className="relative flex flex-col rounded-2xl border border-bolt-100 bg-bolt-50 p-8 dark:border-bolt-800 dark:bg-bolt-900"
                >
                  <Quote aria-hidden="true" className="absolute top-6 right-6 size-10 text-spark/40" />
                  <div className="flex gap-1" aria-label="5 out of 5 stars" role="img">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="size-5 fill-spark text-spark" />
                    ))}
                  </div>
                  <blockquote className="mt-5 flex-1 text-lg leading-relaxed">“{review.text}”</blockquote>
                  <figcaption className="mt-6 flex items-center gap-3 font-semibold">
                    <span className="flex size-10 items-center justify-center rounded-full bg-bolt-900 text-sm text-spark dark:bg-bolt-800">
                      {review.name[0]}
                    </span>
                    {review.name}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section
          id="contact"
          className="relative isolate scroll-mt-16 overflow-hidden bg-bolt-900 py-20 text-white md:py-28"
        >
          <Branches className="absolute inset-x-0 bottom-0 -z-10 h-[24rem] w-full text-bolt-300/15 [mask-image:linear-gradient(to_top,black_30%,transparent)]" />
          <div className="container mx-auto px-4">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black tracking-tight md:text-5xl">Get Your Free Quote Today</h2>
              <p className="mt-4 text-xl text-bolt-300">
                Ready to transform your outdoor space? Contact us for a free consultation.
              </p>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-2">
              <div className="min-w-0 rounded-3xl border border-white/10 bg-bolt-800/60 p-5 backdrop-blur-sm sm:p-8">
                <h3 className="flex items-center gap-3 text-2xl font-bold">
                  <Mail className="size-6 text-spark" />
                  Contact Information
                </h3>
                <div className="mt-7 space-y-4">
                  <a
                    href={PHONE_HREF}
                    className="group flex items-center gap-4 rounded-2xl bg-bolt-900/70 p-4 transition hover:bg-bolt-900 sm:gap-5 sm:p-5"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-spark sm:size-14 text-bolt-950">
                      <Phone className="size-7" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-bolt-300">Phone</span>
                      <span className="block text-lg font-bold whitespace-nowrap group-hover:text-spark min-[400px]:text-2xl sm:text-3xl">
                        {PHONE}
                      </span>
                    </span>
                  </a>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="group flex items-center gap-4 rounded-2xl bg-bolt-900/70 p-4 transition hover:bg-bolt-900 sm:gap-5 sm:p-5"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-bolt-700 sm:size-14 text-spark">
                      <Mail className="size-7" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-bolt-300">Email</span>
                      <span className="block text-sm font-bold break-words group-hover:text-spark min-[400px]:text-lg sm:text-2xl">
                        {EMAIL}
                      </span>
                    </span>
                  </a>
                </div>
              </div>

              <div className="min-w-0 rounded-3xl border border-white/10 bg-bolt-800/60 p-5 backdrop-blur-sm sm:p-8">
                <h3 className="flex items-center gap-3 text-2xl font-bold">
                  <Clock className="size-6 text-spark" />
                  Business Hours
                </h3>
                <div className="mt-7 space-y-3">
                  {HOURS.map(row => {
                    const isToday = row.days.includes(today)
                    return (
                      <div
                        key={row.label}
                        className={`flex flex-wrap items-center justify-between gap-x-4 gap-y-1 rounded-2xl p-5 ${
                          isToday ? "bg-spark/15 ring-1 ring-spark/50" : "bg-bolt-900/70"
                        }`}
                      >
                        <span className="flex items-center gap-2 font-bold">
                          {row.label}
                          {isToday && (
                            <span className="rounded-full bg-spark px-2 py-0.5 text-xs font-bold text-bolt-950">
                              Today
                            </span>
                          )}
                        </span>
                        <span className="text-bolt-300">{row.time}</span>
                      </div>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-bolt-950 py-10 text-white">
        <div className="container mx-auto flex flex-col items-center justify-between gap-6 px-4 md:flex-row">
          <div className="flex items-center gap-3">
            <img src={boltMark} alt="" width={40} height={40} className="size-10" />
            <div>
              <p className="font-bold">Branch Out Landscape &amp; Trees</p>
              <p className="text-sm text-bolt-300">Professional Tree &amp; Landscape Services</p>
            </div>
          </div>

          <div className="text-center md:text-right">
            <p className="text-sm text-bolt-300">
              Website engineered by{" "}
              <a
                href="https://geelinsky.com"
                className="text-white underline underline-offset-4 transition hover:text-spark"
                target="_blank"
                rel="noopener noreferrer"
              >
                Garrett Polinsky
              </a>
            </p>
            <p className="mt-1 text-xs text-bolt-300/80">
              © {new Date().getFullYear()} Branch Out Landscape &amp; Trees. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home
