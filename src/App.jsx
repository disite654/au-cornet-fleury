import { useEffect, useState, useId } from "react";
import { createPortal } from "react-dom";
import { Routes, Route, Link, Outlet, useLocation } from "react-router-dom";
import { Phone, MapPin, Clock, Star, Plus, ArrowUpRight, ArrowLeft, X, Utensils, UtensilsCrossed, ShoppingBag, Car, Accessibility, Heart } from "lucide-react";
import {
  SITE_NAME, PHONE_DISPLAY, PHONE_HREF, ADDRESS, MAPS_URL, NAV_LINKS, MARQUEE_ITEMS,
  REVIEWS, SERVICES, FAQ_ITEMS, HOURS, HOURS_SUMMARY,
} from "./data.js";

const img = (p) => import.meta.env.BASE_URL + p;
const CALL_LABEL = `Appeler le ${PHONE_DISPLAY}`;

function CallButton({ label = CALL_LABEL, large = false, full = false, pulse = false }) {
  return (
    <a
      href={PHONE_HREF}
      className={`inline-flex items-center justify-center gap-3 rounded-full bg-brand font-bold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark ${
        large ? "min-h-14 px-7 py-3 text-xl" : "min-h-12 px-5 py-2 text-lg"
      } ${full ? "w-full" : ""} ${pulse ? "shadow-[0_0_0_6px_rgba(245,38,146,.25)]" : ""}`}
    >
      <Phone aria-hidden="true" className="size-5" />
      <span>{label}</span>
    </a>
  );
}

function Logo({ light = false }) {
  return (
    <Link to="/" aria-label={`${SITE_NAME}, retour à l'accueil`} className={`inline-flex min-h-12 items-center font-display text-xl ${light ? "text-white" : "text-night"}`}>
      Au Cornet Fleury<span className="text-brand">.</span>
    </Link>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-night bg-cream">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <ul className="flex gap-1">
            {NAV_LINKS.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="inline-flex min-h-12 items-center px-4 font-bold hover:text-brand-dark">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden md:block"><CallButton /></div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="dark-zone bg-night pb-32 pt-20 text-white md:pb-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo light />
            <p className="mt-6 max-w-sm font-display text-3xl leading-tight">Une envie de frites ? Un coup de fil suffit.</p>
            <div className="mt-8"><CallButton large /></div>
          </div>
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <p className="text-sm uppercase tracking-widest text-cream">Adresse</p>
              <p className="mt-4 flex gap-3 text-white/85"><MapPin aria-hidden="true" className="mt-1 size-5 shrink-0" /><span>{ADDRESS.street}<br />{ADDRESS.postalCode} {ADDRESS.city}</span></p>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-3 inline-flex min-h-12 items-center underline underline-offset-4 hover:text-brand">Voir l'itinéraire</a>
            </div>
            <div>
              <p className="text-sm uppercase tracking-widest text-cream">Téléphone</p>
              <a href={PHONE_HREF} className="mt-4 inline-flex min-h-12 items-center gap-3 font-display text-xl underline underline-offset-4 hover:text-brand"><Phone aria-hidden="true" className="size-5" />{PHONE_DISPLAY}</a>
            </div>
            <div>
              <p className="text-sm uppercase tracking-widest text-cream">Horaires</p>
              <ul className="mt-4 space-y-3 text-white/85">
                {HOURS_SUMMARY.map((l) => <li key={l} className="flex gap-3"><Clock aria-hidden="true" className="mt-1 size-5 shrink-0" />{l}</li>)}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-6 border-t border-white/30 pt-8 md:flex-row md:justify-between">
          <nav aria-label="Liens du pied de page" className="flex gap-6">
            <Link to="/legal" className="underline underline-offset-4 hover:text-brand">Mentions légales</Link>
            <Link to="/privacy" className="underline underline-offset-4 hover:text-brand">Confidentialité</Link>
          </nav>
          <p className="text-white/80">© Au Cornet Fleury. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  );
}

function Layout() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) return window.scrollTo(0, 0);
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0, t;
    const go = () => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView();
      else if (tries++ < 10) t = setTimeout(go, 60);
    };
    t = setTimeout(go, 0);
    return () => clearTimeout(t);
  }, [pathname, hash]);
  return (
    <div className="flex min-h-screen flex-col">
      <a href="#contenu" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-night focus:px-5 focus:py-3 focus:text-white">Aller au contenu</a>
      <Header />
      <main id="contenu" className="flex-1"><Outlet /></main>
      <Footer />
      <div className="fixed inset-x-0 bottom-0 z-50 border-t border-night bg-cream px-4 py-3 md:hidden"><CallButton large full /></div>
    </div>
  );
}

