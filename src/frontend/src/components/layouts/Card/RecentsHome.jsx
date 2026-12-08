import { FaPlay } from "react-icons/fa";
import { onImgError } from "../../../utils/media";

const RecentsHome = ({ image, title, description, onClick }) => {
  return (
    <div
      onClick={onClick}
      className="group/playCard relative w-full h-full hover:shadow-xl/30
 border border-white/10 bg-white/10 flex gap-3 lg:gap-5 items-center overflow-hidden lg:overflow-visible rounded-md cursor-pointer hover:bg-white/15 transition-all "
    >
      <div className="hidden lg:flex scale-0 w-10 h-10 group-hover/playCard:scale-105 transition-transform duration-300  shadow-xl/30 absolute items-center justify-center rounded-[100%] bg-[#964F4C] right-1">
        <FaPlay />
      </div>
      <img
        className="h-full shrink-0 lg:shrink shadow-xl rounded-tl-md rounded-bl-md"
        src={image}
        alt={description}
        onError={onImgError}
      />
      <span className="text-white font-bold text-sm sm:text-base pr-2 lg:pr-0 line-clamp-2 lg:line-clamp-none">{title}</span>
    </div>
  );
};

export default RecentsHome;
