import { ChevronLeft, Maximize2, PanelLeftOpen } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import NexCard from "../Card/NexCard";
import AddToPlaylistMenu from "../../buttons/AddToPlaylistMenu";
import { usePlayer } from "../../../hooks/usePlayer";
import { FALLBACK_COVER } from "../../../utils/media";

// Painel da direita: música atual + "Next in queue" vindo da fila real do player
const AsideDetailsSong = () => {
  const navigate = useNavigate();
  const { currentTrack, playlistSource, upNext, playFromQueue, shuffle } = usePlayer();

  const [openAside, setOpenAside] = useState(false);
  const toggle = () => setOpenAside(!openAside);

  const openSongView = () => currentTrack && navigate("/home/song-view");

  // título do topo leva para a playlist/álbum de onde a música veio
  const openSource = () => {
    if (playlistSource?.type === "album") return navigate(`/default/album?id=${playlistSource.id}`);
    if (playlistSource) return navigate(`/default/playlist?id=${playlistSource.id}`);
    if (currentTrack?.albumId) navigate(`/default/album?id=${currentTrack.albumId}`);
  };
  const heading = playlistSource?.title ?? currentTrack?.album ?? "Tocando agora";

  if (!openAside) {
    return (
      <div
        onClick={toggle}
        className="min-w-0 w-[3%] rounded-md group/arrowActive cursor-pointer bg-linear-to-b from-zinc-900 to-zinc-950 hidden lg:flex justify-center items-center p-2 transition-all duration-200"
      >
        <ChevronLeft className="text-white/40 group-hover/arrowActive:text-white transition duration-200" />
      </div>
    );
  }

  return (
    <div className="min-w-0 w-[20%] h-full group/textclip rounded-md bg-linear-to-b from-zinc-900 to-zinc-950 p-4 hidden lg:flex flex-col overflow-y-auto transition-all duration-300">
      <div className="flex gap-3 w-full items-center justify-around mb-4">
        <PanelLeftOpen
          onClick={toggle}
          className="w-0 shrink-0 text-white/60 group-hover/textclip:w-[10%] transition-all duration-200 hover:text-white cursor-pointer"
        />
        <span
          onClick={openSource}
          className="w-full min-w-0 cursor-pointer font-bold truncate text-white hover:underline decoration-2 underline-offset-2"
        >
          {heading}
        </span>
        <Maximize2
          onClick={openSongView}
          className="w-0 shrink-0 cursor-pointer group-hover/textclip:w-[10%] text-white/60 transition-all duration-200 hover:text-white hover:scale-105"
        />
      </div>

      {!currentTrack ? (
        <div className="flex flex-1 flex-col items-center justify-center text-center gap-2 text-white/60">
          <p className="font-bold text-white">Nada tocando agora</p>
          <p className="text-sm">Escolha uma música para ver os detalhes e a fila.</p>
        </div>
      ) : (
        <>
          <img
            onClick={openSongView}
            src={currentTrack.cover ?? FALLBACK_COVER}
            alt={currentTrack.title}
            className="w-full aspect-square object-cover cursor-pointer rounded-lg mb-3 shadow-xl/30"
          />

          <div className="flex justify-between gap-2 items-center mb-4">
            <div className="flex flex-col min-w-0">
              <span onClick={openSongView} className="text-white cursor-pointer font-bold text-2xl truncate hover:underline">
                {currentTrack.title}
              </span>
              <span className="text-white/60 truncate">{currentTrack.artist}</span>
            </div>
            <AddToPlaylistMenu track={currentTrack} size={24} />
          </div>

          <div className="flex flex-col p-4 gap-2 bg-white/10 w-full min-w-0 rounded-xl">
            <div className="flex justify-between items-center">
              <span className="text-white font-bold">Next in queue</span>
              {shuffle && <span className="text-xs text-orange-500 font-bold">Aleatório</span>}
            </div>

            {upNext.length === 0 ? (
              <p className="text-sm text-white/50">A fila acabou. Use o ícone de fila nas músicas para adicionar mais.</p>
            ) : (
              upNext.slice(0, 6).map((t) => (
                <NexCard
                  key={t.id}
                  cover={t.cover}
                  name={t.title}
                  description={t.artist}
                  onClick={() => playFromQueue(t)}
                />
              ))
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default AsideDetailsSong;
