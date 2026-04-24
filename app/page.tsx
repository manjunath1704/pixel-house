"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import {
  ArrowRight,
  ChevronRight,
  MapPin,
  Mail,
  Phone,
  Sparkles,
  Star,
  Play,
  Instagram,
  Facebook,
  Video,
  Aperture
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

const featured = [
  {
    title: "Portrait Session",
    category: "Editorial",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Wedding Story",
    category: "Cinematic",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Fashion Frame",
    category: "Campaign",
    image:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "After Dark",
    category: "Studio",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
  }
];

const portfolio = [
  {
    title: "Golden Hour Vows",
    category: "Wedding",
    image:
      "https://images.pexels.com/photos/2507026/pexels-photo-2507026.jpeg?auto=compress&cs=tinysrgb&w=1200"
  },
  {
    title: "Quiet Luxury Portrait",
    category: "Portrait",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Runway Glow",
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Midnight Gala",
    category: "Events",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Studio Light Study",
    category: "Portrait",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Editorial Motion",
    category: "Fashion",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1200&q=80"
  }
];

const timeline = [
  { year: "2017", label: "Studio launched", text: "Built a boutique portrait workflow for private clients and creative teams." },
  { year: "2020", label: "Wedding expansion", text: "Introduced cinematic multi-camera coverage and heirloom album design." },
  { year: "2023", label: "Editorial partnerships", text: "Collaborated with fashion labels, musicians, and luxury hospitality brands." }
];

const services = [
  {
    title: "Portrait Session",
    price: "$450",
    copy: "A tailored shoot for personal branding, executive portraits, or creative headshots.",
    features: ["60-minute session", "2 locations", "10 edited images"]
  },
  {
    title: "Wedding Story",
    price: "$2,800",
    copy: "Full-day coverage with cinematic sequencing and curated storytelling.",
    features: ["8 hours coverage", "Second shooter", "Private gallery"]
  },
  {
    title: "Fashion Campaign",
    price: "$1,900",
    copy: "Editorial direction, lighting design, and campaign-ready visuals for launch moments.",
    features: ["Creative direction", "Moodboard support", "Commercial licensing"]
  }
];

const categories = ["All", "Wedding", "Portrait", "Fashion", "Events"];

function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left"
}: {
  eyebrow: string;
  title: string;
  copy: string;
  align?: "left" | "center";
}) {
  return (
    <div className={cn("max-w-2xl", align === "center" && "mx-auto text-center")}>
      <Badge className="mb-4">{eyebrow}</Badge>
      <h2 className="font-display text-4xl leading-none tracking-tight text-white md:text-6xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-7 text-white/65 md:text-lg">{copy}</p>
    </div>
  );
}

