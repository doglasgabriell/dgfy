import { Play } from "lucide-react";
import { onImgError } from "../utils/media";

const LibraryExpanded = ({ image, name, type, description, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group/lib w-full flex gap-3 items-center hover:bg-zinc-700/60 p-1 cursor-pointer rounded-sm"
    >
      <div className="w-14 h-14 shrink-0 relative flex items-center justify-center">
        <Play color="#ff8000" className="absolute hidden group-hover/lib:block z-10" />
        <img className="w-full h-full object-cover rounded-sm" src={image} alt={description} onError={onImgError} />
      </div>

      <div className="flex flex-col min-w-0">
        <span className="text-zinc-200 font-medium truncate">{name}</span>
        <span className="text-zinc-300/70 text-sm truncate">{type}</span>
      </div>
    </div>
  );
};

export default LibraryExpanded;
