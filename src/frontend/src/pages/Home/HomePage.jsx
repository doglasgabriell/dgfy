// metade eu metade IA para adiantar


import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Plus } from "lucide-react";
import {
  fetchItunesSongs,
  searchAlbums,
  searchSongs,
} from "../../services/itunes";
import { usePlayer } from "../../hooks/usePlayer";
import { usePlaylists } from "../../hooks/usePlaylists";
import { formatDuration, formatTotalMinutes } from "../../utils/format";
import {
  albumsFromTracks,
  normalizeItunesAlbum,
  normalizeItunesTrack,
  playlistCover,
  playlistSeconds,
} from "../../utils/media";
import AsideDetailsSong from "../../components/layouts/Asides/AsideDetailsSong";
import StandardAside from "../../components/layouts/Asides/StandardAside";
import RecentsHome from "../../components/layouts/Card/RecentsHome";
import MediaSection from "../../components/layouts/Section/MediaSection";
import MediaCard from "../../components/layouts/Card/MediaCard";
import TrackHeader from "../../components/lists/TrackHeader";
import TrackSongList from "../../components/lists/TrackSongList";
import TrackActions from "../../components/lists/TrackActions";
import ErrorState from "../../components/feedback/ErrorState";
import {
  CardSkeleton,
  RecentSkeleton,
  TrackRowSkeleton,
} from "../../components/skeletons/Skeleton";

const FILTERS = [
  { key: "all", label: "Tudo" },
  { key: "songs", label: "Músicas" },
  { key: "albums", label: "Álbuns" },
  { key: "playlists", label: "Playlists" },
];

const CardGrid = ({ items, loading, emptyMessage, children }) => (
  <div className="flex flex-wrap -ml-3">
    {children}
    {loading &&
      Array.from({ length: 10 }).map((_, i) => <CardSkeleton key={i} />)}
    {!loading && items.length === 0 && !children && (
      <p className="text-white/50 px-3 py-6">{emptyMessage}</p>
    )}
    {!loading &&
      items.map((p) => (
        <MediaCard
          key={p.id}
          image={p.pic_url}
          title={p.name}
          subtitle={p.description}
          onClick={p.onClick}
        />
      ))}
  </div>
);

