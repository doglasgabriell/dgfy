import { Library, PanelLeftClose, PanelLeftOpen, Plus } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PlaylistLittleCard from "./PlaylistLittleCard";
import LibraryExpanded from "../../LibraryExpanded";
import { usePlaylists } from "../../../hooks/usePlaylists";
import { playlistCover } from "../../../utils/media";

const StandardAside = () => {
  const navigate = useNavigate();
  const { playlists, createPlaylist } = usePlaylists();
  // em telas menores a biblioteca aberta fica por cima do conteúdo; fecha ao navegar
  const closeOnSmall = () => window.innerWidth < 1024 && setWindowPlaylist(false);
  const goToPlaylist = (id) => {
    navigate(`/default/playlist?id=${id}`);
    closeOnSmall();
  };

  // "+" cria a playlist e já abre ela (igual ao Spotify)
  const handleCreate = () => goToPlaylist(createPlaylist().id);

  const [windowPlaylist, setWindowPlaylist] = useState(false);
  const openPlaylist = () => setWindowPlaylist(!windowPlaylist);

  const [iconPlaylist, setIconPlaylist] = useState(true);

  const addButton = (
    <button
      type="button"
      onClick={handleCreate}
      title="Criar playlist"
      aria-label="Criar playlist"
      className="w-max h-max cursor-pointer bg-zinc-600/60 flex items-center justify-center rounded-full group/addition hover:bg-zinc-600 transition-all"
    >
      <Plus className="text-orange-500/60 group-hover/addition:text-orange-500 transition-all p-1" size={30} />
    </button>
  );

  return windowPlaylist ? (
    <>
    {/* fundo escuro para fechar a biblioteca em telas menores */}
    <div onClick={openPlaylist} className="fixed inset-0 z-40 bg-black/60 lg:hidden" />
    <aside className="fixed inset-y-0 left-0 z-50 w-[85vw] max-w-sm shadow-xl/50 lg:static lg:z-auto lg:max-w-none lg:shadow-none flex group/libraryIcon flex-col p-5 lg:w-sm shrink-0 bg-linear-to-b from-zinc-800 to-zinc-950 gap-6 rounded-lg">
      <div className="flex w-full justify-between items-center">
        <div className="flex gap-2 items-center">
          <button className="cursor-pointer" type="button" onClick={openPlaylist}>
            <PanelLeftClose
              className="flex lg:hidden lg:group-hover/libraryIcon:flex text-orange-500 hover:scale-110 transition-all duration-300"
              size={30}
            />
          </button>
          <span className="text-zinc-300 font-bold">Sua biblioteca</span>
        </div>
        {addButton}
      </div>

      <span className="w-max bg-zinc-700/70 px-3 rounded-full py-0.5 text-white font-bold">Playlists</span>

      <div className="w-full flex flex-col overflow-y-auto">
        {playlists.length === 0 && (
          <div className="p-4 rounded-md bg-zinc-700/60 text-white flex flex-col gap-2">
            <p className="font-bold">Crie sua primeira playlist</p>
            <p className="text-sm text-white/70">É fácil, vamos te ajudar.</p>
            <button
              type="button"
              onClick={handleCreate}
              className="w-max mt-2 bg-white text-zinc-950 font-bold px-4 py-1 rounded-full hover:scale-105 transition cursor-pointer"
            >
              Criar playlist
            </button>
          </div>
        )}
        {playlists.map((p) => (
          <LibraryExpanded
            key={p.id}
            image={playlistCover(p)}
            name={p.title}
            type={`Playlist • ${p.tracks.length} músicas`}
            description={p.title}
            onClick={() => goToPlaylist(p.id)}
          />
        ))}
      </div>
    </aside>
    </>
  ) : (
    <aside className="hidden sm:flex flex-col p-1 w-16 lg:w-20 shrink-0 bg-linear-to-b from-zinc-800 to-zinc-950 gap-4 rounded-lg">
      <div className="w-full flex flex-col justify-center items-center gap-4 p-2">
        <button
          className="cursor-pointer"
          type="button"
          onClick={openPlaylist}
          onMouseOver={() => setIconPlaylist(false)}
          onMouseOut={() => setIconPlaylist(true)}
        >
          {iconPlaylist ? (
            <Library className="text-orange-500" size={30} />
          ) : (
            <PanelLeftOpen className="text-orange-500" size={30} />
          )}
        </button>
        {addButton}
      </div>

      <div className="max-h-full overflow-y-auto">
        {playlists.map((p) => (
          <PlaylistLittleCard
            key={p.id}
            description={p.title}
            image={playlistCover(p)}
            onClick={() => goToPlaylist(p.id)}
          />
        ))}
      </div>
    </aside>
  );
};

export default StandardAside;
