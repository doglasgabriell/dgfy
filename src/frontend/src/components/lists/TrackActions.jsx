import { ListPlus, Trash2 } from "lucide-react";
import { toast } from "react-toastify";
import { usePlayer } from "../../hooks/usePlayer";
import AddToPlaylistMenu from "../buttons/AddToPlaylistMenu";

const TrackActions = ({ track, onRemove }) => {
  const { addToQueue } = usePlayer();

  const handleQueue = () => {
    addToQueue(track);
    toast.info(`${track.title} vai tocar a seguir`);
  };

  return (
    <>
      <button type="button" onClick={handleQueue} title="Adicionar à fila" aria-label="Adicionar à fila" className="cursor-pointer">
        <ListPlus size={20} className="text-white/50 hover:text-white transition-all" />
      </button>
      <AddToPlaylistMenu track={track} size={20} />
      {onRemove && (
        <button type="button" onClick={onRemove} title="Remover da playlist" aria-label="Remover da playlist" className="cursor-pointer">
          <Trash2 size={20} className="text-white/50 hover:text-red-500 transition-all" />
        </button>
      )}
    </>
  );
};

export default TrackActions;
