import { FaPlay } from "react-icons/fa";
import { onImgError } from "../../../utils/media";

const MediaCard = ({ image, title, subtitle, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="w-40 p-3 h-max flex flex-col rounded-md gap-2 items-start shrink-0 hover:bg-white/10 transition-all duration-200 group/play cursor-pointer"
    >
      <div className="relative w-full">
        <div className="flex scale-0 group-hover/play:scale-100 hover:scale-105 hover:brightness-120 transition duration-200 ease-in-out absolute bg-[#964F4C] text-[#fff] rounded-full h-12 w-12 items-center justify-center right-1 bottom-1 shadow-xl/30">
          <FaPlay />
        </div>
        <img
          className="w-full aspect-square object-cover rounded-md shadow-xl/30"
          src={image}
          alt={title}
          onError={onImgError}
        />
      </div>
      <div className="w-full min-w-0">
        <p className="text-white font-bold truncate">{title}</p>
        <p className="text-white/50 text-sm truncate">{subtitle}</p>
      </div>
    </div>
  );
};

export default MediaCard;
