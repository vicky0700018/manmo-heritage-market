import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { InstagramIcon, MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { PageHero } from "@/components/Product";
import { seo } from "@/data/seo";
import { useStore } from "@/store/store";

export const Route = createFileRoute("/contact")({
  head: () => seo("Contact Us", "Get in touch with MANMO GRUHA UTPADAN, Gadchiroli, Maharashtra."),
  component: Contact,
});

const empty = { name: "", email: "", phone: "", subject: "", message: "" };

function Contact() {
  const { db, update, toast } = useStore();
  const s = db.settings;
  const [f, setF] = useState(empty);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sent, setSent] = useState(false);
  const set = (k: keyof typeof empty) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => setF({ ...f, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const er: Record<string, string> = {};
    if (!f.name.trim()) er["name"] = "Please enter your name";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email)) er["email"] = "Please enter a valid email";
    if (f.message.trim().length < 10) er["message"] = "Message should be at least 10 characters";
    setErrors(er);
    if (Object.keys(er).length) return;
    update((d) => ({ ...d, messages: [{ id: `m-${Date.now()}`, ...f, date: new Date().toISOString().slice(0, 10), status: "New" }, ...d.messages] }));
    setSent(true); setF(empty); toast("Message saved (demo)");
  };
  const cards = [
    { icon: <PhoneIcon />, label: "Call", value: s.phone, href: `tel:${s.phone.replace(/\s/g, "")}` },
    { icon: <MailIcon />, label: "Email", value: s.email, href: `mailto:${s.email}` },
    { icon: <WhatsAppIcon />, label: "WhatsApp", value: `+${s.whatsapp}`, href: `https://wa.me/${s.whatsapp}` },
    { icon: <InstagramIcon />, label: "Instagram", value: "Follow us", href: s.instagram },
  ];
  return (
    <>
      <PageHero eyebrow="Contact us" title="We'd love to hear from you" text="Questions about our pickles, bulk orders or herbal powders – reach out anytime." image="/images/pickle-collection.jpg" />
      <section className="container-x grid gap-10 py-20 lg:grid-cols-[1fr_1.3fr]">
        <div className="space-y-4">
          <div className="flex gap-4 rounded-3xl bg-forest p-6 text-primary-foreground"><PinIcon className="h-6 w-6 shrink-0 text-turmeric" /><div><p className="font-serif text-xl">Visit</p><p className="text-primary-foreground/80">{s.address}</p></div></div>
          <div className="grid gap-4 sm:grid-cols-2">
            {cards.map((c) => (
              <a key={c.label} href={c.href} target={c.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" className="card-lift rounded-3xl border border-border bg-card p-6 shadow-soft">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-beige text-forest">{c.icon}</span>
                <p className="mt-3 text-xs uppercase tracking-widest text-sage">{c.label}</p>
                <p className="mt-1 break-all font-semibold">{c.value}</p>
              </a>
            ))}
          </div>
          <p className="text-xs text-muted-foreground">Contact details shown are demo information and can be updated from the admin panel.</p>
        </div>
        <form onSubmit={submit} noValidate className="rounded-[2rem] border border-border bg-card p-8 shadow-soft">
          <h2 className="text-2xl">Send a message</h2>
          {sent && <p className="mt-4 rounded-xl bg-sage/15 px-4 py-3 text-sm text-forest">Thank you! Your message has been saved in this demo.</p>}
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Field label="Name" id="c-name" error={errors["name"]}><input id="c-name" className="field" value={f.name} onChange={set("name")} /></Field>
            <Field label="Email" id="c-email" error={errors["email"]}><input id="c-email" type="email" className="field" value={f.email} onChange={set("email")} /></Field>
            <Field label="Phone (optional)" id="c-phone"><input id="c-phone" className="field" value={f.phone} onChange={set("phone")} /></Field>
            <Field label="Subject" id="c-subject"><input id="c-subject" className="field" value={f.subject} onChange={set("subject")} /></Field>
          </div>
          <div className="mt-4"><Field label="Message" id="c-message" error={errors["message"]}><textarea id="c-message" rows={5} className="field" value={f.message} onChange={set("message")} /></Field></div>
          <button className="btn btn-primary mt-6" type="submit">Send message</button>
        </form>
      </section>
    </>
  );
}

function Field({ label, id, error, children }: { label: string; id: string; error?: string | undefined; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      {children}
      {error && <p className="mt-1 text-xs text-pickle">{error}</p>}
    </div>
  );
}