function Eyebrow({ children, dark }) {
  return <p className={`inline-flex rounded-full px-4 py-1.5 text-sm font-semibold uppercase tracking-widest ${dark ? "bg-cream text-night" : "bg-night text-cream"}`}>{children}</p>;
}

function Marquee() {
  const row = (hidden) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {MARQUEE_ITEMS.map((i) => (
        <li key={i} className="flex items-center">
          <span className="whitespace-nowrap px-5 md:px-8">{i}</span><span aria-hidden="true" className="text-brand">•</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label="Nos points forts" className="overflow-hidden bg-night py-5 text-cream md:py-7">
      <div className="flex w-max animate-marquee font-display text-2xl uppercase md:text-4xl">{row(false)}{row(true)}</div>
    </section>
  );
}

const MENU_ALT = "Carte du restaurant Au Cornet Fleury : frites, burgers, sandwichs, pizzas, tacos, assiettes, menu enfant, desserts et boissons";
function MenuCard() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [open]);
  return (
    <div className="flex flex-col items-center">
      <button type="button" onClick={() => setOpen(true)} className="relative block w-full cursor-zoom-in rounded-3xl">
        <span className="relative block -rotate-3 transition hover:rotate-0">
          <span aria-hidden="true" className="absolute inset-0 translate-x-3.5 translate-y-3.5 rounded-3xl bg-brand" />
          <img src={img("images/fournies/carte.png")} alt={MENU_ALT} className="relative block h-auto w-full rounded-3xl border-[3px] border-night bg-white object-contain shadow-[8px_8px_0_#111]" />
        </span>
      </button>
      <button type="button" onClick={() => setOpen(true)} className="mt-10 inline-flex min-h-12 items-center gap-2 rounded-full bg-night px-6 font-bold text-cream">Voir la carte en grand ↗</button>
      {open && createPortal(
        <div role="dialog" aria-modal="true" aria-label="Carte du restaurant en grand" onClick={(e) => e.target === e.currentTarget && setOpen(false)} className="fixed inset-0 z-[100] flex overflow-auto bg-night/90 px-4 pb-4 pt-20">
          <button type="button" autoFocus onClick={() => setOpen(false)} className="fixed right-4 top-4 inline-flex min-h-12 items-center gap-2 rounded-full bg-brand px-6 text-lg font-bold text-white"><X aria-hidden="true" className="size-5" />Fermer</button>
          <img src={img("images/fournies/carte.png")} alt={MENU_ALT} className="m-auto block h-auto max-h-[90vh] w-auto max-w-full rounded-xl object-contain" />
        </div>,
        document.body
      )}
    </div>
  );
}

function ReviewCard({ author, text }) {
  return (
    <figure className="flex h-full flex-col rounded-3xl border-2 border-night bg-white p-7 md:p-9">
      <div role="img" aria-label="5 étoiles sur 5" className="flex gap-1">
        {[0, 1, 2, 3, 4].map((i) => <Star key={i} aria-hidden="true" strokeWidth={1.5} className="size-5 fill-star text-night" />)}
      </div>
      <blockquote className="mt-6 flex-1 leading-relaxed"><p>« {text} »</p></blockquote>
      <figcaption className="mt-8 flex items-center justify-between gap-4 border-t border-night pt-6">
        <span className="text-lg font-bold">{author}</span>
        <span className="rounded-full bg-night px-3 py-1 text-sm text-cream">Avis Google</span>
      </figcaption>
    </figure>
  );
}

