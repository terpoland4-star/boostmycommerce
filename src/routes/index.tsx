import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  CircleDot,
  Globe2,
  MapPin,
  MessagesSquare,
  ShieldCheck,
  Sparkles,
  Star,
  StarHalf,
  TrendingUp,
  Wand2,
} from 'lucide-react'

const FEATURES = [
  {
    icon: Wand2,
    title: 'Publications automatiques',
    desc: "Génération et planification de posts Google Business Profile adaptés à votre activité, publiés aux meilleurs moments pour maximiser la portée locale.",
  },
  {
    icon: MessagesSquare,
    title: 'Réponses IA aux avis',
    desc: "Chaque nouvel avis reçoit une réponse professionnelle, personnalisée, dans un français irréprochable — même les avis négatifs, avec diplomatie.",
  },
  {
    icon: MapPin,
    title: 'Visibilité sur Google Maps',
    desc: "Optimisation continue de la fiche pour apparaître dans le « pack local » 3-pack de Google Maps sur Niamey, Maradi, Zinder et toutes les villes du Niger.",
  },
  {
    icon: TrendingUp,
    title: 'SEO local renforcé',
    desc: "Mots-clés geo-ciblés, citations NAP cohérentes, schema LocalBusiness — chaque signal on-page et hors-page pour hisser votre fiche au sommet.",
  },
  {
    icon: ShieldCheck,
    title: "Conforme aux guidelines Google",
    desc: "Automatisations respectueuses des règles anti-spam Google. Risque de suspension proche de zéro, croissance durable garantie.",
  },
  {
    icon: Sparkles,
    title: "Tableau de bord simple",
    desc: "Conçu pour les commerçants nigériens. Pas de jargon. Suivez vos vues, appels, demandes d'itinéraire et clics site depuis un seul écran.",
  },
] as const

const STATS = [
  { v: '+340 %', l: "vues Google Maps en 90 jours" },
  { v: '24 / 7', l: 'publications + réponses' },
  { v: '0 €', l: 'budget publicitaire requis' },
  { v: '+62', l: 'entreprises locales servies' },
]

const STEPS = [
  {
    n: '01',
    title: 'Connectez votre fiche',
    desc: "Liaison sécurisée en 2 minutes via Google Business Profile. Pas de mot de passe à partager, OAuth officiel uniquement.",
  },
  {
    n: '02',
    title: 'Décrivez votre activité',
    desc: "Type de commerce, villes cibles, langue, ton souhaitée. BoostMyCommerce construit un profil éditorial sur mesure.",
  },
  {
    n: '03',
    title: "Laissez l'automatisation travailler",
    desc: "Posts hebdomadaires, réponses aux avis 24/7, optimisation SEO continue. Vous validez en un clic depuis WhatsApp.",
  },
] as const

const TESTIMONIALS = [
  {
    name: 'Aïcha Mahamadou',
    role: 'Restauratrice — Niamey',
    body: "En 3 mois ma fiche est passée de invisible à première position sur « restaurant niamey ». Les appels entrants ont doublé.",
  },
  {
    name: 'Ibrahim Souley',
    role: 'Garagiste — Maradi',
    body: "Je n'avais pas le temps de répondre aux avis. Maintenant chaque client reçoit une réponse en moins d'une heure, en haoussa ou en français.",
  },
  {
    name: 'Fatima Boukari',
    role: 'Salon de coiffure — Zinder',
    body: "Le plan à 49 €/mois est largement rentabilisé. J'ai gagné 12 nouvelles clientes en 6 semaines sans toucher à rien.",
  },
] as const