function Lightbox({
  item,
  onClose
}: {
  item: { title: string; category: string; image: string } | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 py-8 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            className="w-full max-w-5xl overflow-hidden rounded-[2rem] border border-white/10 bg-[#0c111a] shadow-[0_40px_120px_rgba(0,0,0,0.6)]"
            initial={{ scale: 0.94, y: 24, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.96, y: 18, opacity: 0 }}
            transition={{ type: "spring", stiffness: 160, damping: 20 }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="grid gap-0 md:grid-cols-[1.4fr_0.9fr]">
              <div className="relative min-h-[340px]">
                <Image src={item.image} alt={item.title} fill className="object-cover" />
              </div>
              <div className="flex flex-col justify-between gap-8 p-6 md:p-8">
                <div>
                  <Badge>{item.category}</Badge>
                  <h3 className="mt-4 font-display text-3xl text-white">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    A cinematic preview with soft motion and editorial framing. This modal is
                    built to feel like a gallery wall coming to life.
                  </p>
                </div>
                <Button onClick={onClose} variant="secondary" className="w-full md:w-fit">
                  Close Preview
                </Button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function CustomCursor() {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const smoothX = useSpring(x, { stiffness: 160, damping: 18, mass: 0.15 });
  const smoothY = useSpring(y, { stiffness: 160, damping: 18, mass: 0.15 });

  useEffect(() => {
    const move = (event: MouseEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-[10px] font-semibold uppercase tracking-[0.3em] text-white/80 backdrop-blur-xl md:flex"
      style={{ x: smoothX, y: smoothY }}
    >
      View
    </motion.div>
  );
}

export default function Home() {
  const { scrollY } = useScroll();
  const [navHidden, setNavHidden] = useState(false);
  const [filter, setFilter] = useState("All");
  const [activeImage, setActiveImage] = useState<(typeof portfolio)[number] | null>(null);
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent">("idle");

  const heroY = useTransform(scrollY, [0, 900], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 500], [1, 0.4]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? latest;
    setNavHidden(latest > 120 && latest > previous);
  });

  const gallery = filter === "All" ? portfolio : portfolio.filter((item) => item.category === filter);

  return (
    <main className="relative overflow-hidden">
      <CustomCursor />

      <motion.header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-transform duration-300",
          navHidden ? "-translate-y-full" : "translate-y-0"
        )}
        initial={false}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="glass flex items-center gap-3 rounded-full px-4 py-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/20 text-primary">
              <Aperture className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold text-white">Pixel House</p>
              <p className="text-xs text-white/55">Photo Studio</p>
            </div>
          </div>

          <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 px-2 py-2 backdrop-blur-xl md:flex">
            {[
              ["Work", "#work"],
              ["About", "#about"],
              ["Services", "#services"],
              ["Contact", "#contact"]
            ].map(([label, href]) => (
              <a
                key={label}
                href={href}
                className="rounded-full px-4 py-2 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
              >
                {label}
              </a>
            ))}
          </nav>

          <Button className="hidden md:inline-flex">
            Book a Shoot
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </motion.header>

      <section className="relative isolate pt-28">
        <div className="absolute inset-0 -z-10 hero-glow opacity-80" />
        <div className="mx-auto grid min-h-[92vh] max-w-7xl items-center gap-12 px-4 pb-20 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
          <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative z-10">
            <Badge className="mb-6 border-primary/25 bg-primary/10 text-primary">
              Capturing Moments That Matter
            </Badge>
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="max-w-4xl font-display text-6xl leading-[0.92] tracking-tight text-white sm:text-4xl lg:text-6xl"
            >
              Cinematic photography for brands, couples, and icons.
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12, duration: 0.7 }}
              className="mt-6 max-w-2xl text-base leading-8 text-white/68 sm:text-lg"
            >
              We craft editorial imagery with luxury-grade lighting, art direction, and an
              immersive client experience that feels as polished as the final frame.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.7 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Button size="lg" className="group">
                Book a Shoot
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="secondary">
                <Play className="h-4 w-4" />
                View Reel
              </Button>
            </motion.div>

            <div className="mt-10 grid gap-3 sm:grid-cols-3">
              {[
                ["300+", "sessions delivered"],
                ["24h", "preview turnaround"],
                ["12", "creative awards"]
              ].map(([value, label]) => (
                <div key={label} className="glass rounded-2xl p-4">
                  <p className="text-3xl font-semibold text-white">{value}</p>
                  <p className="mt-1 text-sm text-white/55">{label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: "easeOut" }}
          >
            <div className="absolute z-10 -left-6 top-8 hidden animate-float rounded-3xl border border-white/10 bg-white/5 p-4 shadow-glass backdrop-blur-xl xl:block">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <p className="text-xs uppercase tracking-[0.24em] text-white/60">Luxury lighting</p>
              </div>
              <p className="mt-3 max-w-[180px] text-sm leading-6 text-white/70">
                Soft shadows, rich tonal depth, and a cinematic polish.
              </p>
            </div>

            <motion.div
              className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/5 shadow-[0_30px_120px_rgba(0,0,0,0.45)]"
              whileHover={{ rotate: -1.5, scale: 1.01 }}
              transition={{ type: "spring", stiffness: 160, damping: 18 }}
            >
              <div className="absolute inset-0 z-10 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
              <Image
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=80"
                alt="Studio portrait"
                width={1200}
                height={1400}
                priority
                className="h-[680px] w-full object-cover"
              />
              <motion.div
                className="absolute inset-x-0 bottom-0 z-20 p-6 sm:p-8"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.6 }}
              >
                <div className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm">
                  <Star className="h-4 w-4 fill-current text-primary" />
                  Editorial portrait series
                </div>
                <p className="mt-4 max-w-xl text-2xl font-medium leading-tight text-white sm:text-3xl">
                  A studio mood that feels intimate, refined, and unmistakably premium.
                </p>
              </motion.div>
            </motion.div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {[
                "Portrait direction",
                "Wedding storytelling",
                "Fashion campaigns",
                "Brand launches"
              ].map((item) => (
                <div key={item} className="glass rounded-2xl px-4 py-3 text-sm text-white/70">
                  {item}
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      <section id="work" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="A carousel of moments, built to linger."
          copy="Scroll through cinematic sets, high-contrast portraits, and polished campaign frames that show the range of the studio."
        />

        <div className="mask-fade mt-10 overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex w-max gap-5">
            {featured.map((item, index) => (
              <motion.article
                key={item.title}
                className="photo-card glass relative h-[420px] w-[290px] shrink-0"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ delay: index * 0.06, duration: 0.55 }}
                whileHover={{ y: -8 }}
              >
                <Image src={item.image} alt={item.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <Badge className="mb-3">{item.category}</Badge>
                  <h3 className="text-2xl font-semibold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm text-white/62">Curated with tonal depth and motion.</p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Built for browsing, filtering, and full-screen impact."
          copy="Hover for motion, filter by session type, and open any image in a full-screen lightbox with a smooth cinematic reveal."
        />

        <div className="mt-10 flex flex-wrap gap-3">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setFilter(item)}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition-all duration-200",
                filter === item
                  ? "border-primary/40 bg-primary/20 text-primary"
                  : "border-white/10 bg-white/5 text-white/65 hover:bg-white/10 hover:text-white"
              )}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-8 columns-1 gap-5 md:columns-2 xl:columns-3">
          {gallery.map((item, index) => (
            <motion.button
              key={`${item.title}-${index}`}
              className="photo-card glass mb-5 w-full break-inside-avoid text-left"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: index * 0.04 }}
              whileHover={{ y: -6 }}
              onClick={() => setActiveImage(item)}
            >
              <div className="relative h-[340px]">
                <Image src={item.image} alt={item.title} fill className="object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/0 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-5">
                  <Badge>{item.category}</Badge>
                  <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="glass relative overflow-hidden rounded-[2rem] p-6"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
            <div className="relative">
              <Badge>About the Studio</Badge>
              <h2 className="mt-5 font-display text-4xl leading-none text-white md:text-6xl">
                I turn sessions into visual stories with rhythm and restraint.
              </h2>
              <p className="mt-4 max-w-xl text-base leading-7 text-white/68">
                Pixel House combines portraiture, event coverage, and fashion direction into one
                elegant workflow. Every frame is shaped to feel intentional, spacious, and alive.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {[
                  ["12+", "years behind the lens"],
                  ["48", "brand partners"],
                  ["8K+", "edited frames delivered"]
                ].map(([value, label]) => (
                  <div key={label} className="rounded-2xl border border-white/10 bg-white/5 p-4">
                    <p className="text-2xl font-semibold text-white">{value}</p>
                    <p className="mt-1 text-sm text-white/55">{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="space-y-4">
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ delay: index * 0.08 }}
                className="glass grid gap-4 rounded-[1.5rem] p-6 sm:grid-cols-[0.22fr_1fr]"
              >
                <div>
                  <p className="font-display text-4xl text-primary">{item.year}</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-white">{item.label}</p>
                  <p className="mt-2 text-sm leading-7 text-white/65">{item.text}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Packages that feel tailored, not templated."
          copy="Hover each card for lift and highlight. One plan is emphasized to guide clients toward the most complete experience."
          align="center"
        />

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          {services.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className={cn(
                "glass relative overflow-hidden rounded-[2rem] border p-6",
                index === 1 ? "border-primary/30 bg-primary/10" : "border-white/10"
              )}
            >
              {index === 1 ? (
                <div className="absolute right-0 top-0 rounded-bl-2xl bg-primary px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#0b0f17]">
                  Most Popular
                </div>
              ) : null}
              <CardHeader className="p-0">
                <Badge className="w-fit">Package {index + 1}</Badge>
                <CardTitle className="mt-3 text-3xl">{item.title}</CardTitle>
                <CardDescription className="max-w-sm">{item.copy}</CardDescription>
              </CardHeader>
              <CardContent className="px-0 pb-0 pt-6">
                <p className="font-display text-5xl text-white">{item.price}</p>
                <ul className="mt-5 space-y-3">
                  {item.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm text-white/70">
                      <ChevronRight className="h-4 w-4 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button variant={index === 1 ? "default" : "secondary"} className="mt-8 w-full">
                  Reserve This Package
                </Button>
              </CardContent>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let’s create something unforgettable."
          copy="Send a brief, check availability, or map out a session in person. The contact panel is designed to feel like a private studio desk."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.form
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="glass rounded-[2rem] p-6 md:p-8"
            onSubmit={(event) => {
              event.preventDefault();
              setFormStatus("sending");
              window.setTimeout(() => setFormStatus("sent"), 900);
            }}
          >
            <div className="grid gap-4 md:grid-cols-2">
              <Input placeholder="Full name" />
              <Input placeholder="Email address" type="email" />
            </div>
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              <Input placeholder="Shoot type" />
              <Input placeholder="Preferred date" type="date" />
            </div>
            <div className="mt-4">
              <Textarea placeholder="Tell us about the mood, location, and story you want to capture." />
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-white/55">
                {formStatus === "sent"
                  ? "Inquiry received. We’ll reply within one business day."
                  : "Typical response time: under 24 hours."}
              </p>
              <Button type="submit" size="lg">
                {formStatus === "sending" ? "Sending..." : "Send Inquiry"}
                <Mail className="h-4 w-4" />
              </Button>
            </div>
          </motion.form>

          <div className="space-y-6">
            <div className="glass rounded-[2rem] p-6 md:p-8">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <Badge>Studio Info</Badge>
                  <h3 className="mt-4 text-2xl font-semibold text-white">Pixel House Studio</h3>
                  <p className="mt-3 text-sm leading-7 text-white/65">
                    Based in Mumbai with travel availability for destination weddings and brand
                    campaigns.
                  </p>
                </div>
                <div className="rounded-2xl bg-primary/20 p-4 text-primary">
                  <MapPin className="h-6 w-6" />
                </div>
              </div>

              <div className="mt-6 space-y-3 text-sm text-white/70">
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-primary" />
                  +91 98765 43210
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-primary" />
                  hello@pixelhouse.studio
                </p>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {[
                  { icon: Instagram, label: "Instagram" },
                  { icon: Facebook, label: "Facebook" },
                  { icon: Video, label: "Vimeo" }
                ].map(({ icon: Icon, label }) => (
                  <a
                    key={label}
                    href="#"
                    className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white/70 transition hover:bg-white/10 hover:text-white"
                  >
                    <span>{label}</span>
                    <Icon className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>

            <div className="glass overflow-hidden rounded-[2rem]">
              <iframe
                title="Studio location map"
                className="h-[270px] w-full grayscale-[0.2] opacity-90"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                src="https://www.google.com/maps?q=Mumbai&z=11&output=embed"
              />
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p className="text-sm text-white/55">
            Pixel House Studio. Crafted for premium portrait, wedding, and campaign storytelling.
          </p>
          <div className="flex items-center gap-4 text-sm text-white/55">
            <span>Instagram</span>
            <span>Behance</span>
            <span>Dribbble</span>
          </div>
        </div>
      </footer>

      <Lightbox item={activeImage} onClose={() => setActiveImage(null)} />
    </main>
  );
}
