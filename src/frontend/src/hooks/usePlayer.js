import { useContext } from "react";
import { PlayerContext } from "../context/PlayerContext";

export const usePlayer = () => {
  const context = useContext(PlayerContext);
  if (!context) throw new Error("usePlayer precisa estar dentro de <PlayerProvider>");
  return context;
};
