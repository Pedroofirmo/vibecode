import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Instagram,
  Target,
  Code2,
  ArrowRight,
  MessageCircle,
  Sparkles,
  TrendingUp,
  Palette,
  Rocket,
  Globe,
  Menu,
  X,
  Mail,
  Building2,
} from "lucide-react";
import logoMark from "@/assets/vibecode-mark.png";
import bgAbstract from "@/assets/bg-abstract.jpg";
import projSocial from "@/assets/project-social.jpg";
import projAds from "@/assets/project-ads.jpg";
import projAds2 from "@/assets/project-ads-2.jpg";
import projSocialPosts from "@/assets/project-social-posts.png";
import projFollowers from "@/assets/project-followers.png";
import projWebsite from "@/assets/project-website.png";
import projVideo from "@/assets/project-video.png";

export const Route = createFileRoute("/")({
  component: Index,
});

const NAV = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Benefícios", href: "#beneficios" },
  { label: "Projetos", href: "#projetos" },
  { label: "Contato", href: "#contato" },
];

const WHATSAPP_URL = "https://api.whatsapp.com/send?phone=5588992990673&text=Ol%C3%A1%2C%20vim%20pelo%20site%20-%20gostaria%20de%20um%20or%C3%A7amento";
const INSTAGRAM_URL = "https://www.instagram.com/vibecode.studio";

const SERVICES = [
  { icon: Instagram, title: "Social Media", desc: "Gestão completa de redes sociais com identidade visual e posts personalizados do seu jeito." },
  { icon: Target, title: "Campanhas de trafégo", desc: "Investimentos baixos com resultados incrivéis, já pensou sua marca ser conhecida por todo o brasil e região." },
  { icon: Code2, title: "Criação de Land Pages", desc: "Sites modernos que transmitem sua marca com autoridade de uma forma diferente dos seus concorrentes." },
];

const BENEFITS = [
  { icon: Sparkles, title: "Presença Digital Profissional", desc: "Uma marca consistente, sofisticada e reconhecível em todos os canais." },
  { icon: TrendingUp, title: "Anúncios Mais Profissionais", desc: "Criativos que destacam sua marca e geram performance real." },
  { icon: Rocket, title: "Sites Profissionais", desc: "Deixe sua marca mais autoritaria com um site para passar maior credibilidade" },
];

const PROJECTS = [
  { img: projSocial, title: "Gestão do seu Instagram ", tag: "Social Media", span: "md:col-span-2 md:row-span-2" },
  { img: projAds, title: "​Diferenciando sua marca das demais", tag: "​LANDING PAGES", span: "" },
  { img: projFollowers, title: "Crescimento real de seguidores", tag: "Resultados", span: "" },
  { img: projAds2, title: "Campanhas que elevam sua marca", tag: "​LANDING PAGES", span: "" },
  { img: projWebsite, title: "Sites elegantes e modernos", tag: "​SITES", span: "" },
  { img: projSocialPosts, title: "Criativos para redes sociais", tag: "Social Media", span: "" },
];

const STEPS = [
  { n: "01", title: "Planejamento", desc: "Imersão na marca, análise de mercado e definição de objetivos claros." },
  { n: "02", title: "Criação", desc: "Desenvolvimento de identidade, conteúdos e materiais com padrão premium." },
  { n: "03", title: "Estratégia", desc: "Plano de ação personalizado para cada canal e cada audiência." },
  { n: "04", title: "Divulgação", desc: "Execução de campanhas, anúncios e conteúdos com performance contínua." },
  { n: "05", title: "Crescimento", desc: "Análise, otimização e escala consistente dos resultados da sua marca." },
];

