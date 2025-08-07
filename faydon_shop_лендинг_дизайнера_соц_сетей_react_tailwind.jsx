import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, Menu, X, Sparkles, MessageCircle, BadgePercent, Send, Link as LinkIcon } from "lucide-react";

// === Config ===
const LINKS = {
  tg: "https://t.me/FAYDON_PEREHODNIK",
};

const NAV = [
  { id: "home", label: "Главная" },
  { id: "services", label: "Услуги" },
  { id: "reviews", label: "Отзывы" },
  { id: "links", label: "Ссылки" },
];

const Section = ({ id, className = "", children }) => (
  <section id={id} className={`w-full max-w-6xl mx-auto px-4 sm:px-6 ${className}`}>{children}</section>
);

// --- Dev sanity tests (won't run in prod and won't break older bundlers)
function runDevTests() {
  console.assert(typeof LINKS.tg === "string" && /^https?:\/\//.test(LINKS.tg), "LINKS.tg must be a valid URL starting with http/https");
}
if (typeof window !== "undefined") {
  try {
    // Only run in dev if process exists and not production
    if (typeof process !== "undefined" && process.env && process.env.NODE_ENV !== "production") {
      runDevTests();
    }
  } catch (_) {
    // ignore
  }
}

export default function App() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  // add a subtle body bg color to match photo 1 if image not loaded yet
  useEffect(() => {
    document.body.style.backgroundColor = "#1a0f16";
    return () => {
      document.body.style.backgroundColor = "";
    };
  }, []);

  return (
    <div
      className="min-h-screen text-white"
      style={{
        // Photo 1 style: dark scene + neon pink shine over the image
        background:
          "url('/faydon-shop-banner.jpg') no-repeat center top / cover, radial-gradient(circle at center, rgba(255,0,76,0.8) 0%, rgba(160,0,60,0.95) 100%)",
        backgroundBlendMode: "overlay",
      }}
    >
      {/* HEADER */}
      <header className="sticky top-0 z-50 backdrop-blur bg-black/30 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-2xl bg-white/15 grid place-items-center shadow-inner">
              <Sparkles className="w-5 h-5" />
            </div>
            <span className="text-xl font-extrabold tracking-wide">
              FAYDON <span className="text-white/80">SHOP</span>
            </span>
          </div>

          <nav className="hidden md:flex items-center gap-2">
            {NAV.map((n) => (
              <Button
                key={n.id}
                variant="ghost"
                className="text-white/90 hover:text-white hover:bg-white/10 rounded-xl"
                onClick={() => scrollTo(n.id)}
              >
                {n.label}
              </Button>
            ))}
            <a href={LINKS.tg} target="_blank" rel="noreferrer">
              <Button className="rounded-xl bg-white text-gray-900 hover:bg-white/90">
                Заказать дизайн
              </Button>
            </a>
          </nav>

          <button
            className="md:hidden p-2 rounded-xl hover:bg-white/10"
            onClick={() => setOpen((v) => !v)}
            aria-label="Меню"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <div className="md:hidden border-t border-white/10 bg-black/50">
            <div className="max-w-6xl mx-auto px-4 py-3 flex flex-col gap-2">
              {NAV.map((n) => (
                <button
                  key={n.id}
                  onClick={() => scrollTo(n.id)}
                  className="text-left px-3 py-2 rounded-xl hover:bg-white/10"
                >
                  {n.label}
                </button>
              ))}
              <a
                className="px-3 py-2 rounded-xl bg-white text-gray-900 text-center"
                href={LINKS.tg}
                target="_blank"
                rel="noreferrer"
              >
                Заказать дизайн
              </a>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <Section id="home" className="pt-10 sm:pt-16 pb-12 bg-black/40 rounded-3xl">
        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h1 className="text-5xl sm:text-6xl font-extrabold leading-tight tracking-tight uppercase" style={{ textShadow: "0 6px 22px rgba(255,0,92,.55), 0 2px 0 rgba(0,0,0,.6)" }}>
              Быстрое и качественное оформление ваших социальных сетей
            </h1>
            <p className="mt-4 text-white/85 text-lg">
              Я начинающий дизайнер но стараюсь сделать все на высшем уровне
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={LINKS.tg} target="_blank" rel="noreferrer">
                <Button className="rounded-2xl bg-gradient-to-r from-[#ff1e56] to-[#ff4f8b] hover:opacity-90 px-6 py-6 text-base shadow-[0_0_24px_rgba(255,0,92,0.55)]">
                  Заказать дизайн
                </Button>
              </a>
            </div>
          </div>
        </div>
      </Section>

      {/* SERVICES */}
      <Section id="services" className="py-6 sm:py-10 bg-black/40 rounded-3xl mt-8">
        <div className="flex items-center gap-3 mb-6">
          <BadgePercent className="w-5 h-5" />
          <h2 className="text-3xl font-bold">Услуги</h2>
        </div>

        <div className="grid md:grid-cols-4 gap-4 md:gap-6">
          {[
            { title: "Аватарка", desc: "Иконка профиля для социальных сетей", price: "от 200 ₽" },
            { title: "Баннер / Обложка", desc: "Шапка для YouTube, VK или Telegram постов", price: "от 250 ₽" },
            { title: "Логотип", desc: "Лого — иконка для магазинов или проектов", price: "от 150 ₽" },
            { title: "Пакет оформления", desc: "Ава + баннер", price: "от 400 ₽" },
          ].map((s, i) => (
            <Card key={i} className="rounded-2xl border-white/20 bg-white/10 text-white backdrop-blur ring-1 ring-white/10 shadow-[0_10px_40px_rgba(0,0,0,0.35)] hover:shadow-[0_0_40px_rgba(255,0,120,0.35)] transition">
              <CardHeader>
                <CardTitle className="text-2xl">{s.title}</CardTitle>
                <p className="text-white/85">{s.desc}</p>
              </CardHeader>
              <CardContent>
                <div className="flex items-center justify-between mt-5">
                  <span className="text-xl font-extrabold">{s.price}</span>
                  <a href={LINKS.tg} target="_blank" rel="noreferrer">
                    <Button className="rounded-xl bg-white text-gray-900 hover:bg-white/90">Заказать</Button>
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* REVIEWS */}
      <Section id="reviews" className="py-10 bg-black/40 rounded-3xl mt-8">
        <div className="flex items-center gap-3 mb-6">
          <MessageCircle className="w-5 h-5" />
          <h2 className="text-3xl font-bold">Отзывы</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-4 md:gap-6">
          {[
            { name: "Ponihwyy", text: "Человек хоть и начинающий но получается довольно не плохо" },
            { name: "Ferk shop", text: "Аватарка не плохая для моего шопа пойдет" },
            { name: "FIKYS", text: "В целом все понравилось но хотелось бы видеть еще что то типо пака дизайнера в услугах" },
          ].map((r, i) => (
            <Card key={i} className="rounded-2xl border-white/20 bg-white/10 backdrop-blur ring-1 ring-white/10">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-pink-100">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="mt-4 text-white/90">“{r.text}”</p>
                <p className="mt-2 text-white/70 text-sm">— {r.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </Section>

      {/* LINKS */}
      <Section id="links" className="py-10 bg-black/40 rounded-3xl mt-8">
        <div className="flex items-center gap-3 mb-6">
          <LinkIcon className="w-5 h-5" />
          <h2 className="text-3xl font-bold">Ссылки</h2>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <a
            href={LINKS.tg}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl shadow bg-white/80 text-gray-900"
          >
            <Send className="w-4 h-4" /> Telegram
          </a>
        </div>
      </Section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 mt-10 bg-black/40 rounded-3xl">
        <Section id="footer" className="py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-white/80">
            <p>© {new Date().getFullYear()} FAYDON SHOP — дизайн для соц‑сетей</p>
            <div className="flex items-center gap-3">
              <a href={LINKS.tg} target="_blank" rel="noreferrer" className="underline underline-offset-4">
                Связаться в Telegram
              </a>
            </div>
          </div>
        </Section>
      </footer>

      {/* Floating CTA */}
      <a href={LINKS.tg} target="_blank" rel="noreferrer" className="fixed bottom-5 right-5 md:right-7 md:bottom-7">
        <Button className="rounded-full h-14 w-14 shadow-xl bg-white text-gray-900 hover:bg-white/90">
          <Send className="w-5 h-5" />
        </Button>
      </a>
    </div>
  );
}
