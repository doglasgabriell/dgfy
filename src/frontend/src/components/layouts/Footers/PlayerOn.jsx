// Player de verdade: <audio> controlado por useRef + estado global (PlayerContext)
import {
  Pause,
  Play,
  StepBack,
  StepForward,
  VolumeX,
  Volume,
  Volume1,
  Volume2,
  Shuffle,
} from "lucide-react";

import { useContext, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ExpandedContext } from "../../../context/ExpandedContext";
import { usePlayer } from "../../../hooks/usePlayer";
import { formatDuration } from "../../../utils/format";
import { onImgError } from "../../../utils/media";
import { Skeleton } from "../../skeletons/Skeleton";

const volumeIcon = (volume) => {
  if (volume <= 0) return <VolumeX color="#ff8000" />;
  if (volume < 2) return <Volume color="#ff8000" />;
  if (volume < 5) return <Volume1 color="#ff8000" />;
  return <Volume2 color="#ff8000" />;
};

// play() devolve uma Promise; AbortError acontece ao trocar de música rápido e não é erro real
const safePlay = (audio, onFail) => {
  audio.play().catch((err) => {
    if (err.name !== "AbortError") onFail();
  });
};

const PlayerOn = () => {
  const { expanded } = useContext(ExpandedContext);
  const {
    currentTrack,
    isPlaying,
    setIsPlaying,
    togglePlay,
    playNext,
    playPrevious,
    shuffle,
    toggleShuffle,
    saveResume,
    takeResume,
  } = usePlayer();
  const navigate = useNavigate();

  const audioRef = useRef(null);
  const [currentTime, setCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);
  const [volume, setVolume] = useState(5); // 0 a 10, igual ao PlayerOff
  const [audioError, setAudioError] = useState(false);
  const [buffering, setBuffering] = useState(false); // áudio ainda carregando

  const noAudio = !currentTrack?.audioUrl;
  const playing = isPlaying && !noAudio && !audioError;
  const total = audioDuration || currentTrack?.duration || 0;

  // Trocou a música => carrega o novo arquivo e toca
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!currentTrack?.audioUrl) {
      audio.pause();
      audio.removeAttribute("src");
      audio.load();
      return;
    }

    audio.src = currentTrack.audioUrl;
    safePlay(audio, () => setIsPlaying(false));
  }, [currentTrack, setIsPlaying]);

  // Troca de página remonta o player: devolve a música ao ponto onde estava
  // (declarado depois do efeito acima de propósito; roda só ao montar/desmontar)
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const resumeAt = takeResume(currentTrack?.audioUrl);
    if (resumeAt > 0) audio.currentTime = resumeAt;
    return () => saveResume(audio.getAttribute("src"), audio.currentTime);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Play / Pause
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio || !audio.getAttribute("src")) return;

    if (isPlaying) safePlay(audio, () => setIsPlaying(false));
    else audio.pause();
  }, [isPlaying, setIsPlaying]);

  // Volume
  useEffect(() => {
    if (audioRef.current) audioRef.current.volume = volume / 10;
  }, [volume]);

  const handleSeek = (e) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Number(e.target.value);
    setCurrentTime(audio.currentTime);
  };

  return (
    <div
      className={`flex bg-zinc-950 w-full justify-center items-center ${expanded ? "max-h-0 opacity-0 overflow-hidden p-0" : "max-h-24 opacity-100 p-2 "} transition-[height_opacity] duration-1000`}
    >
      <audio
        ref={audioRef}
        onLoadStart={() => {
          setAudioError(false);
          setCurrentTime(0);
          setBuffering(true);
        }}
        onWaiting={() => setBuffering(true)}
        onCanPlay={() => setBuffering(false)}
        onPlaying={() => setBuffering(false)}
        onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration)}
        onTimeUpdate={(e) => setCurrentTime(e.currentTarget.currentTime)}
        onEnded={playNext}
        onError={() => {
          if (audioRef.current?.getAttribute("src")) {
            setAudioError(true);
            setBuffering(false);
            setIsPlaying(false);
          }
        }}
      />

      {/* música atual (some em telas pequenas) */}
      <div
        onClick={() => navigate("/home/song-view")}
        className="hidden md:flex w-1/3 items-center gap-3 min-w-0 px-3 cursor-pointer"
      >
        <img
          className="w-12 h-12 rounded-md object-cover shrink-0"
          src={currentTrack?.cover}
          alt={currentTrack?.title}
          onError={onImgError}
        />
        <div className="flex flex-col min-w-0">
          <span className="text-white font-bold truncate">{currentTrack?.title}</span>
          <span className="text-white/60 text-sm truncate">{currentTrack?.artist}</span>
        </div>
      </div>

      {/* capa pequena (só em telas pequenas) para abrir a tela da música */}
      <img
        onClick={() => navigate("/home/song-view")}
        className="md:hidden w-11 h-11 mr-2 rounded-md object-cover shrink-0 cursor-pointer"
        src={currentTrack?.cover}
        alt={currentTrack?.title}
        onError={onImgError}
      />

      {/* main player */}
      <div className="w-full min-w-0 md:w-1/3 flex flex-col">
        <div className="flex gap-5 items-center justify-center">
          <button type="button" onClick={playPrevious} aria-label="Anterior">
            <StepBack className="cursor-pointer hover:scale-110 transition-all" color="#ff8000" />
          </button>
          <button
            type="button"
            onClick={togglePlay}
            disabled={noAudio}
            aria-label={playing ? "Pausar" : "Tocar"}
            className="bg-zinc-700 rounded-full p-2 cursor-pointer hover:scale-110 transition-all disabled:cursor-not-allowed disabled:opacity-50"
          >
            {playing ? <Pause color="#ff8000" /> : <Play color="#ff8000" />}
          </button>
          <button type="button" onClick={playNext} aria-label="Próxima">
            <StepForward className="cursor-pointer hover:scale-110 transition-all" color="#ff8000" />
          </button>
        </div>

        {/* minutes song */}
        <div className="flex items-center justify-center gap-2 text-xs sm:text-base text-white opacity-70">
          {buffering && !noAudio && !audioError ? (
            <>
              <Skeleton className="h-4 w-10" />
              <Skeleton className="h-1.5 w-3/4 rounded-full!" />
              <Skeleton className="h-4 w-10" />
            </>
          ) : (
          <>
          <span>{formatDuration(currentTime)}</span>
          <input
            className="w-3/4 cursor-pointer accent-orange-500"
            type="range"
            min={0}
            max={total}
            step={1}
            value={Math.min(currentTime, total)}
            onChange={handleSeek}
            disabled={noAudio}
            aria-label="Progresso da música"
          />
          <span>{formatDuration(total)}</span>
          </>
          )}
        </div>

        {(noAudio || audioError) && (
          <p className="text-center text-xs text-red-400">
            {noAudio ? "Esta música ainda não tem áudio" : "Não foi possível carregar o áudio"}
          </p>
        )}
      </div>

      {/* volume */}
      <div className="hidden md:flex w-1/3 items-center justify-end gap-3 px-5">
        <button type="button" className="cursor-pointer" onClick={toggleShuffle} aria-label="Aleatório">
          <Shuffle
            className="hover:scale-110 transition-all"
            color={shuffle ? "#ff8000" : "white"}
            size={20}
          />
        </button>
        {volumeIcon(volume)}
        <input
          className="cursor-pointer range accent-orange-500"
          onChange={(e) => setVolume(Number(e.target.value))}
          value={volume}
          id="volume"
          type="range"
          min={0}
          max={10}
        />
      </div>
    </div>
  );
};

export default PlayerOn;
