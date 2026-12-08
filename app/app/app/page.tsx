"use client";

import { useMemo, useState } from "react";
import {
  Search, Gamepad2, Home, Library, BookOpen,
  List, Heart, User, Star, Plus, Compass
} from "lucide-react";

const games = [
  { id: 1, name: "Red Dead Redemption 2", genre: "Aksiyon • Macera", year: 2018, color: "from-orange-950 to-stone-800", symbol: "🤠" },
  { id: 2, name: "Elden Ring", genre: "RPG • Soulslike", year: 2022, color: "from-yellow-950 to-amber-800", symbol: "⚔️" },
  { id: 3, name: "Cyberpunk 2077", genre: "RPG • Bilim Kurgu", year: 2020, color: "from-yellow-900 to-purple-950", symbol: "🌆" },
  { id: 4, name: "The Witcher 3", genre: "RPG • Fantastik", year: 2015, color: "from-red-950 to-stone-800", symbol: "🐺" },
  { id: 5, name: "Hades", genre: "Roguelike • Aksiyon", year: 2020, color: "from-red-900 to-orange-950", symbol: "🔥" },
  { id: 6, name: "God of War Ragnarök", genre: "Aksiyon • Macera", year: 2022, color: "from-blue-950 to-slate-700", symbol: "🪓" },
  { id: 7, name: "Baldur's Gate 3", genre: "RPG • Fantastik", year: 2023, color: "from-purple-950 to-indigo-900", symbol: "🐉" },
  { id: 8, name: "Hollow Knight", genre: "Metroidvania", year: 2017, color: "from-slate-900 to-blue-950", symbol: "🗡️" },
  { id: 9, name: "Valorant", genre: "FPS • Rekabetçi", year: 2020, color: "from-red-950 to-slate-900", symbol: "🎯" },
  { id: 10, name: "Minecraft", genre: "Sandbox • Hayatta Kalma", year: 2011, color: "from-green-950 to-emerald-900", symbol: "⛏️" }
];

const menu = [
  { label: "Keşfet", icon: Compass },
  { label: "Kütüphanem", icon: Library },
  { label: "Günlüğüm", icon: BookOpen },
  { label: "Listelerim", icon: List },
  { label: "Favorilerim", icon: Heart }
];