const HomePage = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const q = (searchParams.get("q") ?? "").trim();

  const { currentTrack, playTrack } = usePlayer();
  const { playlists, createPlaylist } = usePlaylists();

  const [filter, setFilter] = useState("all");
  const [songs, setSongs] = useState([]);
  const [albums, setAlbums] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let cancelled = false;
    const loadData = async () => {
      setLoading(true);
      setError(false);
      try {
        if (q) {
          const [songsRes, albumsRes] = await Promise.all([
            searchSongs(q),
            searchAlbums(q),
          ]);
          if (cancelled) return;
          setSongs(songsRes.map(normalizeItunesTrack));
          setAlbums(albumsRes.map(normalizeItunesAlbum));
        } else {
          const list = (await fetchItunesSongs()).map(normalizeItunesTrack);
          if (cancelled) return;
          setSongs(list);
          setAlbums(albumsFromTracks(list));
        }
      } catch (err) {
        console.error(err);
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    loadData();
    return () => {
      cancelled = true;
    };
  }, [q, reloadKey]);

  const playSong = (s) => playTrack(s, songs);
  const openAlbum = (id) => navigate(`/default/album?id=${id}`);
  const openPlaylist = (id) => navigate(`/default/playlist?id=${id}`);
  const handleCreate = () => openPlaylist(createPlaylist().id);

  const visiblePlaylists = q
    ? playlists.filter((p) => p.title.toLowerCase().includes(q.toLowerCase()))
    : playlists;

  const songItems = songs.map((s) => ({
    id: s.id,
    pic_url: s.cover,
    name: s.title,
    description: `${s.artist} • ${formatDuration(s.duration)}`,
    onClick: () => playSong(s),
  }));

  const albumItems = albums.map((a) => ({
    id: a.id,
    pic_url: a.cover,
    name: a.title,
    description: a.year ? `${a.year} • ${a.artist}` : a.artist,
    onClick: () => openAlbum(a.id),
  }));

  const playlistItems = visiblePlaylists.map((p) => ({
    id: p.id,
    pic_url: playlistCover(p),
    name: p.title,
    description: `${p.tracks.length} músicas • ${formatTotalMinutes(playlistSeconds(p))} min`,
    onClick: () => openPlaylist(p.id),
  }));

  const chip =
    "rounded-full border px-3 py-1.5 cursor-pointer hover:scale-105 transition-all";

  return (
    <div className="relative w-full min-w-0 h-full flex gap-2">
      <StandardAside />
      <div className="h-full min-w-0 px-3 sm:px-5 lg:px-8 py-3 rounded-md flex flex-1 flex-col gap-6 bg-linear-to-b from-zinc-800 to-zinc-950 overflow-y-auto">
        {/* FILTROS */}
        <div className="flex gap-3 w-full items-center flex-wrap">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`${chip} ${
                filter === f.key
                  ? "bg-orange-500 border-orange-500 text-[#fff] font-bold"
                  : "bg-white/10 border-white/10 text-white hover:bg-white/15"
              }`}
            >
              {f.label}
            </button>
          ))}
          {q && (
            <span className="text-white/60 text-sm">
              Resultados para “{q}” ·{" "}
              <button
                type="button"
                onClick={() => navigate("/home/home-page")}
                className="underline cursor-pointer"
              >
                limpar
              </button>
            </span>
          )}
        </div>

        {error && (
          <ErrorState
            message="Não foi possível carregar as músicas 😕"
            onRetry={() => setReloadKey((k) => k + 1)}
          />
        )}

        {/* TUDO */}
        {!error && filter === "all" && (
          <>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3 auto-rows-[56px] sm:auto-rows-[75px]">
              {loading &&
                Array.from({ length: 8 }).map((_, i) => (
                  <RecentSkeleton key={i} />
                ))}
              {!loading &&
                songs
                  .slice(0, 8)
                  .map((s) => (
                    <RecentsHome
                      key={s.id}
                      image={s.cover}
                      title={s.title}
                      description={s.artist}
                      onClick={() => playSong(s)}
                    />
                  ))}
            </div>

            <div className="flex flex-col max-w-full gap-10">
              <MediaSection
                title={q ? "Músicas" : "Músicas em alta"}
                items={songItems}
                loading={loading}
                emptyMessage="Nenhuma música encontrada."
                onShowMore={() => setFilter("songs")}
              />
              <MediaSection
                title="Álbuns"
                items={albumItems}
                loading={loading}
                emptyMessage="Nenhum álbum encontrado."
                onShowMore={() => setFilter("albums")}
              />
              <MediaSection
                title="Suas playlists"
                items={playlistItems}
                emptyMessage={
                  q
                    ? "Nenhuma playlist com esse nome."
                    : "Você ainda não tem playlists. Clique no + da biblioteca."
                }
                onShowMore={() => setFilter("playlists")}
              />
            </div>
          </>
        )}

        {/* MÚSICAS */}
        {!error && filter === "songs" && (
          <div className="flex flex-col">
            <TrackHeader thirdLabel="Álbum" />
            <div className="mt-3">
              {loading &&
                Array.from({ length: 10 }).map((_, i) => (
                  <TrackRowSkeleton key={i} />
                ))}
              {!loading && songs.length === 0 && (
                <p className="py-10 text-center text-white/60">
                  Nenhuma música encontrada.
                </p>
              )}
              {!loading &&
                songs.map((s, index) => (
                  <TrackSongList
                    key={s.id}
                    id={index + 1}
                    image={s.cover}
                    name={s.title}
                    description={s.artist}
                    dateAdded={s.album}
                    minutes={formatDuration(s.duration)}
                    explicit={s.explicit}
                    active={currentTrack?.id === s.id}
                    onClick={() => playSong(s)}
                    actions={<TrackActions track={s} />}
                  />
                ))}
            </div>
          </div>
        )}

        {/* ÁLBUNS */}
        {!error && filter === "albums" && (
          <CardGrid
            items={albumItems}
            loading={loading}
            emptyMessage="Nenhum álbum encontrado."
          />
        )}

        {/* PLAYLISTS*/}
        {filter === "playlists" && (
          <CardGrid
            items={playlistItems}
            loading={false}
            emptyMessage="Nenhuma playlist."
          >
            <button
              type="button"
              onClick={handleCreate}
              className="w-40 m-3 aspect-square rounded-md border-2 border-dashed border-white/20 text-white/60 hover:text-orange-500 hover:border-orange-500 flex flex-col items-center justify-center gap-2 cursor-pointer transition"
            >
              <Plus size={36} />
              <span className="font-bold">Nova playlist</span>
            </button>
          </CardGrid>
        )}
      </div>

      <AsideDetailsSong />
    </div>
  );
};

export default HomePage;
