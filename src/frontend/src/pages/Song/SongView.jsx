import { Minimize2 } from "lucide-react";
import ZoroWallpaper from "../../assets/gif/zoro-monochrome-one-piece-moewalls-com.mp4";
import { useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { usePlayer } from "../../hooks/usePlayer";

import { ExpandedContext } from "../../context/ExpandedContext";
import AddToPlaylistMenu from "../../components/buttons/AddToPlaylistMenu";
import { FALLBACK_COVER } from "../../utils/media";

// TODO FAZER FUNÇÃO PARA VERIFICAR O TEMPO EM QUE O MOUSE ESTÁ OCIOSO

const SongView = () => {
  const { setExpanded } = useContext(ExpandedContext);
  const toggleExpandedFalse = () => setExpanded(false);
  const toggleExpandedTrue = () => setExpanded(true);
  const { currentTrack } = usePlayer();
  const navigate = useNavigate();
  const handleMinimize = () =>
    window.history.state?.idx > 0 ? navigate(-1) : navigate("/home/home-page");
  useEffect(() => () => setExpanded(false), [setExpanded]);

  return (
    <div
      className="h-full min-h-0 min-w-0 w-full flex flex-col items-center relative p-4 sm:p-6 lg:p-10"
      onMouseOver={toggleExpandedFalse}
      onMouseOut={toggleExpandedTrue}
    >
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover rounded-xl"
      >
        <source src={ZoroWallpaper} className="rounded-xl" type="video/mp4" />
      </video>

      <div className="absolute inset-0 w-full h-full bg-black/50 backdrop-blur-lg rounded-xl"></div>

      <div className=" w-full h-[10%] flex justify-between gap-3 z-10">
        <span className="text-[#fff] font-bold text-sm sm:text-base min-w-0 truncate">{currentTrack ? `${currentTrack.title} • ${currentTrack.artist}` : "Nada tocando"}</span>
        <div className="flex shrink-0 gap-5">
          <AddToPlaylistMenu track={currentTrack} size={30} />
          <Minimize2 onClick={handleMinimize} className="text-zinc-100/40 hover:text-white transition-all cursor-pointer" />
        </div>
      </div>

      <div className="w-full h-[90%] absolute  flex items-center justify-center">
        <div
          // COLOCAR UM ANIMATE PULSE AQUI, CASO A MUSICA ESTEJA PARADA, A ANIMACAO PARA, QUANDO A MUSICA COMECAR A RODAR, A ANIMACAO RODA
          className="w-[80%] sm:w-2/3 md:w-1/2 aspect-square max-h-[80%] lg:aspect-auto lg:max-h-none lg:h-[90%] lg:w-1/3 bg-cover bg-center rounded-xl shadow-xl/30 hover:scale-105 transition-all duration-500 ease-in-out cursor-pointer"
          style={{ backgroundImage: `url(${currentTrack?.cover ?? FALLBACK_COVER})` }}
        ></div>
      </div>
    </div>
  );
};

export default SongView;