const TIERS = [
  {
    name: 'Starter',
    price: '49 €',
    period: '/ mois',
    blurb: 'Pour les très petites fiches qui démarrent.',
    features: [
      '1 établissement Google',
      '4 posts automatisés / mois',
      'Réponses IA aux avis (FR + EN)',
      'Tableau de bord de base',
    ],
    cta: 'Démarrer',
    highlighted: false,
  },
  {
    name: 'Croissance',
    price: '99 €',
    period: '/ mois',
    blurb: 'Le choix des commerces ambitieux au Niger.',
    features: [
      'Jusqu’à 3 établissements',
      'Publications illimitées',
      'Réponses IA multilingues (FR, EN, Hausa)',
      'SEO local avancé + audit mensuel',
      'Support WhatsApp dédié',
    ],
    cta: 'Choisir Croissance',
    highlighted: true,
  },
  {
    name: 'Agence',
    price: '149 €',
    period: '/ mois',
    blurb: 'Pour les agences qui gèrent un portefeuille de clients.',
    features: [
      'Établissements illimités',
      'Multi-comptes + rôles d’équipe',
      'API & intégration CRM',
      'Reporting client en marque blanche',
      'Account manager dédié',
    ],
    cta: "Parler à l'équipe",
    highlighted: false,
  },
] as const

const FAQS = [
  {
    q: 'BoostMyCommerce est-il conforme aux règles de Google ?',
    a: "Oui. Nous utilisons uniquement l'API officielle Google Business Profile et respectons scrupuleusement les politiques anti-spam. Aucun risque de suspension, contrairement aux outils qui automatisent via des hacks non-officiels.",
  },
  {
    q: "Combien de temps avant de voir des résultats ?",
    a: "La plupart de nos clients constatent une hausse des vues Google Maps dès la 3ᵉ semaine. Les classements dans le pack local s'améliorent continuellement sur 90 à 120 jours selon la concurrence locale.",
  },
  {
    q: "Faut-il parler anglais ou savoir se servir d'outils complexes ?",
    a: "Non. L'interface est en français simple, le tableau de bord est pensé pour les commerçants nigériens. Et tout est accessible depuis WhatsApp pour valider une publication ou un avis en un clic.",
  },
  {
    q: 'Puis-je annuler à tout moment ?',
    a: "Oui. Aucun engagement. Vous pouvez suspendre ou annuler votre abonnement depuis le tableau de bord, sans frais cachés.",
  },
  {
    q: 'Couvrez-vous toutes les villes du Niger ?',
    a: "Toutes. Niamey, Maradi, Zinder, Tahoua, Agadez, Diffa, Dosso — et même les quartiers. BoostMyCommerce est conçu pour le marché nigérien, pas une adaptation générique.",
  },
]

const PAIN_POINTS = [
  "Vous publiez quand vous y pensez — pas quand vos clients cherchent.",
  "Les avis négatifs restent sans réponse pendant des semaines.",
  "Votre fiche stagne en page 2 alors que vos concurrents captent l'attention.",
  "Vous payez un community manager qui n'a pas le temps de s'occuper du local.",
]

const TESTIMONIAL_RATINGS = [
  { star: Star, full: 4, half: 1 },
  { star: Star, full: 5, half: 0 },
  { star: Star, full: 4, half: 1 },
]

export const Route = createFileRoute('/')({
  head: () => ({
    meta: [
      { title: 'BoostMyCommerce — Automatisez votre fiche Google Business Profile au Niger' },
      {
        name: 'description',
        content:
          "BoostMyCommerce automatise les publications, réponses aux avis et SEO local de votre fiche Google Business Profile pour les entreprises nigériennes. Plus de visibilité sur Google Maps, plus de clients.",
      },
      { name: 'keywords', content: 'Google Business Profile, SEO local, Google Maps Niger, automatisation avis, fiche Google entreprise, Niamey, Maradi, Zinder, BoostMyCommerce' },
      { name: 'robots', content: 'index, follow, max-image-preview:large' },
      { name: 'author', content: 'Hamadine — BoostMyCommerce' },
      { property: 'og:title', content: 'BoostMyCommerce — Plus de clients via Google Maps au Niger' },
      {
        property: 'og:description',
        content:
          'Automatisez votre fiche Google Business Profile : publications, réponses aux avis, SEO local. Conçu pour les entreprises nigériennes.',
      },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: 'fr_FR' },
      { property: 'og:site_name', content: 'BoostMyCommerce' },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: 'BoostMyCommerce — Google Business Profile automatisé au Niger' },
      {
        name: 'twitter:description',
        content: "Publications, réponses et SEO local automatisés pour les commerces nigériens. À partir de 49 €/mois.",
      },
    ],
    links: [
      { rel: 'canonical', href: 'https://boostmycom.com/' },
    ],
  }),
  component: Home,
})

