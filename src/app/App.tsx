import { useState, useEffect } from "react"
import { Menu, X, Phone, MapPin, Clock, Star, ChevronRight, Award, GraduationCap, Scissors, Sparkles, Heart } from "lucide-react"
import { motion } from "motion/react"
import logo from "@/imports/image.png"
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback"

const NAV_ITEMS = ["Home", "About", "Services", "Bridal", "Training", "Gallery", "Contact"]

const SERVICES_DATA = [
  {
    icon: Scissors,
    category: "Hair",
    items: ["Hair Cutting", "Hair Coloring", "Balayage", "Ombre", "Blow Dry", "Hair Straightening", "Perms", "Hair Extensions", "Braids", "Shampoo & Conditioning"],
  },
  {
    icon: Sparkles,
    category: "Skin & Face",
    items: ["Facial", "Acne Treatments", "Bleaching", "Clean Makeup", "Make-up Services", "Makeup Classes", "Permanent Makeup"],
  },
  {
    icon: Heart,
    category: "Brows & Lashes",
    items: ["Eyebrow Threading", "Eyebrow Shaping", "Brow Lamination", "Eyelash Extensions", "Lash Lift", "Lash Perms"],
  },
  {
    icon: Sparkles,
    category: "Nails",
    items: ["Manicure", "Pedicure", "Acrylic Nails", "Nail Art"],
  },
  {
    icon: Heart,
    category: "Body & Waxing",
    items: ["Body Waxing", "Brazilian Waxing", "Arm Hair Removal", "Leg Hair Removal", "Lip Hair Removal", "Underarm Removal", "Laser Hair Removal"],
  },
  {
    icon: Award,
    category: "Wellness",
    items: ["Massage", "Aromatherapy", "Deep Tissue", "Foot Massage", "Head Massage"],
  },
]

const BRIDAL_PACKAGES = [
  {
    name: "Noor Classic Bridal",
    price: "PKR 15,000",
    includes: ["Full Bridal Makeup", "Hairstyling", "Hands & Feet Mehendi", "Pre-bridal Facial"],
  },
  {
    name: "Noor Premium Bridal",
    price: "PKR 25,000",
    includes: ["HD Airbrush Makeup", "Bridal Hairstyle", "Mehendi (Both Sides)", "3-Day Pre-bridal Package", "Eyebrow Shaping"],
    featured: true,
  },
  {
    name: "Noor Royal Package",
    price: "PKR 40,000",
    includes: ["Celebrity Airbrush Makeup", "Bridal + Family Hairstyling", "Full Mehendi Package", "7-Day Glow Treatment", "Nail Art", "Brow Lamination"],
  },
]

const TRAINING_COURSES = [
  {
    title: "Professional Makeup Artist",
    duration: "3 Months",
    fee: "PKR 18,000",
    desc: "From everyday looks to full bridal makeup mastery with hands-on practice.",
    icon: "💄",
  },
  {
    title: "Hair Styling & Coloring",
    duration: "2 Months",
    fee: "PKR 15,000",
    desc: "Cuts, color theory, balayage, keratin treatments & advanced techniques.",
    icon: "✂️",
  },
  {
    title: "Skin Care & Facial Specialist",
    duration: "6 Weeks",
    fee: "PKR 12,000",
    desc: "Facials, acne treatments, dermaplaning & skin analysis.",
    icon: "🌿",
  },
  {
    title: "Nail Art & Extensions",
    duration: "4 Weeks",
    fee: "PKR 8,000",
    desc: "Manicure, pedicure, acrylics, gel nails & intricate nail design.",
    icon: "💅",
  },
  {
    title: "Eyebrow & Lash Artistry",
    duration: "3 Weeks",
    fee: "PKR 7,000",
    desc: "Threading, lamination, lash lifts, tinting & shaping techniques.",
    icon: "👁️",
  },
  {
    title: "Complete Beauty Diploma",
    duration: "6 Months",
    fee: "PKR 45,000",
    desc: "Full professional diploma covering all beauty disciplines with certification.",
    icon: "🎓",
  },
]