function GlowOrbs() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute -top-32 -left-32 h-[480px] w-[480px] rounded-full bg-primary/20 blur-[120px] animate-pulse-glow" />
      <div className="absolute top-1/3 -right-40 h-[520px] w-[520px] rounded-full bg-primary/15 blur-[140px] animate-pulse-glow" style={{ animationDelay: "1.5s" }} />
      <div className="absolute bottom-0 left-1/3 h-[400px] w-[400px] rounded-full bg-primary/10 blur-[120px] animate-pulse-glow" style={{ animationDelay: "3s" }} />
    </div>
  );
}

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? "bg-background/70 backdrop-blur-xl border-b border-border" : "bg-transparent"}`}>
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-20 flex items-center justify-between">
        <a href="#inicio" className="flex items-center gap-3 group">
          <img src={logoMark} alt="VIBECODE" className="h-10 w-10 object-contain transition-all duration-500 group-hover:drop-shadow-[0_0_12px_oklch(0.86_0.18_158_/_0.7)]" />
          <span className="font-[Space_Grotesk] text-xl font-bold tracking-[0.18em] text-foreground hidden sm:inline">VIBECODE</span>
        </a>

        <nav className="hidden md:flex items-center gap-9">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
              {n.label}
            </a>
          ))}
        </nav>

        <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hidden md:inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground glow-sm hover:scale-105 transition-transform">
          Fale conosco <ArrowRight className="h-4 w-4" />
        </a>

        <button onClick={() => setOpen((s) => !s)} className="md:hidden text-foreground p-2">
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-background/95 backdrop-blur-xl border-t border-border">
          <div className="px-6 py-6 flex flex-col gap-4">
            {NAV.map((n) => (
              <a key={n.href} href={n.href} onClick={() => setOpen(false)} className="text-base text-foreground/90 hover:text-primary">
                {n.label}
              </a>
            ))}
            <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-5 py-3 text-sm font-medium text-primary-foreground">
              Fale conosco <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0" style={{ backgroundImage: `url(${bgAbstract})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.35 }} />
      <div className="absolute inset-0 bg-gradient-to-b from-background/60 via-background/80 to-background" />
      <div className="absolute inset-0 grid-bg opacity-30" />
      <GlowOrbs />

      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 mb-6 text-xs uppercase tracking-[0.18em] text-primary"
        >
          <Sparkles className="h-3.5 w-3.5" /> AGÊNCIA DIGITAL & SOCIAL MEDIA<br />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="font-[Space_Grotesk] text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight"
        >
          <span className="text-gradient">Marketing e Tecnologia</span>
          <br />
          <span className="text-foreground">que elevam sua marca</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="mt-7 max-w-2xl mx-auto text-base md:text-lg text-muted-foreground leading-relaxed"
        >
          Aqui criamos a presença de sua marca nas redes sociais sites modernos e estratégias de campanhas, para marcas que querem se destacar com identidade e autoridade.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.65 }}
          className="mt-10 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground glow hover:scale-[1.03] transition-transform">
            Solicitar orçamento <ArrowRight className="h-4 w-4" />
          </a>
          <a href="#servicos" className="inline-flex items-center justify-center gap-2 rounded-full glass px-8 py-4 text-sm font-medium text-foreground hover:border-primary/50 transition-all">
            Ver serviços
          </a>
        </motion.div>
      </div>
    </section>
  );
}

function SectionTitle({ kicker, title, desc }: { kicker: string; title: React.ReactNode; desc?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7 }}
      className="max-w-2xl mx-auto text-center mb-16"
    >
      <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 mb-5 text-xs uppercase tracking-[0.18em] text-primary">
        {kicker}
      </div>
      <h2 className="font-[Space_Grotesk] text-4xl md:text-5xl font-bold tracking-tight text-foreground">{title}</h2>
      {desc && <p className="mt-5 text-muted-foreground text-base md:text-lg">{desc}</p>}
    </motion.div>
  );
}

