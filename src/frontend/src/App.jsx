import { useEffect, useState } from "react";
import FooterSignup from "./components/layouts/Footers/FooterSignup";
import SignUpHeader from "./components/layouts/Headers/SignUpHeader";
import SingUpAside from "./components/layouts/Asides/SingUpAside";
import Cardsignup from "./components/layouts/Card/Cardsignup";
import Artists from "./components/Artists";
import Songs from "./components/Songs";
import { fetchItunesSongs, searchSongs } from "./services/itunes";
import { normalizeItunesTrack } from "./utils/media";
import { ArtistSkeleton, CardSkeleton } from "./components/skeletons/Skeleton";

// Artistas montados a partir das músicas (1 por nome, com a capa da primeira música)
const artistsFromTracks = (tracks) => {
  const seen = new Set();
  return tracks
    .filter((t) => !seen.has(t.artist) && seen.add(t.artist))
    .map((t) => ({ id: t.artist, name: t.artist, cover: t.cover, type: "Artista" }));
};

function App() {
  // Use state + funcao para setar o card de se inscrever
  const [cardsign, setCardsign] = useState(false);
  function showCardSign() {
    setCardsign(!cardsign);
  }

  // MÚSICAS EM ALTA (iTunes) + PESQUISA
  const [search, setSearch] = useState("");
  const [trending, setTrending] = useState([]);
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchItunesSongs()
      .then((list) => setTrending(list.map(normalizeItunesTrack)))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const term = search.trim();
    if (!term) return;
    let cancelled = false;
    const timer = setTimeout(() => {
      searchSongs(term, 10)
        .then((list) => !cancelled && setResults(list.map(normalizeItunesTrack)))
        .catch(console.error);
    }, 400);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [search]);

  const songs = search.trim() ? results : trending;
  const artists = artistsFromTracks(trending);

  return (
    <div className="relative">
      {/* Adicioa o card na tela se o user clicar em um botão antes de se fzr o "login" */}
      {cardsign && <Cardsignup hiddenCard={showCardSign} />}
      <div className="h-dvh flex flex-col bg-zinc-950">
        <SignUpHeader search={search} setSearch={setSearch} />
        <div className="flex flex-1 gap-2 p-2 overflow-hidden">
          <SingUpAside cardBtn={showCardSign} />
          <main className="flex flex-1 flex-col min-w-0 p-4 sm:p-6 lg:p-10  overflow-y-auto bg-linear-to-b from-zinc-800 to-zinc-950 rounded-lg relative">
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-white items-center mb-5">
                <h2 className="text-xl sm:text-2xl font-bold cursor-pointer hover:underline transition-all">
                  Músicas em alta
                </h2>
                <span
                  onClick={showCardSign}
                  className="shrink-0 text-sm sm:text-base font-bold opacity-50 cursor-pointer hover:underline transition-all"
                >
                  Mostrar tudo
                </span>
              </div>
              <div className="flex gap-3 sm:gap-5 overflow-x-auto lg:overflow-hidden mb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {loading &&
                  Array.from({ length: 7 }).map((_, i) => <CardSkeleton key={i} width="w-32 sm:w-36 lg:w-42" />)}
                {songs.map((song) => (
                  <Songs
                    cardSign={showCardSign}
                    key={song.id}
                    title={song.title}
                    cover={song.cover}
                    description={song.artist}
                  />
                ))}
              </div>
            </div>
            <div className="flex flex-col gap-1">
              <div className="flex justify-between text-white items-center mb-5">
                <h2 className="text-xl sm:text-2xl font-bold cursor-pointer hover:underline transition-all">
                  Artistas Populares
                </h2>
                <span
                  onClick={showCardSign}
                  className="shrink-0 text-sm sm:text-base font-bold opacity-50 cursor-pointer hover:underline transition-all"
                >
                  Mostrar tudo
                </span>
              </div>
              <div className="flex gap-3 sm:gap-5 h-auto overflow-x-auto lg:overflow-hidden [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                {loading && Array.from({ length: 7 }).map((_, i) => <ArtistSkeleton key={i} />)}
                {artists.map((artist) => (
                  <Artists cardSign={showCardSign}
                    key={artist.id}
                    cover={artist.cover}
                    name={artist.name}
                    type={artist.type}
                  />
                ))}
              </div>
            </div>
          </main>
        </div>
        <FooterSignup />
      </div>
    </div>
  );
}

export default App;