const GALLERY = [
  { url: "https://images.unsplash.com/photo-1721324807083-e9ddaa99310e?w=500&h=650&fit=crop&auto=format", alt: "Pakistani bridal look" },
  { url: "https://images.unsplash.com/photo-1633681138600-295fcd688876?w=500&h=400&fit=crop&auto=format", alt: "Salon interior" },
  { url: "https://images.unsplash.com/photo-1707665231481-f0d3e1fceb0b?w=500&h=650&fit=crop&auto=format", alt: "Traditional bridal" },
  { url: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=500&h=420&fit=crop&auto=format", alt: "Facial treatment" },
  { url: "https://images.unsplash.com/photo-1721324807072-784ab8ddf166?w=500&h=650&fit=crop&auto=format", alt: "Pakistani bride" },
  { url: "https://images.unsplash.com/photo-1643684391140-c5056cfd3436?w=500&h=420&fit=crop&auto=format", alt: "Facial massage" },
  { url: "https://images.unsplash.com/photo-1707930897652-6ed8e2c33d99?w=500&h=650&fit=crop&auto=format", alt: "Salon ambiance" },
  { url: "https://images.unsplash.com/photo-1747847471528-7b95ea7a4c39?w=500&h=420&fit=crop&auto=format", alt: "Bridal pose" },
  { url: "https://images.unsplash.com/photo-1568107541751-b3f466a63827?w=500&h=650&fit=crop&auto=format", alt: "Salon chair" },
]

const REVIEWS = [
  { name: "Aisha Malik", text: "Absolutely stunning bridal makeup! I felt like a queen on my wedding day. The team at Noor is incredibly talented.", stars: 5 },
  { name: "Fatima Shah", text: "Best threading in Islamabad. They shape brows perfectly every time. Been coming for 3 years and never disappointed.", stars: 5 },
  { name: "Sana Raza", text: "Completed my makeup artist diploma here. The training is thorough and the teachers are professionals. Highly recommended!", stars: 5 },
]

export default function App() {
  const [navOpen, setNavOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState("Home")
  const [selectedGalleryImg, setSelectedGalleryImg] = useState<string | null>(null)
  const [formData, setFormData] = useState({ name: "", phone: "", service: "", message: "" })
  const [formSent, setFormSent] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const sections = NAV_ITEMS
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].toLowerCase().replace(" ", "-"))
        if (el) {
          const rect = el.getBoundingClientRect()
          if (rect.top <= 120) {
            setActiveSection(sections[i])
            break
          }
        }
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase().replace(" ", "-"))?.scrollIntoView({ behavior: "smooth" })
    setNavOpen(false)
  }

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setFormSent(true)
    setTimeout(() => setFormSent(false), 4000)
    setFormData({ name: "", phone: "", service: "", message: "" })
  }

  return (
    <div className="min-h-screen bg-background text-foreground" style={{ fontFamily: "'DM Sans', sans-serif" }}>

      {/* ── NAV ── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-[#0D0D0D]/95 backdrop-blur-md shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <button
            onClick={() => scrollTo("home")}
            className="flex items-center gap-3 group"
          >
            <img src={logo} alt="Noor Beauty Salon" className="h-12 w-12 object-contain rounded-full bg-white/10 p-0.5" />
            <div className="hidden sm:block">
              <div
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-white font-semibold text-base leading-tight"
              >
                Noor Beauty Salon
              </div>
              <div className="text-[#CF1F8A] text-xs tracking-widest uppercase">Parlour & Training Centre</div>
            </div>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase().replace(" ", "-"))}
                className={`px-4 py-2 text-sm transition-colors duration-200 rounded-sm ${
                  activeSection === item
                    ? "text-[#CF1F8A] font-medium"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="tel:03409449860"
              className="hidden md:flex items-center gap-2 bg-[#CF1F8A] text-white px-4 py-2 text-sm font-medium hover:bg-[#b01876] transition-colors"
            >
              <Phone size={14} />
              0340 9449860
            </a>
            <button
              onClick={() => setNavOpen(!navOpen)}
              className="lg:hidden text-white p-2"
              aria-label="Menu"
            >
              {navOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {navOpen && (
          <div className="lg:hidden bg-[#0D0D0D] border-t border-white/10">
            {NAV_ITEMS.map((item) => (
              <button
                key={item}
                onClick={() => scrollTo(item.toLowerCase().replace(" ", "-"))}
                className="block w-full text-left px-6 py-4 text-white/80 hover:text-[#CF1F8A] hover:bg-white/5 transition-colors text-sm border-b border-white/5"
              >
                {item}
              </button>
            ))}
            <a href="tel:03409449860" className="flex items-center gap-2 px-6 py-4 text-[#CF1F8A] text-sm">
              <Phone size={14} /> 0340 9449860
            </a>
          </div>
        )}
      </header>

      {/* ── HERO ── */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1633681138600-295fcd688876?w=1600&h=900&fit=crop&auto=format"
            alt="Noor Beauty Salon interior"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/60 to-black/80" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-black/40" />
        </div>

        <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="mb-8"
          >
            <img src={logo} alt="Noor Beauty Salon Logo" className="h-36 w-36 object-contain mx-auto rounded-full bg-white/5 backdrop-blur-sm border border-white/20 p-2" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-[#CF1F8A] tracking-[0.3em] uppercase text-xs mb-4 font-medium">Pakistan Town Phase 1, Islamabad</p>
            <h1
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-5xl md:text-7xl font-bold text-white leading-tight mb-4"
            >
              Noor Beauty
              <span className="block italic text-[#CF1F8A]">Salon</span>
            </h1>
            <p className="text-white/70 text-lg md:text-xl max-w-xl mx-auto leading-relaxed mb-8">
              Parlour & Training Centre — where beauty meets expertise. Islamabad's most trusted salon since years.
            </p>

            <div className="flex items-center justify-center gap-2 mb-10">
              {[1,2,3,4,5].map(i => (
                <Star key={i} size={16} fill="#CF1F8A" className="text-[#CF1F8A]" />
              ))}
              <span className="text-white font-semibold ml-1">4.9</span>
              <span className="text-white/50 text-sm">(278 reviews)</span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => scrollTo("contact")}
                className="bg-[#CF1F8A] text-white px-8 py-4 text-sm font-medium hover:bg-[#b01876] transition-all duration-300 tracking-wider uppercase"
              >
                Book Appointment
              </button>
              <button
                onClick={() => scrollTo("services")}
                className="border border-white/40 text-white px-8 py-4 text-sm font-medium hover:bg-white/10 transition-all duration-300 tracking-wider uppercase"
              >
                Our Services
              </button>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-white/40 to-transparent" />
        </div>
      </section>

      {/* ── STATS BAR ── */}
      <section className="bg-[#0D0D0D] py-10">
        <div className="max-w-5xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "4.9★", label: "Google Rating" },
            { value: "278+", label: "Happy Reviews" },
            { value: "50+", label: "Beauty Services" },
            { value: "100+", label: "Trained Artists" },
          ].map(({ value, label }) => (
            <div key={label}>
              <div
                style={{ fontFamily: "'Playfair Display', serif" }}
                className="text-3xl font-bold text-[#CF1F8A] mb-1"
              >
                {value}
              </div>
              <div className="text-white/50 text-xs tracking-widest uppercase">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section id="about" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="relative overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1707930897652-6ed8e2c33d99?w=700&h=850&fit=crop&auto=format"
                alt="Noor Salon interior"
                className="w-full h-[520px] object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-[#CF1F8A] p-8 text-white hidden md:block">
              <div style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl font-bold">Open</div>
              <div className="text-sm opacity-80 mt-1">Daily · 10am – 9pm</div>
            </div>
          </div>

          <div>
            <p className="text-[#CF1F8A] tracking-[0.3em] uppercase text-xs font-medium mb-4">Our Story</p>
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-4xl md:text-5xl font-bold text-foreground leading-tight mb-6"
            >
              Beauty is Our
              <span className="italic text-[#CF1F8A] block">Passion</span>
            </h2>
            <p className="text-muted-foreground text-base leading-relaxed mb-6">
              Noor Beauty Salon, Parlour & Training Centre is Islamabad's premier destination for beauty and grooming. Situated in Pakistan Town Phase 1, we have built our reputation on delivering exceptional results for every client who walks through our doors.
            </p>
            <p className="text-muted-foreground text-base leading-relaxed mb-8">
              From everyday grooming to show-stopping bridal transformations, our expert team of trained beauticians brings skill, creativity, and care to every appointment. We also take pride in shaping the next generation of beauty professionals through our certified training programmes.
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {[
                { icon: Award, text: "Certified Professionals" },
                { icon: Heart, text: "Bridal Specialists" },
                { icon: GraduationCap, text: "Beauty Training" },
                { icon: Sparkles, text: "Premium Products" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-secondary rounded-sm flex items-center justify-center flex-shrink-0">
                    <Icon size={14} className="text-[#CF1F8A]" />
                  </div>
                  <span className="text-sm text-foreground/80">{text}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <a href="tel:03409449860" className="flex items-center gap-2 text-[#CF1F8A] font-medium text-sm">
                <Phone size={16} /> 0340 9449860
              </a>
              <span className="text-border">|</span>
              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground text-sm hover:text-foreground transition-colors">
                <MapPin size={16} /> Street No 67, Pakistan Town
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section id="services" className="py-24 bg-muted">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#CF1F8A] tracking-[0.3em] uppercase text-xs font-medium mb-4">What We Offer</p>
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-4xl md:text-5xl font-bold text-foreground"
            >
              Our Services
            </h2>
            <div className="w-16 h-0.5 bg-[#CF1F8A] mx-auto mt-6" />
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
            {SERVICES_DATA.map(({ category, items }) => (
              <div key={category} className="bg-card p-8 hover:bg-secondary/30 transition-colors duration-300 group">
                <h3
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-xl font-semibold text-foreground mb-4 group-hover:text-[#CF1F8A] transition-colors"
                >
                  {category}
                </h3>
                <div className="w-8 h-0.5 bg-[#CF1F8A] mb-5 group-hover:w-16 transition-all duration-300" />
                <ul className="space-y-2">
                  {items.map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <ChevronRight size={12} className="text-[#CF1F8A] flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BRIDAL & MAKEUP ── */}
      <section id="bridal" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#CF1F8A] tracking-[0.3em] uppercase text-xs font-medium mb-4">Your Special Day</p>
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-4xl md:text-5xl font-bold text-foreground"
            >
              Bridal & Makeup
            </h2>
            <div className="w-16 h-0.5 bg-[#CF1F8A] mx-auto mt-6 mb-6" />
            <p className="text-muted-foreground max-w-xl mx-auto">
              Your wedding day deserves nothing less than perfection. Our bridal specialists craft looks that are timeless, camera-ready, and uniquely yours.
            </p>
          </div>

          {/* Bridal Feature Images */}
          <div className="grid md:grid-cols-3 gap-4 mb-16">
            {[
              "https://images.unsplash.com/photo-1721324807083-e9ddaa99310e?w=500&h=650&fit=crop&auto=format",
              "https://images.unsplash.com/photo-1747847471528-7b95ea7a4c39?w=500&h=650&fit=crop&auto=format",
              "https://images.unsplash.com/photo-1707665231481-f0d3e1fceb0b?w=500&h=650&fit=crop&auto=format",
            ].map((src, i) => (
              <div key={i} className="overflow-hidden group relative">
                <img
                  src={src}
                  alt={`Bridal look ${i + 1}`}
                  className="w-full h-80 md:h-[420px] object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>

          {/* Bridal Packages */}
          <div className="grid md:grid-cols-3 gap-6">
            {BRIDAL_PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`relative border p-8 ${
                  pkg.featured
                    ? "border-[#CF1F8A] bg-[#CF1F8A]/5"
                    : "border-border bg-card"
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#CF1F8A] text-white text-xs px-4 py-1 tracking-widest uppercase">
                    Most Popular
                  </div>
                )}
                <h3
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-xl font-semibold mb-2"
                >
                  {pkg.name}
                </h3>
                <div className="text-2xl font-bold text-[#CF1F8A] mb-5">{pkg.price}</div>
                <ul className="space-y-2.5">
                  {pkg.includes.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <span className="text-[#CF1F8A] mt-0.5">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => scrollTo("contact")}
                  className={`mt-8 w-full py-3 text-sm font-medium tracking-wider uppercase transition-colors ${
                    pkg.featured
                      ? "bg-[#CF1F8A] text-white hover:bg-[#b01876]"
                      : "border border-[#CF1F8A] text-[#CF1F8A] hover:bg-[#CF1F8A] hover:text-white"
                  }`}
                >
                  Book Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TRAINING COURSES ── */}
      <section id="training" className="py-24 bg-[#0D0D0D]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#CF1F8A] tracking-[0.3em] uppercase text-xs font-medium mb-4">Build Your Career</p>
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-4xl md:text-5xl font-bold text-white"
            >
              Training Courses
            </h2>
            <div className="w-16 h-0.5 bg-[#CF1F8A] mx-auto mt-6 mb-6" />
            <p className="text-white/50 max-w-xl mx-auto">
              Join our certified training programmes and launch your professional beauty career with confidence.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {TRAINING_COURSES.map((course) => (
              <div
                key={course.title}
                className="bg-white/5 border border-white/10 p-7 hover:border-[#CF1F8A]/60 hover:bg-[#CF1F8A]/5 transition-all duration-300 group"
              >
                <div className="text-3xl mb-4">{course.icon}</div>
                <h3
                  style={{ fontFamily: "'Playfair Display', serif" }}
                  className="text-lg font-semibold text-white mb-2 group-hover:text-[#CF1F8A] transition-colors"
                >
                  {course.title}
                </h3>
                <p className="text-white/50 text-sm leading-relaxed mb-5">{course.desc}</p>
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <div className="flex items-center gap-1.5 text-white/60 text-sm">
                    <Clock size={13} />
                    {course.duration}
                  </div>
                  <span className="text-[#CF1F8A] font-semibold text-sm">{course.fee}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-white/40 text-sm mb-4">Enrol today and receive a free starter kit</p>
            <button
              onClick={() => scrollTo("contact")}
              className="bg-[#CF1F8A] text-white px-8 py-4 text-sm font-medium hover:bg-[#b01876] transition-colors tracking-wider uppercase"
            >
              Enquire About Courses
            </button>
          </div>
        </div>
      </section>

      {/* ── GALLERY ── */}
      <section id="gallery" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <p className="text-[#CF1F8A] tracking-[0.3em] uppercase text-xs font-medium mb-4">Our Work</p>
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-4xl md:text-5xl font-bold text-foreground"
            >
              Gallery
            </h2>
            <div className="w-16 h-0.5 bg-[#CF1F8A] mx-auto mt-6" />
          </div>

          <div className="columns-2 md:columns-3 gap-4 space-y-4">
            {GALLERY.map(({ url, alt }, i) => (
              <div
                key={i}
                className="break-inside-avoid overflow-hidden cursor-pointer group relative"
                onClick={() => setSelectedGalleryImg(url)}
              >
                <img
                  src={url}
                  alt={alt}
                  className="w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-[#CF1F8A]/0 group-hover:bg-[#CF1F8A]/20 transition-colors duration-300" />
              </div>
            ))}
          </div>
        </div>

        {/* Lightbox */}
        {selectedGalleryImg && (
          <div
            className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedGalleryImg(null)}
          >
            <button className="absolute top-6 right-6 text-white/60 hover:text-white" onClick={() => setSelectedGalleryImg(null)}>
              <X size={28} />
            </button>
            <img
              src={selectedGalleryImg.replace("w=500", "w=900")}
              alt="Gallery preview"
              className="max-h-[85vh] max-w-full object-contain"
              onClick={e => e.stopPropagation()}
            />
          </div>
        )}
      </section>

      {/* ── REVIEWS ── */}
      <section className="py-20 bg-secondary">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-12">
            <p className="text-[#CF1F8A] tracking-[0.3em] uppercase text-xs font-medium mb-3">Client Love</p>
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-3xl font-bold text-foreground"
            >
              What Our Clients Say
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map(({ name, text, stars }) => (
              <div key={name} className="bg-card p-7 border border-border">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: stars }).map((_, i) => (
                    <Star key={i} size={14} fill="#CF1F8A" className="text-[#CF1F8A]" />
                  ))}
                </div>
                <p className="text-muted-foreground text-sm leading-relaxed mb-5 italic">"{text}"</p>
                <div className="font-medium text-foreground text-sm">{name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CONTACT ── */}
      <section id="contact" className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-16">
          {/* Left Info */}
          <div>
            <p className="text-[#CF1F8A] tracking-[0.3em] uppercase text-xs font-medium mb-4">Get In Touch</p>
            <h2
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-4xl md:text-5xl font-bold text-foreground mb-8"
            >
              Book Your
              <span className="italic text-[#CF1F8A] block">Appointment</span>
            </h2>
            <p className="text-muted-foreground mb-10 leading-relaxed">
              Ready for a transformation? Reach out to us to book a service, enquire about training, or get a bridal consultation.
            </p>

            <div className="space-y-6">
              <a href="tel:03409449860" className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-[#CF1F8A]/10 flex items-center justify-center flex-shrink-0 group-hover:bg-[#CF1F8A] transition-colors">
                  <Phone size={16} className="text-[#CF1F8A] group-hover:text-white transition-colors" />
                </div>
                <div>
                  <div className="font-medium text-foreground text-sm">Phone</div>
                  <div className="text-muted-foreground text-sm">0340 9449860</div>
                </div>
              </a>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#CF1F8A]/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={16} className="text-[#CF1F8A]" />
                </div>
                <div>
                  <div className="font-medium text-foreground text-sm">Location</div>
                  <div className="text-muted-foreground text-sm">Street No 67, Pakistan Town Phase 1<br />Pakistan Town, Islamabad</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#CF1F8A]/10 flex items-center justify-center flex-shrink-0">
                  <Clock size={16} className="text-[#CF1F8A]" />
                </div>
                <div>
                  <div className="font-medium text-foreground text-sm">Opening Hours</div>
                  <div className="text-muted-foreground text-sm">Open Daily · 10:00 AM – 9:00 PM</div>
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="mt-10 overflow-hidden bg-muted h-48 relative">
              <img
                src="https://images.unsplash.com/photo-1564564697030-676227ac3981?w=600&h=300&fit=crop&auto=format"
                alt="Salon location area"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="bg-[#CF1F8A] text-white px-4 py-2 text-xs font-medium flex items-center gap-2">
                  <MapPin size={12} /> Pakistan Town Phase 1, Islamabad
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="bg-card border border-border p-8 md:p-10">
            <h3
              style={{ fontFamily: "'Playfair Display', serif" }}
              className="text-2xl font-semibold mb-6"
            >
              Send Us a Message
            </h3>

            {formSent ? (
              <div className="text-center py-12">
                <div className="text-4xl mb-4">✨</div>
                <h4 style={{ fontFamily: "'Playfair Display', serif" }} className="text-xl font-semibold mb-2">Message Sent!</h4>
                <p className="text-muted-foreground text-sm">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={e => setFormData(p => ({ ...p, name: e.target.value }))}
                    required
                    placeholder="Your name"
                    className="w-full bg-muted border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#CF1F8A] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1.5">Phone Number</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))}
                    required
                    placeholder="0300 0000000"
                    className="w-full bg-muted border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#CF1F8A] transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1.5">Service Interested In</label>
                  <select
                    value={formData.service}
                    onChange={e => setFormData(p => ({ ...p, service: e.target.value }))}
                    className="w-full bg-muted border border-border px-4 py-3 text-sm text-foreground focus:outline-none focus:border-[#CF1F8A] transition-colors appearance-none"
                  >
                    <option value="">Select a service</option>
                    <option>Bridal Makeup</option>
                    <option>Hair Services</option>
                    <option>Facial & Skincare</option>
                    <option>Brows & Lashes</option>
                    <option>Nail Services</option>
                    <option>Waxing & Hair Removal</option>
                    <option>Training Course</option>
                    <option>Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground/80 mb-1.5">Message</label>
                  <textarea
                    value={formData.message}
                    onChange={e => setFormData(p => ({ ...p, message: e.target.value }))}
                    rows={4}
                    placeholder="Tell us about your requirements..."
                    className="w-full bg-muted border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#CF1F8A] transition-colors resize-none"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-[#CF1F8A] text-white py-4 text-sm font-medium hover:bg-[#b01876] transition-colors tracking-wider uppercase"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-[#0D0D0D] text-white/60 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-10 mb-10">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logo} alt="Noor Beauty Salon" className="h-10 w-10 object-contain rounded-full bg-white/5 p-0.5" />
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif" }} className="text-white font-semibold text-sm">Noor Beauty Salon</div>
                  <div className="text-[#CF1F8A] text-xs">Parlour & Training Centre</div>
                </div>
              </div>
              <p className="text-sm leading-relaxed">
                Islamabad's most trusted beauty destination, serving clients with excellence and care.
              </p>
            </div>

            <div>
              <h4 className="text-white font-medium text-sm mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Quick Links</h4>
              <ul className="space-y-2.5">
                {NAV_ITEMS.map(item => (
                  <li key={item}>
                    <button
                      onClick={() => scrollTo(item.toLowerCase().replace(" ", "-"))}
                      className="text-sm hover:text-[#CF1F8A] transition-colors"
                    >
                      {item}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-medium text-sm mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>Contact</h4>
              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-2">
                  <MapPin size={14} className="text-[#CF1F8A] mt-0.5 flex-shrink-0" />
                  Street No 67, Pakistan Town Phase 1, Islamabad
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={14} className="text-[#CF1F8A] flex-shrink-0" />
                  <a href="tel:03409449860" className="hover:text-[#CF1F8A] transition-colors">0340 9449860</a>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={14} className="text-[#CF1F8A] flex-shrink-0" />
                  Daily 10:00 AM – 9:00 PM
                </div>
              </div>
              <div className="mt-5 flex gap-3">
                {["FB", "IG", "WA"].map(s => (
                  <div key={s} className="w-8 h-8 bg-white/10 hover:bg-[#CF1F8A] flex items-center justify-center text-xs font-bold cursor-pointer transition-colors">
                    {s}
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs">
            <span>© 2024 Noor Beauty Salon, Parlour & Training Centre. All rights reserved.</span>
            <div className="flex items-center gap-1">
              <span>⭐ 4.9 rating ·</span>
              <span className="text-[#CF1F8A]">278 Google Reviews</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
