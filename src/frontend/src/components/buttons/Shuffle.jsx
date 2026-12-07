import { ShuffleIcon } from "lucide-react";

const Shuffle = ({ size, active = false, onClick }) => {
  return (
    <button type="button" onClick={onClick} aria-label="Aleatório" title="Aleatório" className="cursor-pointer">
      <ShuffleIcon
        className={`${active ? "text-orange-500" : "text-neutral-500 hover:text-white"} hover:scale-105 transition duration-200`}
        size={size}
      />
    </button>
  );
};

export default Shuffle;
