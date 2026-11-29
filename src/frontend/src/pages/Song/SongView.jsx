import { Minimize2 } from "lucide-react";
import ZoroWallpaper from "../../assets/gif/zoro-monochrome-one-piece-moewalls-com.mp4";
import ImagemTeste from "../../assets/coverArtists/Doglas & lavinia.png";
import { useContext } from "react";

import { ExpandedContext } from "../../context/ExpandedContext";
import PlaylistRemovingOrAdition from "../../components/buttons/PlaylistRemovingOrAdition";
import { ToastContainer } from "react-toastify/unstyled";

// TODO FAZER FUNÇÃO PARA VERIFICAR O TEMPO EM QUE O MOUSE ESTÁ OCIOSO

const SongView = () => {
  // Context Expanded
  const { setExpanded } = useContext(ExpandedContext);
  const toggleExpandedFalse = () => setExpanded(false);
  const toggleExpandedTrue = () => setExpanded(true);

  return (
    <div
      className="h-full min-h-0 min-w-0 w-full flex flex-col items-center relative p-10"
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

      <div className=" w-full h-[10%] flex justify-between z-10">
        <span className="text-white font-bold">{"NOME MÚSICA"}</span>
        <div className="flex  gap-5">
          <PlaylistRemovingOrAdition size={30} />
          <Minimize2 className="text-zinc-100/40 hover:text-white transition-all cursor-pointer" />
        </div>
      </div>

      <div className="w-full h-[90%] absolute  flex items-center justify-center">
        <div
          // COLOCAR UM ANIMATE PULSE AQUI, CASO A MUSICA ESTEJA PARADA, A ANIMACAO PARA, QUANDO A MUSICA COMECAR A RODAR, A ANIMACAO RODA
          className="h-[90%] w-1/3 bg-cover bg-center rounded-xl shadow-xl/30 hover:scale-105 transition-all duration-500 ease-in-out cursor-pointer"
          style={{ backgroundImage: `url(${ImagemTeste})` }}
        ></div>
      </div>
      <ToastContainer />
    </div>
  );
};

export default SongView;
