import { onImgError } from "../../../utils/media";

const PlaylistLittleCard = ({ image, description, onClick }) => {
  return (
    <div
      onClick={onClick}
      title={description}
      className="w-full h-16 rounded-sm shrink-0 p-2 hover:bg-zinc-700/60 transition-all cursor-pointer"
    >
      <img className="w-full h-full object-cover rounded-sm" src={image} alt={description} onError={onImgError} />
    </div>
  );
};

export default PlaylistLittleCard;
