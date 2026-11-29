import { CirclePlus } from "lucide-react";
import { useState } from "react";
import { FaCheckCircle } from "react-icons/fa";
import { Bounce, toast } from "react-toastify";

const PlaylistRemovingOrAdition = ({size}) => {
  const [checkPlaylist, setCheckPlaylist] = useState(false);
  const checkFn = () => {
    const checkedIsTrue = !checkPlaylist;
    setCheckPlaylist(checkedIsTrue);
    if (checkedIsTrue) {
      // Adicionar o nome da playlist que foi adicionada
      return toast.success("Adicionado a playlist", {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    } else {
      toast.warn("Removido da playlist", {
        position: "bottom-right",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: false,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "dark",
        transition: Bounce,
      });
    }
  };

  return (
    <div>
      <span onClick={checkFn}>
        {checkPlaylist ? (
          <FaCheckCircle
            className="text-green-600 transition-all cursor-pointer"
            size={size}
          />
        ) : (
          <CirclePlus className="text-zinc-100/40 hover:text-white transition-all cursor-pointer" size={size} />
        )}
      </span>
    </div>
  );
};

export default PlaylistRemovingOrAdition;