function Services() {
  return (
    <section id="servicos" className="relative py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          kicker="Serviços"
          title={<>Soluções <span className="text-gradient">completas</span> para você e sua marca</>}
          desc="Tudo que sua empresa precisa para crescer nas redes sociais e a sua não pode ficar de fora."
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {SERVICES.map((s, i) => (
            <motion.div
              key={s.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group relative glass rounded-2xl p-7 hover:border-primary/50 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_0_40px_oklch(0.86_0.18_158_/_0.25)]"
            >
              <div className="mb-6 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 border border-primary/30 text-primary group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                <s.icon className="h-6 w-6" />
              </div>
              <h3 className="font-[Space_Grotesk] text-xl font-semibold text-foreground mb-2.5">{s.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-primary/0 via-primary/0 to-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section id="beneficios" className="relative py-28 px-6 overflow-hidden">
      <div className="absolute inset-0" style={{ backgroundImage: `url(${bgAbstract})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.25 }} />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/85 to-background" />
      <GlowOrbs />

      <div className="relative mx-auto max-w-7xl">
        <SectionTitle
          kicker="Benefícios"
          title={<>O que sua marca ganha <span className="text-gradient">trabalhando</span> com a gente</>}
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {BENEFITS.map((b, i) => (
            <motion.div
              key={b.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.08 }}
              className="group glass rounded-2xl p-8 hover:border-primary/40 transition-all duration-500"
            >
              <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary border border-primary/30 group-hover:rotate-6 transition-transform">
                <b.icon className="h-6 w-6" />
              </div>
              <h3 className="font-[Space_Grotesk] text-lg font-semibold text-foreground mb-2">{b.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{b.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="projetos" className="relative py-28 px-6">
      <div className="mx-auto max-w-7xl">
        <SectionTitle
          kicker="Projetos"
          title={<>Um pouco do nosso <span className="text-gradient">trabalho</span></>}
          desc="Sites, landing pages, campanhas e identidades visuais criadas para marcas reais."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3 md:auto-rows-[220px] lg:auto-rows-[240px]">
          {PROJECTS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className={`group relative overflow-hidden rounded-2xl glass aspect-[4/3] min-h-[220px] md:min-h-0 md:h-full md:aspect-auto ${p.span}`}
            >
              <img src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <span className="text-xs uppercase tracking-[0.18em] text-primary">{p.tag}</span>
                <h3 className="font-[Space_Grotesk] text-xl font-semibold text-foreground mt-1">{p.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  return (
    <section className="relative py-28 px-6">
      <div className="mx-auto max-w-6xl">
        <SectionTitle
          kicker="Processo"
          title={<>Como <span className="text-gradient">trabalhamos</span></>}
          desc="Um processo claro, estratégico e construído para gerar resultado em cada etapa."
        />

        <div className="relative">
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/40 to-transparent hidden md:block" />
          <div className="space-y-8 md:space-y-16">
            {STEPS.map((s, i) => (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className={`relative flex flex-col md:flex-row items-center gap-6 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                <div className="md:w-1/2 md:px-10">
                  <div className="glass rounded-2xl p-7 hover:border-primary/40 transition-all">
                    <div className="font-[Space_Grotesk] text-5xl font-bold text-primary/30 mb-2">{s.n}</div>
                    <h3 className="font-[Space_Grotesk] text-2xl font-semibold text-foreground mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
                  </div>
                </div>
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 h-4 w-4 rounded-full bg-primary glow-sm" />
                <div className="md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="contato" className="relative py-32 px-6 overflow-hidden">
      <div className="absolute inset-0" style={{ backgroundImage: `url(${bgAbstract})`, backgroundSize: "cover", backgroundPosition: "center", opacity: 0.4 }} />
      <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/70 to-background" />
      <GlowOrbs />

      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 mb-6 text-xs uppercase tracking-[0.18em] text-primary">
            <Globe className="h-3.5 w-3.5" /> Vamos conversar
          </div>
          <h2 className="font-[Space_Grotesk] text-4xl md:text-6xl font-bold tracking-tight leading-[1.05]">
            Pronto para levar sua marca <br />
            <span className="text-gradient">para o próximo nível?</span>
          </h2>
          <p className="mt-6 text-muted-foreground text-base md:text-lg max-w-xl mx-auto">
            Conte sua ideia para a gente. Vamos desenhar a melhor estratégia para o seu projeto.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold text-primary-foreground glow hover:scale-[1.03] transition-transform"
            >
              <MessageCircle className="h-4 w-4" /> Falar no WhatsApp
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full glass px-8 py-4 text-sm font-medium text-foreground hover:border-primary/50 transition-all"
            >
              <Instagram className="h-4 w-4" /> @vibecode.studio
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-2">
            <a href="#inicio" className="inline-flex items-center gap-3">
              <img src={logoMark} alt="VIBECODE" className="h-10 w-10 object-contain" />
              <span className="font-[Space_Grotesk] text-2xl font-bold tracking-[0.18em] text-foreground">VIBECODE</span>
            </a>
            <p className="mt-5 text-sm text-muted-foreground max-w-sm leading-relaxed">
              Agência digital premium de tecnologia e marketing. Construindo presença digital com identidade e autoridade.
            </p>
          </div>
          <div>
            <h4 className="font-[Space_Grotesk] text-sm font-semibold text-foreground mb-4">Navegação</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {NAV.map((n) => (
                <li key={n.href}>
                  <a href={n.href} className="hover:text-primary transition-colors">{n.label}</a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-[Space_Grotesk] text-sm font-semibold text-foreground mb-4">Contato</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary inline-flex items-center gap-2"><MessageCircle className="h-4 w-4" /><span>(88) 99299-0673</span></a></li>
              <li><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="hover:text-primary inline-flex items-center gap-2"><Instagram className="h-4 w-4" /><span>@vibecode.studio</span></a></li>
              <li><a href="mailto:contato@vibecode.studio" className="hover:text-primary inline-flex items-center gap-2"><Mail className="h-4 w-4" /><span>contato@vibecode.studio</span></a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} VIBECODE. Todos os direitos reservados.</p>
          <p>Tecnologia. Estratégia. Resultado.</p>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground antialiased">
      <Header />
      <main>
        <Hero />
        <Services />
        <Benefits />
        <Projects />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
