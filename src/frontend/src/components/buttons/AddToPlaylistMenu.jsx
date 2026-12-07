// uso da ia para adiantar esta parte

import { Check, CirclePlus, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { toast } from "react-toastify";
import { usePlaylists } from "../../hooks/usePlaylists";

const AddToPlaylistMenu = ({ track, size = 22 }) => {
  const { playlists, createPlaylist, addTrack, removeTrack } = usePlaylists();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) =>
      ref.current && !ref.current.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, [open]);

  if (!track) return null;

  const isIn = (p) => p.tracks.some((t) => t.id === track.id);
  const saved = playlists.some(isIn);

  const toggle = (p) => {
    if (isIn(p)) {
      removeTrack(p.id, track.id);
      toast.warn(`Removida de ${p.title}`);
    } else {
      addTrack(p.id, track);
      toast.success(`Adicionada a ${p.title}`);
    }
  };

  const createWithTrack = () => {
    const p = createPlaylist(undefined, [track]);
    toast.success(`Adicionada a ${p.title}`);
    setOpen(false);
  };

  return (
    <div
      ref={ref}
      className="relative flex"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label="Adicionar à playlist"
        title="Adicionar à playlist"
        className="cursor-pointer"
      >
        {saved ? (
          <FaCheckCircle
            className="text-green-600 hover:scale-105 transition-all"
            size={size}
          />
        ) : (
          <CirclePlus
            className="text-white/50 hover:text-white hover:scale-105 transition-all"
            size={size}
          />
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 z-50 w-64 p-1 flex flex-col bg-zinc-800 border border-white/10 rounded-md shadow-xl/40">
          <span className="px-3 py-2 text-xs font-bold text-white/50 uppercase">
            Salvar na playlist
          </span>
          <button
            type="button"
            onClick={createWithTrack}
            className="flex items-center gap-2 px-3 py-2 rounded-sm text-white font-bold hover:bg-white/10 cursor-pointer"
          >
            <Plus size={18} className="text-orange-500" /> Nova playlist
          </button>
          <div className="max-h-60 overflow-y-auto">
            {playlists.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => toggle(p)}
                className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-sm text-white hover:bg-white/10 cursor-pointer"
              >
                <span className="truncate">{p.title}</span>
                {isIn(p) && (
                  <Check size={18} className="text-green-600 shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default AddToPlaylistMenu;
