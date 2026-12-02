import { Link } from "@tanstack/react-router";
import { useStore } from "@/store/store";
import { BrandMark } from "./Brand";
import { InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "./icons";

export function Footer() {
  const { db } = useStore();
  const s = db.settings;
  const h = "mb-4 font-serif text-lg text-turmeric";
  const a = "text-sm text-primary-foreground/75 transition-colors hover:text-turmeric";
  return (
    <footer className="bg-forest text-primary-foreground">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-3">
            {s.logo ? <img src={s.logo} alt="" className="h-11 w-11 rounded-xl object-cover" /> : <BrandMark className="h-11 w-11" />}
            <span className="font-serif text-xl">{s.siteName}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-primary-foreground/75">{s.footerText}</p>
          <div className="mt-5 flex gap-3">
            <a href={s.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-10 w-10 place-items-center rounded-full bg-primary-foreground/10 transition hover:bg-turmeric hover:text-charcoal"><InstagramIcon /></a>
            <a href={`https://wa.me/${s.whatsapp}`} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="grid h-10 w-10 place-items-center rounded-full bg-primary-foreground/10 transition hover:bg-turmeric hover:text-charcoal"><WhatsAppIcon /></a>
            <a href={`mailto:${s.email}`} aria-label="Email" className="grid h-10 w-10 place-items-center rounded-full bg-primary-foreground/10 transition hover:bg-turmeric hover:text-charcoal"><MailIcon /></a>
          </div>
        </div>
        <div>
          <h3 className={h}>Quick Links</h3>
          <ul className="space-y-2.5">
            <li><Link to="/about" className={a}>About Us</Link></li>
            <li><Link to="/our-story" className={a}>Our Story</Link></li>
            <li><Link to="/shop" className={a}>Shop All</Link></li>
            <li><Link to="/contact" className={a}>Contact Us</Link></li>
            <li><Link to="/cart" className={a}>Cart</Link></li>
            <li><Link to="/admin/login" className={a}>Admin Login</Link></li>
          </ul>
        </div>
        <div>
          <h3 className={h}>Shop Categories</h3>
          <ul className="space-y-2.5">
            {db.categories.slice(0, 7).map((c) => (
              <li key={c.id}><Link to="/shop" search={{ cat: c.id }} className={a}>{c.name}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className={h}>Contact</h3>
          <ul className="space-y-3 text-sm text-primary-foreground/75">
            <li className="flex gap-2"><PinIcon className="h-5 w-5 shrink-0 text-turmeric" />{s.address}</li>
            <li><a href={`tel:${s.phone.replace(/\s/g, "")}`} className={`flex gap-2 ${a}`}><PhoneIcon className="h-5 w-5 shrink-0 text-turmeric" />{s.phone}</a></li>
            <li><a href={`mailto:${s.email}`} className={`flex gap-2 break-all ${a}`}><MailIcon className="h-5 w-5 shrink-0 text-turmeric" />{s.email}</a></li>
          </ul>
          <p className="mt-3 text-xs text-primary-foreground/50">Demo contact details – editable in admin.</p>
        </div>
      </div>
      <div className="border-t border-primary-foreground/10">
        <div className="container-x flex flex-col gap-4 py-6 text-xs text-primary-foreground/60 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap gap-x-5 gap-y-2">
            <Link to="/policy/$slug" params={{ slug: "privacy" }} className="hover:text-turmeric">Privacy Policy</Link>
            <Link to="/policy/$slug" params={{ slug: "terms" }} className="hover:text-turmeric">Terms & Conditions</Link>
            <Link to="/policy/$slug" params={{ slug: "refund" }} className="hover:text-turmeric">Refund Policy</Link>
            <Link to="/policy/$slug" params={{ slug: "shipping" }} className="hover:text-turmeric">Shipping Policy</Link>
          </div>
          <p>© {new Date().getFullYear()} {s.siteName}. Demo website.</p>
          <p className="font-medium text-primary-foreground/80">Designed and development by SOSynch Ai Tech</p>
        </div>
      </div>
    </footer>
  );
}

export function FloatingSocial() {
  const { db } = useStore();
  const s = db.settings;
  const items = [
    { href: s.instagram, label: "Instagram", icon: <InstagramIcon />, cls: "bg-pickle", ext: true },
    { href: `https://wa.me/${s.whatsapp}`, label: "WhatsApp", icon: <WhatsAppIcon />, cls: "bg-sage", ext: true },
    { href: `tel:${s.phone.replace(/\s/g, "")}`, label: "Call Now", icon: <PhoneIcon />, cls: "bg-forest", ext: false },
  ];
  return (
    <div className="fixed bottom-4 right-3 z-30 flex flex-col gap-2.5 sm:bottom-6 sm:right-5">
      {items.map((i) => (
        <a key={i.label} href={i.href} {...(i.ext ? { target: "_blank", rel: "noreferrer" } : {})} aria-label={i.label} className={`group relative grid h-11 w-11 place-items-center rounded-full text-primary-foreground shadow-lift ring-2 ring-cream transition-transform duration-300 hover:-translate-y-1 hover:scale-110 sm:h-12 sm:w-12 ${i.cls}`}>
          {i.icon}
          <span className="pointer-events-none absolute right-full mr-3 whitespace-nowrap rounded-full bg-charcoal px-3 py-1 text-xs font-medium text-primary-foreground opacity-0 transition-opacity group-hover:opacity-100">{i.label}</span>
        </a>
      ))}
    </div>
  );
}