function Home() {
  return (
    <main className="relative isolate overflow-hidden bg-background text-foreground">
      {/* Decorative background — soft warm glow tied to the copper primary */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[720px] overflow-hidden"
        style={{
          background:
            'radial-gradient(60% 60% at 50% 0%, oklch(0.66 0.142 46 / 0.18), transparent 60%), radial-gradient(40% 40% at 80% 10%, oklch(0.74 0.13 80 / 0.08), transparent 70%)',
        }}
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 opacity-[0.35] [background-image:linear-gradient(oklch(1_0_0/0.04)_1px,transparent_1px),linear-gradient(90deg,oklch(1_0_0/0.04)_1px,transparent_1px)] [background-size:48px_48px] [mask-image:radial-gradient(ellipse_60%_55%_at_50%_0%,black,transparent_75%)]"
      />

      <Navbar />

      <Hero />

      <TrustBar />

      <PainSection />

      <FeaturesSection />

      <HowItWorks />

      <StatsSection />

      <TestimonialsSection />

      <PricingSection />

      <FAQSection />

      <CTASection />

      <Footer />
    </main>
  )
}

/* ─────────────────────────── NAVBAR ─────────────────────────── */

function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground shadow-md">
            <Globe2 className="h-4 w-4" />
          </span>
          <span className="text-base">BoostMyCommerce</span>
        </Link>

        <nav className="hidden items-center gap-7 text-sm text-muted-foreground md:flex" aria-label="Navigation principale">
          <a href="#fonctionnalites" className="transition-colors hover:text-foreground">Fonctionnalités</a>
          <a href="#processus" className="transition-colors hover:text-foreground">Comment ça marche</a>
          <a href="#tarifs" className="transition-colors hover:text-foreground">Tarifs</a>
          <a href="#faq" className="transition-colors hover:text-foreground">FAQ</a>
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/"
            className="hidden text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline"
          >
            Se connecter
          </Link>
          <Link
            to="/"
            className="group inline-flex items-center gap-1.5 rounded-md bg-primary px-3.5 py-2 text-sm font-semibold text-primary-foreground shadow-md transition-all hover:shadow-glow"
          >
            Démarrer
            <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </header>
  )
}

/* ─────────────────────────── HERO ─────────────────────────── */

function Hero() {
  return (
    <section className="relative mx-auto max-w-6xl px-4 pb-24 pt-16 sm:px-6 sm:pt-24 lg:pb-32 lg:pt-32">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/60 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
            <span className="relative grid h-2 w-2 place-items-center">
              <span className="absolute inset-0 animate-ping rounded-full bg-primary/60" />
              <span className="relative h-2 w-2 rounded-full bg-primary" />
            </span>
            Conçu pour les entreprises nigériennes
          </span>

          <h1 className="mt-6 text-balance font-serif text-4xl leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
            Vos clients vous cherchent sur{' '}
            <span className="relative inline-block text-primary">
              Google Maps
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-1 -z-10 h-3 rounded-sm bg-primary/20"
              />
            </span>
            .
            <br />
            <span className="text-muted-foreground">Soyez le premier qu'ils trouvent.</span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty text-base text-muted-foreground sm:text-lg">
            BoostMyCommerce automatise votre fiche Google Business Profile :
            publications programmées, réponses IA aux avis 24/7 et SEO local
            renforcé — pour que votre commerce domine les résultats à Niamey,
            Maradi, Zinder et partout au Niger.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:scale-[1.02] active:scale-[0.99]"
            >
              Essai gratuit 14 jours
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <a
              href="#processus"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-card/40 px-5 py-3 text-sm font-medium text-foreground/90 transition-colors hover:bg-card"
            >
              Voir une démo
            </a>
          </div>

          <ul className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted-foreground">
            <li className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              Sans engagement
            </li>
            <li className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              API Google officielle
            </li>
            <li className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary" />
              Support WhatsApp
            </li>
          </ul>
        </div>

        <HeroPreview />
      </div>
    </section>
  )
}