const ICONS = { "fast-food": UtensilsCrossed, "dine-in": Utensils, takeaway: ShoppingBag, hours: Clock, parking: Car, accessible: Accessibility, family: Heart };
function Services() {
  const main = SERVICES[0];
  const rest = SERVICES.slice(1, 6);
  const family = SERVICES[6];
  const card = "flex flex-col rounded-3xl border border-white bg-night p-7 transition hover:-translate-y-1 hover:border-brand";
  const Icon = ({ k }) => { const I = ICONS[k]; return <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-cream text-night"><I aria-hidden="true" className="size-6" /></span>; };
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <li className="relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-3xl border border-white sm:col-span-2 lg:row-span-2">
        <img src={img("images/dine-in.webp")} alt="Salle conviviale d'Au Cornet Fleury" loading="lazy" className="absolute inset-0 -z-20 size-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-night via-night/70 to-night/5" />
        <div className="p-7 md:p-10"><Icon k={main.key} /><h3 className="mt-6 text-3xl md:text-5xl">{main.title}</h3><p className="mt-3 max-w-md text-lg">{main.text}</p></div>
      </li>
      {rest.map((s) => (
        <li key={s.key} className={card}><Icon k={s.key} /><h3 className="mt-8">{s.title}</h3><p className="mt-2 text-white/85">{s.text}</p></li>
      ))}
      <li className="flex flex-col justify-between gap-8 rounded-3xl border border-white bg-brand p-7 sm:col-span-2 lg:col-span-3 md:flex-row md:items-end md:p-10">
        <div><span className="inline-flex size-12 items-center justify-center rounded-2xl bg-night text-white"><Heart aria-hidden="true" className="size-6" /></span><h3 className="mt-8 max-w-md text-3xl md:text-4xl">{family.title}</h3></div>
        <p className="max-w-xs text-lg font-bold md:text-right">{family.text}</p>
      </li>
    </ul>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  const base = useId();
  return (
    <ul className="divide-y-2 divide-night overflow-hidden rounded-3xl border-2 border-night bg-white">
      {FAQ_ITEMS.map((it, i) => {
        const o = open === i;
        return (
          <li key={it.question}>
            <h3 className="font-sans text-base normal-case tracking-normal" style={{ fontFamily: "var(--font-sans)", textTransform: "none", color: "inherit" }}>
              <button type="button" id={`${base}-q${i}`} aria-expanded={o} aria-controls={`${base}-a${i}`} onClick={() => setOpen(o ? null : i)} className="flex min-h-16 w-full items-center justify-between gap-6 px-6 py-5 text-left text-lg font-bold hover:bg-cream md:px-8 md:text-xl">
                <span>{it.question}</span>
                <span aria-hidden="true" className={`inline-flex size-10 shrink-0 items-center justify-center rounded-full text-white transition ${o ? "rotate-45 bg-brand" : "bg-night"}`}><Plus className="size-5" /></span>
              </button>
            </h3>
            <div id={`${base}-a${i}`} role="region" aria-labelledby={`${base}-q${i}`} hidden={!o}>
              <p className="max-w-2xl px-6 pb-6 leading-relaxed md:px-8 md:pb-8">{it.answer}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

function HoursTable() {
  const [today, setToday] = useState(null);
  useEffect(() => setToday(new Date().getDay()), []);
  return (
    <div className="overflow-hidden rounded-3xl border-2 border-night bg-white">
      <table className="w-full border-collapse text-left">
        <caption className="px-6 pb-2 pt-5 text-left text-sm font-medium uppercase tracking-widest">Horaires d'ouverture</caption>
        <thead><tr className="border-b border-night/20">{["Jour", "Midi", "Soir"].map((h) => <th key={h} scope="col" className="px-4 py-4 text-sm font-medium text-night/60 sm:px-6">{h}</th>)}</tr></thead>
        <tbody>
          {HOURS.map((r) => {
            const t = today === r.dayIndex;
            return (
              <tr key={r.day} aria-current={t ? "date" : undefined} className={`border-b border-night/20 last:border-b-0 ${t ? "bg-cream" : ""}`}>
                <th scope="row" className="px-4 py-4 font-bold sm:px-6">
                  <span className="flex flex-wrap items-center gap-2">
                    <span aria-hidden="true" className={`size-2.5 rounded-full ${t ? "bg-brand" : "bg-transparent"}`} />{r.day}
                    {t && <span className="rounded-full bg-night px-2 py-0.5 text-xs font-medium text-white">Aujourd'hui</span>}
                  </span>
                </th>
                <td className="px-4 py-4 tabular-nums text-night/80 sm:px-6">{r.lunch}</td>
                <td className="px-4 py-4 tabular-nums text-night/80 sm:px-6">{r.evening}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function Home() {
  return (
    <>
      <section id="hero" className="bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <p className="inline-flex items-center gap-3 rounded-full bg-night px-4 py-2 text-sm text-cream"><span aria-hidden="true" className="size-2 rounded-full bg-brand" />Friterie &amp; fast-food · Halloy, près de Doullens</p>
            <h1 className="mt-8 !text-[2.25rem] sm:!text-6xl lg:!text-[4.25rem] xl:!text-[5rem]">Des frites plein le cornet.</h1>
            <p className="mt-8 max-w-xl text-lg md:text-xl">Sur place ou à emporter. Midi et soir, 7 jours sur 7.</p>
            <div className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-8">
              <CallButton large pulse />
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center gap-2 font-semibold underline decoration-2 underline-offset-[6px] hover:text-brand-dark">Voir l'itinéraire<ArrowUpRight aria-hidden="true" className="size-5" /></a>
            </div>
            <a href="#avis" className="mt-8 inline-flex min-h-12 items-center gap-3 underline underline-offset-4 hover:text-brand-dark">
              <span aria-hidden="true" className="flex gap-0.5">{[0, 1, 2, 3, 4].map((i) => <Star key={i} strokeWidth={1.5} className="size-4 fill-star text-night" />)}</span>
              Ce que disent nos clients sur Google
            </a>
          </div>
          <div id="la-carte" className="mx-auto w-[85%] max-w-md lg:col-span-5 lg:w-full lg:max-w-none"><MenuCard /></div>
        </div>
      </section>
      <Marquee />
      <section id="avis" className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Eyebrow>Avis Google</Eyebrow>
          <h2 className="mt-6 max-w-3xl">Ils en parlent <em>mieux</em> que nous</h2>
          <p className="mt-6 max-w-xl text-lg">Trois avis laissés sur Google par nos clients, reproduits mot pour mot.</p>
          <ul className="mt-14 grid gap-6 md:grid-cols-3">{REVIEWS.map((r) => <li key={r.author}><ReviewCard {...r} /></li>)}</ul>
        </div>
      </section>
      <section id="services" className="dark-zone bg-night py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Eyebrow dark>Services</Eyebrow>
          <h2 className="mt-6">Tout ce qu'il vous <em>faut</em></h2>
          <div className="mt-14"><Services /></div>
        </div>
      </section>
      <section id="faq" className="bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-4"><Eyebrow>FAQ</Eyebrow><h2 className="mt-6">Vos <em>questions</em></h2><p className="mt-6 text-lg">Une autre question ? Le plus simple est de nous appeler.</p></div>
          <div className="lg:col-span-8"><Faq /></div>
        </div>
      </section>
      <section id="infos-pratiques" className="bg-cream py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-2 lg:gap-10">
          <div>
            <Eyebrow>Infos pratiques</Eyebrow>
            <h2 className="mt-6">Une envie de frites ? <em>Appelez-nous.</em></h2>
            <div className="mt-10"><CallButton large /></div>
            <div className="mt-12 rounded-3xl border-2 border-night bg-white p-7">
              <p className="flex gap-4">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-night text-cream"><MapPin aria-hidden="true" className="size-6" /></span>
                <span><span className="block font-display text-2xl">{ADDRESS.full}</span><span className="mt-1 block text-night/80">{ADDRESS.near}</span></span>
              </p>
              <a href={MAPS_URL} target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full border-2 border-night px-6 font-bold transition hover:bg-night hover:text-white">Voir l'itinéraire<ArrowUpRight aria-hidden="true" className="size-5" /></a>
            </div>
          </div>
          <HoursTable />
        </div>
      </section>
    </>
  );
}

function PageHero({ eyebrow, title, intro }) {
  return (
    <section className="border-b border-night bg-cream">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 md:py-28">
        <Eyebrow>{eyebrow}</Eyebrow>
        <h1 className="mt-6 max-w-4xl">{title}</h1>
        {intro && <p className="mt-8 max-w-xl text-lg">{intro}</p>}
      </div>
    </section>
  );
}

const phoneLink = <a href={PHONE_HREF} className="font-medium underline decoration-brand decoration-2 underline-offset-4">{PHONE_DISPLAY}</a>;

function Legal() {
  const block = (title, body) => (
    <div><h2 className="!text-3xl">{title}</h2><div className="mt-5">{body}</div></div>
  );
  return (
    <>
      <PageHero eyebrow="Informations" title="Mentions légales" />
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-3xl space-y-14 px-5 text-lg leading-relaxed text-night/80 sm:px-8">
          {block("Éditeur du site", (
            <>
              <p>Au Cornet Fleury<br />{ADDRESS.full}<br />Téléphone : {phoneLink}</p>
              <ul className="mt-6 space-y-2 rounded-3xl border border-dashed border-night/25 bg-white p-6 text-base">
                <li>Forme juridique : entreprise individuelle</li>
                <li>Numéro SIRET : 000 000 000 00000</li>
                <li>Directeur de la publication : le gérant d'Au Cornet Fleury</li>
                <li className="pt-2 text-sm text-night/60">À remplacer par les données réelles de l'établissement avant la mise en ligne.</li>
              </ul>
            </>
          ))}
          {block("Hébergement", <p>Site hébergé sur GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis). À adapter si vous changez d'hébergeur.</p>)}
          {block("Propriété intellectuelle", <p>Les textes, photos et éléments graphiques de ce site appartiennent à Au Cornet Fleury. Toute reproduction sans autorisation est interdite.</p>)}
          {block("Avis clients", <p>Les avis affichés sont repris tels quels depuis Google. Ils restent la propriété de leurs auteurs.</p>)}
          {block("Contact", <p>Pour toute question sur ce site, appelez-nous au {phoneLink}.</p>)}
        </div>
      </section>
    </>
  );
}

const PRIVACY = [
  { title: "Qui est responsable de vos données ?", p: ["Le responsable du traitement est Au Cornet Fleury, 7 route nationale, 62760 Halloy.", "Pour toute question sur vos données, appelez-nous au 06 75 42 62 95."] },
  { title: "Quelles données collectons-nous ?", p: ["Ce site ne propose aucun formulaire et ne vous demande aucune donnée personnelle.", "Pour commander ou poser une question, le téléphone suffit."] },
  { title: "Cookies", p: ["Ce site n'utilise aucun cookie ni outil de mesure d'audience. Aucun bandeau de consentement n'est donc nécessaire."] },
  { title: "Vos droits", p: ["Conformément au RGPD, vous disposez d'un droit d'accès, de rectification, d'effacement, de limitation et d'opposition sur vos données.", "Pour exercer ces droits, appelez-nous. Nous vous répondons dans un délai d'un mois au plus.", "Si vous estimez que vos droits ne sont pas respectés, vous pouvez adresser une réclamation à la CNIL (cnil.fr)."] },
];
function Privacy() {
  return (
    <>
      <PageHero eyebrow="Informations" title="Politique de confidentialité" intro="Aucun formulaire, aucune donnée personnelle collectée." />
      <section className="bg-cream py-24">
        <div className="mx-auto max-w-3xl space-y-14 px-5 sm:px-8">
          {PRIVACY.map((s) => (
            <article key={s.title}>
              <h2 className="!text-3xl">{s.title}</h2>
              <div className="mt-5 space-y-4 text-lg leading-relaxed text-night/80">{s.p.map((x) => <p key={x}>{x}</p>)}</div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}

function NotFound() {
  return (
    <section className="dark-zone flex min-h-[78svh] items-center bg-night text-white">
      <div className="mx-auto w-full max-w-7xl px-5 py-24 sm:px-8">
        <p aria-hidden="true" className="font-display text-[7rem] leading-none text-cream sm:text-[10rem]">404</p>
        <h1 className="mt-4 max-w-3xl">Cette page s'est envolée comme une frite</h1>
        <p className="mt-6 max-w-xl text-lg text-white/80">Le lien est peut-être ancien. Revenez à l'accueil, ou appelez-nous directement.</p>
        <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-8">
          <CallButton large />
          <Link to="/" className="inline-flex min-h-12 items-center gap-2 underline decoration-brand decoration-2 underline-offset-4"><ArrowLeft aria-hidden="true" className="size-5" />Retour à l'accueil</Link>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Home />} />
        <Route path="/legal" element={<Legal />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
