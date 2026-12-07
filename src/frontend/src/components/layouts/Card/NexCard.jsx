import { FaPlay } from "react-icons/fa";
import { onImgError } from "../../../utils/media";

const NexCard = ({ cover, description, name, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="flex items-center gap-3 w-full cursor-pointer shrink-0 hover:bg-white/15 -ml-2 pl-2 py-2 rounded-md"
    >
      <div className="w-12 h-12 shrink-0 group/playNext relative">
        <div className="hidden group-hover/playNext:flex absolute bg-black/60 rounded-md w-full h-full z-10 items-center justify-center">
          <FaPlay className="text-white" size={18} />
        </div>
        <img className="w-full h-full object-cover rounded-md" src={cover} alt={name} onError={onImgError} />
      </div>

      <div className="flex flex-col min-w-0">
        <p className="font-bold text-white truncate">{name}</p>
        <p className="text-white/40 text-sm truncate">{description}</p>
      </div>
    </div>
  );
};

export default NexCard;
