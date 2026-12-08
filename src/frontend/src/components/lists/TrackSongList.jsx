import { onImgError } from "../../utils/media";

const TrackSongList = ({ id, image, name, description, dateAdded, minutes, onClick, active, explicit, actions }) => {
  return (
    <div
      onClick={onClick}
      className="w-full flex text-white items-center px-2 py-2 hover:bg-white/10 rounded-md cursor-pointer"
    >
      <div className="w-8 shrink-0 md:w-[5%]">
        <span className={active ? "text-orange-500 font-bold" : "text-white/60"}>{id}</span>
      </div>

      <div className="flex-1 md:flex-none md:w-[50%] min-w-0 flex gap-3 items-center">
        <img className="rounded-md w-12 h-12 object-cover shrink-0" src={image} alt={name} onError={onImgError} />
        <div className="flex flex-col min-w-0">
          <span className={`font-bold truncate ${active ? "text-orange-500" : ""}`}>{name}</span>
          <span className="text-sm text-white/50 truncate">
            {explicit && (
              <span className="mr-1 px-1 rounded-sm bg-white/40 text-[10px] font-bold text-zinc-950">E</span>
            )}
            {description}
          </span>
        </div>
      </div>

      <div className="hidden md:block md:w-[25%] min-w-0 pr-3">
        <span className="block truncate text-white/60">{dateAdded}</span>
      </div>

      <div className="hidden md:block md:w-[10%] text-white/60">
        <span>{minutes}</span>
      </div>

      <div className="shrink-0 pl-3 md:pl-0 md:shrink md:w-[10%] flex justify-end items-center gap-3" onClick={(e) => e.stopPropagation()}>
        {actions}
      </div>
    </div>
  );
};

export default TrackSongList;
