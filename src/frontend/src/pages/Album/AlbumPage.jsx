import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { FaPause, FaPlay } from "react-icons/fa";
import { ListPlus } from "lucide-react";
import { toast } from "react-toastify";
import Shuffle from "../../components/buttons/Shuffle";
import TrackHeader from "../../components/lists/TrackHeader";
import TrackSongList from "../../components/lists/TrackSongList";
import TrackActions from "../../components/lists/TrackActions";
import ErrorState from "../../components/feedback/ErrorState";
import { usePlayer } from "../../hooks/usePlayer";
import { usePlaylists } from "../../hooks/usePlaylists";
import { fetchAlbum } from "../../services/itunes";
import { formatDuration, formatTotalMinutes } from "../../utils/format";
import { normalizeItunesAlbum, normalizeItunesTrack, firstTrack, onImgError } from "../../utils/media";
import { CollectionHeaderSkeleton, ControlsSkeleton, TrackRowSkeleton } from "../../components/skeletons/Skeleton";

const AlbumPage = () => {

  const [searchParams] = useSearchParams();
  const id = searchParams.get("id");
  const navigate = useNavigate();

  const { currentTrack, playTrack, isPlaying, togglePlay, playlistSource, shuffle, toggleShuffle } = usePlayer();
  const { createPlaylist } = usePlaylists();

  const [album, setAlbum] = useState(null);
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    if (!id) return;
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      setError(false);
      try {
        const data = await fetchAlbum(id);
        if (cancelled) return;
        if (!data.album) throw new Error("Álbum não encontrado");
        setAlbum(normalizeItunesAlbum(data.album));
        setTracks(data.songs.map(normalizeItunesTrack));
      } catch (err) {
        console.error(err);
        if (!cancelled) setError(true);
      } finally {
        if (!cancelled) setLoading(false);
      }
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [id, reloadKey]);

  const source = album ? { id: album.id, title: album.title, type: "album" } : null;
  const isThisAlbum = playlistSource?.type === "album" && String(playlistSource.id) === String(album?.id);
  const totalSeconds = tracks.reduce((sum, t) => sum + t.duration, 0);

  const handlePlay = () => {
    if (!tracks.length) return;
    if (isThisAlbum) return togglePlay();
    playTrack(firstTrack(tracks, shuffle), tracks, source);
  };

  const saveAsPlaylist = () => {
    const p = createPlaylist(album.title, tracks);
    toast.success(`Playlist "${p.title}" criada`);
    navigate(`/default/playlist?id=${p.id}`);
  };

  if (!id) {
    return <p className="p-10 text-center text-white/60">Nenhum álbum selecionado.</p>;
  }

  return (
    <div className="w-full min-h-full bg-linear-to-b from-zinc-800 to-zinc-950 rounded-xl flex flex-col @container">
      <div className="w-full bg-zinc-800 flex flex-col sm:flex-row items-center sm:items-stretch gap-4 sm:gap-0 py-6 px-4 sm:px-5 rounded-t-xl">
        {loading ? (
          <CollectionHeaderSkeleton />
        ) : (
          <img
            className="h-40 sm:h-32 md:h-38 lg:h-44 aspect-square object-cover shrink-0 rounded-lg shadow-xl/30"
            src={album?.cover}
            alt={album?.title}
            onError={onImgError}
          />
        )}
        <div className="w-full sm:w-auto min-w-0 flex flex-col justify-center items-center sm:items-start text-center sm:text-left sm:px-5">
          {!loading && (
            album && (
              <>
                <span className="text-sm font-medium text-white">Álbum</span>
                <h1 className="text-white text-[clamp(1.5rem,7cqw,3.5rem)] font-extrabold tracking-tight leading-none my-2 line-clamp-2">
                  {album.title}
                </h1>
                <div className="flex flex-wrap justify-center sm:justify-start gap-x-2 text-sm">
                  <span className="text-white font-bold">{album.artist}</span>
                  <span className="text-neutral-400">
                    {`• ${album.year} • ${tracks.length} músicas, ${formatTotalMinutes(totalSeconds)} min`}
                  </span>
                </div>
              </>
            )
          )}
        </div>
      </div>

      {error ? (
        <ErrorState message="Não foi possível carregar o álbum 😕" onRetry={() => setReloadKey((k) => k + 1)} />
      ) : (
        <>
          <div className="w-full p-4 sm:p-5 flex flex-wrap gap-4 sm:gap-5 items-center">
            {loading ? <ControlsSkeleton /> : <>
            <button
              type="button"
              onClick={handlePlay}
              disabled={loading || !tracks.length}
              aria-label={isThisAlbum && isPlaying ? "Pausar" : "Tocar"}
              className="h-14 w-14 flex items-center justify-center bg-[#964F4C] text-[#fff] rounded-full hover:scale-105 hover:brightness-110 transition duration-200 cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
            >
              {isThisAlbum && isPlaying ? <FaPause size={20} /> : <FaPlay size={20} />}
            </button>
            <Shuffle size={32} active={shuffle} onClick={toggleShuffle} />
            <button
              type="button"
              onClick={saveAsPlaylist}
              disabled={loading || !tracks.length}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-white/30 text-sm sm:text-base text-white font-bold hover:border-white hover:scale-105 transition cursor-pointer disabled:opacity-40"
            >
              <ListPlus size={20} /> Salvar como playlist
            </button>
            </>}
          </div>

          <div className="flex flex-col w-full px-2 sm:px-5 lg:px-8 pb-10">
            <TrackHeader thirdLabel="Artista" />
            <div className="w-full mt-3">
              {loading &&
                Array.from({ length: 8 }).map((_, i) => <TrackRowSkeleton key={i} />)}
              {!loading && tracks.length === 0 && (
                <p className="py-10 text-center text-white/60">Este álbum não tem prévias disponíveis.</p>
              )}
              {!loading &&
                tracks.map((m, index) => (
                  <TrackSongList
                    key={m.id}
                    id={index + 1}
                    image={m.cover}
                    name={m.title}
                    description={m.artist}
                    dateAdded={m.artist}
                    minutes={formatDuration(m.duration)}
                    explicit={m.explicit}
                    active={currentTrack?.id === m.id}
                    onClick={() => playTrack(m, tracks, source)}
                    actions={<TrackActions track={m} />}
                  />
                ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default AlbumPage;