export default function HomePage() {
  const [active, setActive] = useState("Keşfet");
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState<number[]>([]);
  const [library, setLibrary] = useState<number[]>([]);
  const [selectedGame, setSelectedGame] = useState<number | null>(null);

  const filteredGames = useMemo(() => {
    return games.filter((game) =>
      game.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  const visibleGames = games.filter((game) => {
    if (active === "Favorilerim") return favorites.includes(game.id);
    if (active === "Kütüphanem") return library.includes(game.id);
    return true;
  });

  const currentGame = games.find((game) => game.id === selectedGame);

  function toggleFavorite(id: number) {
    setFavorites((old) =>
      old.includes(id) ? old.filter((item) => item !== id) : [...old, id]
    );
  }

  function addToLibrary(id: number) {
    setLibrary((old) =>
      old.includes(id) ? old : [...old, id]
    );
  }

  return (
    <main className="min-h-screen bg-[#0B101A] text-[#E7EDF7]">
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#0B101A]/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-6 px-6 py-4">
          <button onClick={() => setActive("Keşfet")} className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#315D91]">
              <Gamepad2 size={23} />
            </span>
            <span className="text-2xl font-extrabold tracking-tight">
              Gamer<span className="text-[#6FA5E8]">boxd</span>
            </span>
          </button>

          <div className="hidden w-full max-w-md items-center gap-3 rounded-xl border border-white/10 bg-[#131C2B] px-4 py-3 md:flex">
            <Search size={18} className="text-[#929FB2]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Oyun ara..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-[#929FB2]"
            />
          </div>

          <button
            onClick={() => setActive("Kütüphanem")}
            className="rounded-xl bg-[#315D91] px-4 py-2.5 text-sm font-semibold hover:bg-[#416FA5]"
          >
            Profilim
          </button>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1500px] grid-cols-1 gap-8 px-6 py-8 lg:grid-cols-[230px_1fr]">
        <aside className="space-y-8">
          <div>
            <p className="mb-4 px-3 text-xs font-bold uppercase tracking-[0.2em] text-[#929FB2]">
              Menü
            </p>
            <nav className="space-y-1">
              {menu.map(({ label, icon: Icon }) => (
                <button
                  key={label}
                  onClick={() => setActive(label)}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
                    active === label
                      ? "bg-[#315D91]/25 font-semibold text-[#8BB9F0]"
                      : "text-[#929FB2] hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon size={19} />
                  {label}
                </button>
              ))}
            </nav>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#131C2B] p-5">
            <Gamepad2 size={25} className="mb-3 text-[#6FA5E8]" />
            <h3 className="mb-2 font-bold">Oyun dünyanı oluştur.</h3>
            <p className="text-sm leading-6 text-[#929FB2]">
              Oynadığın oyunları kaydet, değerlendir ve kendi oyun arşivini oluştur.
            </p>
          </div>
        </aside>

        <section className="min-w-0">
          <div className="relative mb-10 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#1D3554] via-[#14243A] to-[#101725] p-8 md:p-12">
            <div className="absolute -right-10 -top-24 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="relative max-w-2xl">
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-blue-300/10 px-3 py-1.5 text-xs font-semibold text-blue-200">
                <Gamepad2 size={14} /> Oyun severlerin buluşma noktası
              </span>
              <h1 className="mb-5 text-4xl font-extrabold leading-tight md:text-6xl">
                Oyunlarını keşfet.
                <br />
                <span className="text-[#75A9E8]">Hikâyeni oluştur.</span>
              </h1>
              <p className="mb-7 max-w-lg leading-7 text-[#B4C1D3]">
                Oynadığın oyunları kaydet, puanla, yorumla ve oyun dünyanı diğer oyuncularla paylaş.
              </p>
              <button
                onClick={() => setActive("Kütüphanem")}
                className="rounded-xl bg-[#315D91] px-6 py-3 font-semibold transition hover:bg-[#416FA5]"
              >
                Kütüphanemi oluştur
              </button>
            </div>
          </div>

          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-[#6FA5E8]">
                GAMERBOXD KOLEKSİYONU
              </p>
              <h2 className="text-2xl font-bold">
                {active === "Favorilerim" ? "Favori oyunlarım" :
                 active === "Kütüphanem" ? "Oyun kütüphanem" :
                 "Keşfedilecek oyunlar"}
              </h2>
            </div>
            <span className="text-sm text-[#929FB2]">
              {visibleGames.length} oyun
            </span>
          </div>

          <div className="mb-6 flex items-center gap-3 rounded-xl border border-white/10 bg-[#131C2B] px-4 py-3 md:hidden">
            <Search size={18} className="text-[#929FB2]" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Oyun ara..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 xl:grid-cols-5">
            {visibleGames.filter((game) =>
              game.name.toLowerCase().includes(search.toLowerCase())
            ).map((game) => (
              <article key={game.id} className="group min-w-0">
                <button
                  onClick={() => setSelectedGame(game.id)}
                  className={`relative flex aspect-[3/4] w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${game.color} p-4 text-center transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-blue-950/40`}
                >
                  <span className="absolute inset-0 bg-black/10 transition group-hover:bg-black/0" />
                  <span className="relative mb-4 text-6xl drop-shadow-lg">{game.symbol}</span>
                  <span className="relative text-lg font-extrabold leading-tight text-white drop-shadow-lg">
                    {game.name}
                  </span>
                  <span className="relative mt-2 text-xs text-white/70">{game.year}</span>
                </button>

                <div className="flex items-center justify-between gap-2 px-1 pt-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold">{game.name}</p>
                    <p className="mt-1 truncate text-xs text-[#929FB2]">{game.genre}</p>
                  </div>
                  <button
                    onClick={() => toggleFavorite(game.id)}
                    aria-label="Favorilere ekle veya çıkar"
                    className="shrink-0 rounded-lg p-2 hover:bg-white/10"
                  >
                    <Heart
                      size={18}
                      className={favorites.includes(game.id) ? "fill-red-500 text-red-500" : "text-[#929FB2]"}
                    />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {visibleGames.filter((game) =>
            game.name.toLowerCase().includes(search.toLowerCase())
          ).length === 0 && (
            <div className="rounded-2xl border border-white/10 bg-[#131C2B] p-10 text-center text-[#929FB2]">
              Burada henüz oyun yok.
            </div>
          )}
        </section>
      </div>

      {currentGame && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4">
          <div className="w-full max-w-lg rounded-3xl border border-white/10 bg-[#131C2B] p-7 shadow-2xl">
            <div className={`mb-6 flex h-44 items-center justify-center rounded-2xl bg-gradient-to-br ${currentGame.color}`}>
              <span className="text-7xl">{currentGame.symbol}</span>
            </div>
            <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#6FA5E8]">
              {currentGame.year} • {currentGame.genre}
            </p>
            <h2 className="mb-6 text-3xl font-extrabold">{currentGame.name}</h2>
            <div className="mb-6 flex items-center gap-2 text-sm text-[#929FB2]">
              <Star size={17} className="text-yellow-400" />
              Kendi puanını ve yorumunu yakında ekleyebileceksin.
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                onClick={() => addToLibrary(currentGame.id)}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#315D91] px-4 py-3 font-semibold hover:bg-[#416FA5]"
              >
                <Plus size={18} />
                {library.includes(currentGame.id) ? "Kütüphanemde" : "Kütüphaneme ekle"}
              </button>
              <button
                onClick={() => toggleFavorite(currentGame.id)}
                className="rounded-xl border border-white/10 px-4 py-3 hover:bg-white/5"
              >
                <Heart className={favorites.includes(currentGame.id) ? "fill-red-500 text-red-500" : ""} />
              </button>
              <button
                onClick={() => setSelectedGame(null)}
                className="rounded-xl border border-white/10 px-4 py-3 text-sm hover:bg-white/5"
              >
                Kapat
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