function HeroPreview() {
  return (
    <div className="relative">
      {/* Glow blob */}
      <div
        aria-hidden
        className="absolute -inset-6 -z-10 rounded-3xl bg-primary/10 blur-3xl"
      />

      <div className="relative rounded-2xl border border-border bg-card/80 p-3 shadow-lg backdrop-blur">
        {/* Browser chrome */}
        <div className="flex items-center justify-between rounded-t-xl bg-muted/40 px-3 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-destructive/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-chart-4/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-primary/70" />
          </div>
          <span className="rounded bg-background/50 px-2 py-0.5 font-mono text-[10px] text-muted-foreground">
            google.com/maps › Boucherie du Fleuve, Niamey
          </span>
          <span className="w-12" />
        </div>

        <div className="space-y-3 rounded-b-xl bg-background/70 p-4">
          <div className="flex items-start gap-3">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-primary/15 font-serif text-lg font-bold text-primary">
              B
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline gap-x-2">
                <h3 className="truncate font-semibold">Boucherie du Fleuve</h3>
                <span className="inline-flex items-center gap-0.5 text-xs text-chart-4">
                  <Star className="h-3 w-3 fill-current" />
                  <Star className="h-3 w-3 fill-current" />
                  <Star className="h-3 w-3 fill-current" />
                  <Star className="h-3 w-3 fill-current" />
                  <Star className="h-3 w-3 fill-current" />
                  <span className="ml-1 text-foreground">4,9</span>
                </span>
              </div>
              <p className="text-xs text-muted-foreground">
                Boucherie · Ouvert · Ferme à 21:00 · Quartier Plateau, Niamey
              </p>
              <div className="mt-2 flex flex-wrap gap-1">
                {['Viande halal', 'Agneau frais', 'Traiteur', 'Livraison'].map((t) => (
                  <span
                    key={t}
                    className="rounded-full border border-border bg-card/60 px-2 py-0.5 text-[10px] text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {[
              { l: 'Vues', v: '8 412', t: '+38%' },
              { l: 'Appels', v: '347', t: '+22%' },
              { l: 'Itinéraires', v: '1 105', t: '+45%' },
            ].map((m) => (
              <div key={m.l} className="rounded-md border border-border bg-card/60 p-2">
                <div className="text-[10px] uppercase tracking-wide text-muted-foreground">{m.l}</div>
                <div className="mt-1 text-lg font-semibold tabular-nums">{m.v}</div>
                <div className="text-[10px] text-primary">↗ {m.t}</div>
              </div>
            ))}
          </div>

          <div className="rounded-md border border-border bg-card/60 p-3">
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <Wand2 className="h-3 w-3 text-primary" />
                Publication générée par IA · il y a 2 h
              </span>
              <span className="rounded bg-primary/15 px-1.5 py-0.5 text-primary">Publiée</span>
            </div>
            <p className="mt-1.5 text-xs text-foreground/90">
              « Agneau frais du jour, découpé à la demande. Ouverts jusqu'à 21h au Plateau. 🥩 »
            </p>
          </div>

          <div className="rounded-md border border-border bg-card/60 p-3">
            <div className="flex items-center justify-between text-[11px] text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <MessagesSquare className="h-3 w-3 text-primary" />
                Avis · réponse automatique
              </span>
              <span className="font-mono">★★★★★</span>
            </div>
            <p className="mt-1.5 text-xs italic text-foreground/80">
              "Service rapide et viande de qualité. Merci !"
            </p>
            <p className="mt-1.5 text-xs text-foreground/90">
              ↳ Merci Aïssata, ravis de vous servir. À très vite à la boucherie ! — Hamadine
            </p>
          </div>
        </div>
      </div>

      {/* Floating notification */}
      <div className="absolute -bottom-6 left-4 hidden w-72 -translate-y-4 rounded-xl border border-border bg-card/90 p-3 shadow-lg backdrop-blur sm:flex sm:items-center sm:gap-3">
        <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/15 text-primary">
          <TrendingUp className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="text-xs font-semibold">+38% de vues ce mois-ci</p>
          <p className="truncate text-[11px] text-muted-foreground">
            "agence marketing niamey" — top 3
          </p>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────── TRUST BAR ─────────────────────────── */

function TrustBar() {
  return (
    <section aria-label="Indicateurs de confiance" className="border-y border-border/60 bg-card/30 py-8">
      <div className="mx-auto grid max-w-6xl grid-cols-2 gap-y-6 px-4 sm:px-6 md:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.l} className="text-center">
            <div className="font-serif text-3xl text-foreground sm:text-4xl">{s.v}</div>
            <div className="mt-1 text-xs text-muted-foreground sm:text-sm">{s.l}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────── PAIN SECTION ─────────────────────────── */

function PainSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
      <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Le problème
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
            Vos clients Google Maps ne vous trouvent pas.
            <span className="text-muted-foreground"> Ils trouvent vos concurrents.</span>
          </h2>
          <p className="mt-5 text-base text-muted-foreground sm:text-lg">
            8 entreprises sur 10 cherchent un commerce local sur Google Maps avant
            de décider où acheter. Sans publications régulières ni réponses aux
            avis, votre fiche s'efface — peu importe la qualité de votre produit.
          </p>
        </div>

        <ul className="space-y-3">
          {PAIN_POINTS.map((p) => (
            <li
              key={p}
              className="flex items-start gap-3 rounded-lg border border-border bg-card/50 p-4"
            >
              <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-destructive/15 text-destructive">
                <CircleDot className="h-3.5 w-3.5" />
              </span>
              <p className="text-sm text-foreground/90">{p}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

/* ─────────────────────────── FEATURES ─────────────────────────── */

function FeaturesSection() {
  return (
    <section id="fonctionnalites" className="border-y border-border/60 bg-card/30 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Fonctionnalités
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
            Tout ce que Google Maps demande.
            <br />
            <span className="text-muted-foreground">Sans rien faire.</span>
          </h2>
          <p className="mt-5 text-base text-muted-foreground sm:text-lg">
            Une pile d'automatisations conçue pour les commerçants nigériens —
            rapide à installer, simple à utiliser, redoutablement efficace.
          </p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <article
              key={f.title}
              className="group relative overflow-hidden rounded-xl border border-border bg-card/80 p-6 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-glow"
            >
              <span className="grid h-10 w-10 place-items-center rounded-lg bg-primary/15 text-primary">
                <f.icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-base font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>

              <span
                aria-hidden
                className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent opacity-0 transition-opacity group-hover:opacity-100"
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── HOW IT WORKS ─────────────────────────── */

function HowItWorks() {
  return (
    <section id="processus" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Comment ça marche
        </p>
        <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
          Opérationnel en moins de 5 minutes.
        </h2>
      </div>

      <ol className="mt-14 grid gap-5 md:grid-cols-3">
        {STEPS.map((s) => (
          <li
            key={s.n}
            className="relative rounded-2xl border border-border bg-card/70 p-6"
          >
            <span className="font-mono text-xs font-semibold text-primary">{s.n}</span>
            <h3 className="mt-2 text-base font-semibold tracking-tight">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

/* ─────────────────────────── STATS (deep) ─────────────────────────── */

function StatsSection() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
      <div className="overflow-hidden rounded-2xl border border-border bg-gradient-to-br from-card to-card/40 p-8 sm:p-12">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <h2 className="font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
              Le référencement local, mesuré.
            </h2>
            <p className="mt-4 max-w-md text-muted-foreground">
              Des indicateurs lisibles, partagés en direct, utiles à votre
              activité — pas des dashboards complexes réservés aux experts.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs text-primary">
              <Sparkles className="h-3 w-3" />
              Données issues de clients actifs
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {[
              { k: 'Appels entrants', v: '×3,1', desc: 'moyenne 90 jours' },
              { k: 'Demandes d’itinéraire', v: '+74%', desc: 'packs locaux gagnés' },
              { k: 'Note moyenne', v: '4,8', desc: 'sur 5 (après 60 j)' },
              { k: 'Réponse aux avis', v: '< 1h', desc: '24/7 multilingue' },
            ].map((m) => (
              <div key={m.k} className="rounded-xl border border-border bg-background/50 p-4">
                <div className="font-serif text-3xl text-primary sm:text-4xl">{m.v}</div>
                <div className="mt-1 text-sm font-medium">{m.k}</div>
                <div className="text-xs text-muted-foreground">{m.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── TESTIMONIALS ─────────────────────────── */

function TestimonialsSection() {
  return (
    <section className="border-y border-border/60 bg-card/30 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Ils nous font confiance
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
            Des commerçants nigériens.
            <span className="text-muted-foreground"> Des résultats concrets.</span>
          </h2>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className="flex h-full flex-col justify-between rounded-xl border border-border bg-card/80 p-6"
            >
              <div>
                <div className="flex items-center gap-0.5 text-primary">
                  {Array.from({ length: TESTIMONIAL_RATINGS[i].full }).map((_, k) => (
                    <Star key={`f${k}`} className="h-4 w-4 fill-current" />
                  ))}
                  {TESTIMONIAL_RATINGS[i].half === 1 && <StarHalf className="h-4 w-4 fill-current" />}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-foreground/90">
                  « {t.body} »
                </blockquote>
              </div>
              <figcaption className="mt-5 flex items-center gap-3 border-t border-border pt-4 text-sm">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-primary/15 font-semibold text-primary">
                  {t.name[0]}
                </span>
                <span>
                  <span className="block font-medium">{t.name}</span>
                  <span className="block text-xs text-muted-foreground">{t.role}</span>
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── PRICING ─────────────────────────── */

function PricingSection() {
  return (
    <section id="tarifs" className="mx-auto max-w-6xl px-4 py-24 sm:px-6 sm:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Tarifs
        </p>
        <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
          Un prix simple.
          <span className="text-muted-foreground"> Un ROI immédiat.</span>
        </h2>
        <p className="mt-5 text-base text-muted-foreground sm:text-lg">
          14 jours d'essai, sans carte bancaire. Annulation libre à tout moment.
        </p>
      </div>

      <div className="mt-14 grid gap-5 lg:grid-cols-3">
        {TIERS.map((t) => (
          <article
            key={t.name}
            className={[
              'relative flex flex-col rounded-2xl border bg-card/80 p-7 transition-all',
              t.highlighted
                ? 'border-primary/60 shadow-glow lg:-translate-y-2'
                : 'border-border hover:border-primary/40',
            ].join(' ')}
          >
            {t.highlighted && (
              <span className="absolute -top-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1 rounded-full bg-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground">
                <Sparkles className="h-3 w-3" />
                Le plus choisi
              </span>
            )}

            <header>
              <h3 className="text-lg font-semibold">{t.name}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{t.blurb}</p>
            </header>

            <div className="mt-5 flex items-baseline gap-1">
              <span className="font-serif text-5xl">{t.price}</span>
              <span className="text-sm text-muted-foreground">{t.period}</span>
            </div>

            <ul className="mt-6 space-y-2.5">
              {t.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                  <span className="text-foreground/90">{f}</span>
                </li>
              ))}
            </ul>

            <Link
              to="/"
              className={[
                'mt-7 inline-flex items-center justify-center gap-1.5 rounded-md px-4 py-2.5 text-sm font-semibold transition-all',
                t.highlighted
                  ? 'bg-primary text-primary-foreground shadow-glow hover:scale-[1.02]'
                  : 'border border-border bg-background/60 text-foreground hover:bg-card',
              ].join(' ')}
            >
              {t.cta}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

/* ─────────────────────────── FAQ ─────────────────────────── */

function FAQSection() {
  return (
    <section id="faq" className="border-t border-border/60 bg-card/30 py-24 sm:py-28">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
            Questions fréquentes
          </p>
          <h2 className="mt-3 font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
            Vos questions. Nos réponses.
          </h2>
        </div>

        <dl className="mt-12 space-y-3">
          {FAQS.map((f) => (
            <details
              key={f.q}
              className="group rounded-xl border border-border bg-card/80 p-5 open:shadow-md"
            >
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-base font-medium marker:hidden">
                <span>{f.q}</span>
                <ArrowRight className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-90" />
              </summary>
              <dd className="mt-3 text-sm leading-relaxed text-muted-foreground">{f.a}</dd>
            </details>
          ))}
        </dl>
      </div>
    </section>
  )
}

/* ─────────────────────────── CTA ─────────────────────────── */

function CTASection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/20 via-card to-card p-10 sm:p-14">
        <div
          aria-hidden
          className="pointer-events-none absolute -right-10 -top-10 h-64 w-64 rounded-full bg-primary/30 blur-3xl"
        />
        <div className="relative max-w-2xl">
          <h2 className="font-serif text-3xl leading-tight tracking-tight sm:text-4xl">
            Prêt à conquérir Google Maps au Niger ?
          </h2>
          <p className="mt-4 max-w-xl text-foreground/80">
            Rejoignez les dizaines d'entreprises nigériennes qui automatisent
            leur visibilité locale avec BoostMyCommerce. 14 jours d'essai, sans
            engagement.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 rounded-md bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-all hover:scale-[1.02]"
            >
              Démarrer maintenant
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <a
              href="mailto:hamadine@boostmycom.com"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-background/40 px-5 py-3 text-sm font-medium text-foreground hover:bg-background/70"
            >
              Parler à Hamadine
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ─────────────────────────── FOOTER ─────────────────────────── */

function Footer() {
  return (
    <footer className="border-t border-border/60 bg-card/40">
      <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
          <div>
            <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground shadow-md">
                <Globe2 className="h-4 w-4" />
              </span>
              <span>BoostMyCommerce</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm text-muted-foreground">
              La plateforme n°1 d'automatisation Google Business Profile pour
              les entreprises nigériennes. Conçue et dirigée par Hamadine à
              Niamey.
            </p>
            <p className="mt-4 text-xs text-muted-foreground">
              🇳🇪 Niamey · Maradi · Zinder · Tahoua · Agadez
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Produit</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href="#fonctionnalites" className="hover:text-foreground">Fonctionnalités</a></li>
              <li><a href="#tarifs" className="hover:text-foreground">Tarifs</a></li>
              <li><a href="#faq" className="hover:text-foreground">FAQ</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Entreprise</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li><a href="mailto:hamadine@boostmycom.com" className="hover:text-foreground">Contact</a></li>
              <li><a href="#" className="hover:text-foreground">Conditions</a></li>
              <li><a href="#" className="hover:text-foreground">Confidentialité</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold">Local</h4>
            <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
              <li>Niamey, Niger</li>
              <li>hamadine@boostmycom.com</li>
              <li>+227 90 00 00 00</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-border/60 pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center">
          <span>© {new Date().getFullYear()} BoostMyCommerce. Tous droits réservés.</span>
          <span className="font-mono">Fait avec soin au Sahel.</span>
        </div>
      </div>
    </footer>
  )
}
