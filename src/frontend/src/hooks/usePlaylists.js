import { useContext } from "react";
import { PlaylistContext } from "../context/PlaylistContext";

export const usePlaylists = () => {
  const context = useContext(PlaylistContext);
  if (!context) throw new Error("usePlaylists precisa estar dentro de <PlaylistProvider>");
  return context;
};
