import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaPause, FaPlay } from "react-icons/fa";
import { Pencil, Search, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import Shuffle from "../../components/buttons/Shuffle";
import TrackHeader from "../../components/lists/TrackHeader";
import TrackSongList from "../../components/lists/TrackSongList";
import TrackActions from "../../components/lists/TrackActions";
import { usePlayer } from "../../hooks/usePlayer";
import { usePlaylists } from "../../hooks/usePlaylists";
import { searchSongs } from "../../services/itunes";
import { getUser } from "../../utils/auth";
import { formatDate, formatDuration, formatTotalMinutes } from "../../utils/format";
import { normalizeItunesTrack, firstTrack, onImgError, playlistCover, playlistSeconds } from "../../utils/media";
import { SearchRowSkeleton } from "./../../components/skeletons/Skeleton";

const PlaylistPage = () => {
  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const navigate = useNavigate();

  const { getPlaylist, renamePlaylist, deletePlaylist, addTrack, removeTrack } = usePlaylists();
  const { currentTrack, playTrack, isPlaying, togglePlay, playlistSource, shuffle, toggleShuffle } = usePlayer();

  const playlist = id ? getPlaylist(id) : null;
  const tracks = playlist?.tracks ?? [];
  const source = playlist ? { id: playlist.id, title: playlist.title, type: "playlist" } : null;
  const isThisPlaying = playlistSource?.id === playlist?.id && isPlaying;

  // RENOMEAR
  const [editing, setEditing] = useState(false);
  const [titleDraft, setTitleDraft] = useState("");
  const startEditing = () => {
    setTitleDraft(playlist.title);
    setEditing(true);
  };
  const saveTitle = () => {
    renamePlaylist(playlist.id, titleDraft);
    setEditing(false);
  };

  const [term, setTerm] = useState("");
  const [results, setResults] = useState([]);
  const [searching, setSearching] = useState(false);

  useEffect(() => {
    const value = term.trim();
    if (!value) return;
    let cancelled = false;
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const list = await searchSongs(value, 10);
        if (!cancelled) setResults(list.map(normalizeItunesTrack));
      } catch (err) {
        console.error(err);
        if (!cancelled) toast.error("Erro ao buscar músicas");
      } finally {
        if (!cancelled) setSearching(false);
      }
    }, 400);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [term]);

  const visibleResults = term.trim() ? results : [];

  const handlePlay = () => {
    if (!tracks.length) return;
    if (playlistSource?.id === playlist.id) return togglePlay();
    playTrack(firstTrack(tracks, shuffle), tracks, source);
  };

  const handleDelete = () => {
    if (!window.confirm(`Excluir a playlist "${playlist.title}"?`)) return;
    deletePlaylist(playlist.id);
    toast.warn("Playlist excluída");
    navigate("/home/home-page");
  };

  if (!playlist) {
    return (
      <div className="w-full h-full flex flex-col items-center justify-center gap-3 text-white/70 bg-linear-to-b from-zinc-800 to-zinc-950 rounded-xl">
        <p className="text-lg font-bold">{id ? "Playlist não encontrada" : "Nenhuma playlist selecionada"}</p>
        <p className="text-sm">Escolha ou crie uma playlist na sua biblioteca.</p>
      </div>
    );
  }

  return (
    <div className="w-full min-h-full bg-linear-to-b from-zinc-800 to-zinc-950 rounded-xl flex flex-col @container">
      <div className="w-full bg-zinc-800 flex flex-col sm:flex-row items-center sm:items-stretch gap-4 sm:gap-0 py-6 px-4 sm:px-5 rounded-t-xl">
        <img
          className="h-40 sm:h-32 md:h-38 lg:h-44 aspect-square object-cover shrink-0 rounded-lg shadow-xl/30"
          src={playlistCover(playlist)}
          alt={playlist.title}
          onError={onImgError}
        />
        <div className="w-full sm:w-auto min-w-0 flex flex-col justify-center items-center sm:items-start text-center sm:text-left sm:px-5">
          <span className="text-sm font-medium text-white">Playlist</span>

          {editing ? (
            <input
              autoFocus
              value={titleDraft}
              onChange={(e) => setTitleDraft(e.target.value)}
              onBlur={saveTitle}
              onKeyDown={(e) => {
                if (e.key === "Enter") saveTitle();
                if (e.key === "Escape") setEditing(false);
              }}
              maxLength={60}
              className="w-full my-2 bg-white/10 text-white text-[clamp(1.5rem,6cqw,3rem)] font-extrabold rounded-md px-2 outline-none focus:outline-2 focus:outline-orange-500"
            />
          ) : (
            <h1
              onClick={startEditing}
              title="Clique para renomear"
              className="group/title max-w-full flex items-center gap-3 text-white text-[clamp(1.5rem,8cqw,4rem)] font-extrabold tracking-tight leading-none my-2 cursor-pointer"
            >
              <span className="truncate">{playlist.title}</span>
              <Pencil className="block lg:hidden lg:group-hover/title:block text-white/50 shrink-0" size={24} />
            </h1>
          )}

          <div className="flex flex-wrap justify-center sm:justify-start gap-x-2 text-sm">
            <span className="text-white font-bold">{getUser()?.name ?? "Você"}</span>
            <span className="text-neutral-400">
              {`• criada em ${formatDate(playlist.createdAt)} • ${tracks.length} músicas, ${formatTotalMinutes(playlistSeconds(playlist))} min`}
            </span>
          </div>
        </div>
      </div>
      <div className="w-full p-4 sm:p-5 flex flex-wrap gap-4 sm:gap-5 items-center">
        <button
          type="button"
          onClick={handlePlay}
          disabled={!tracks.length}
          aria-label={isThisPlaying ? "Pausar" : "Tocar"}
          className="h-14 w-14 flex items-center justify-center bg-[#964F4C] text-[#fff] rounded-full hover:scale-105 hover:brightness-110 transition duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
        >
          {isThisPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
        </button>
        <Shuffle size={32} active={shuffle} onClick={toggleShuffle} />
        <button type="button" onClick={handleDelete} title="Excluir playlist" aria-label="Excluir playlist" className="cursor-pointer">
          <Trash2 size={28} className="text-neutral-500 hover:text-red-500 transition" />
        </button>
      </div>

      {/* MÚSICAS */}
      <div className="flex flex-col w-full px-2 sm:px-5 lg:px-8">
        <TrackHeader />
        <div className="w-full mt-3">
          {tracks.length === 0 && (
            <p className="py-8 text-center text-white/60">Esta playlist ainda não tem músicas. Busque abaixo para adicionar.</p>
          )}
          {tracks.map((m, index) => (
            <TrackSongList
              key={m.id}
              id={index + 1}
              image={m.cover}
              name={m.title}
              description={m.artist}
              dateAdded={formatDate(m.addedAt)}
              minutes={formatDuration(m.duration)}
              explicit={m.explicit}
              active={currentTrack?.id === m.id}
              onClick={() => playTrack(m, tracks, source)}
              actions={<TrackActions track={m} onRemove={() => removeTrack(playlist.id, m.id)} />}
            />
          ))}
        </div>
      </div>

      {/* ADICIONAR MÚSICAS */}
      <div className="flex flex-col gap-4 w-full px-4 sm:px-5 lg:px-8 py-8 lg:py-10 mt-6 border-t border-white/10">
        <h2 className="text-white text-lg sm:text-xl font-bold">Vamos encontrar algo para sua playlist</h2>
        <div className="relative max-w-md">
          <Search className="absolute left-3 top-3 text-zinc-400" size={20} />
          <input
            type="search"
            value={term}
            onChange={(e) => setTerm(e.target.value)}
            placeholder="Buscar músicas ou artistas"
            className="w-full bg-white/10 text-white rounded-md py-2.5 pl-10 pr-3 outline-none focus:outline-2 focus:outline-orange-500"
          />
        </div>

        {searching && (
          <div className="flex flex-col gap-2">
            {Array.from({ length: 5 }).map((_, i) => (
              <SearchRowSkeleton key={i} />
            ))}
          </div>
        )}

        {!searching && term.trim() && visibleResults.length === 0 && (
          <p className="text-white/60">Nada encontrado para “{term.trim()}”.</p>
        )}

        {!searching &&
          visibleResults.map((r) => {
            const added = tracks.some((t) => t.id === r.id);
            return (
              <div key={r.id} className="flex items-center gap-3 p-2 rounded-md hover:bg-white/10">
                <img src={r.cover} alt={r.title} onError={onImgError} className="w-12 h-12 rounded-md object-cover shrink-0" />
                <div className="flex flex-col min-w-0 flex-1">
                  <span className="text-white font-bold truncate">{r.title}</span>
                  <span className="text-white/50 text-sm truncate">{r.artist} • {r.album}</span>
                </div>
                <button
                  type="button"
                  disabled={added}
                  onClick={() => {
                    addTrack(playlist.id, r);
                    toast.success(`${r.title} adicionada`);
                  }}
                  className="shrink-0 px-3 sm:px-4 py-1.5 text-sm sm:text-base rounded-full border border-white/40 text-white font-bold hover:scale-105 hover:border-white transition cursor-pointer disabled:opacity-40 disabled:cursor-default disabled:hover:scale-100"
                >
                  {added ? "Adicionada" : "Adicionar"}
                </button>
              </div>
            );
          })}
      </div>
    </div>
  );
};

export default PlaylistPage;
