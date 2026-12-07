import { createContext, useCallback, useEffect, useMemo, useState } from "react";
import { getUser } from "../utils/auth";

export const PlaylistContext = createContext(null);


const storageKey = () => `playlists:${getUser()?.id ?? "guest"}`;

const loadPlaylists = (key) => {
  try {
    const saved = JSON.parse(localStorage.getItem(key));
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
};


const toStoredTrack = (track) => ({
  id: track.id,
  title: track.title,
  artist: track.artist,
  album: track.album,
  albumId: track.albumId ?? null,
  cover: track.cover,
  audioUrl: track.audioUrl,
  duration: track.duration,
  explicit: Boolean(track.explicit),
  addedAt: new Date().toISOString(),
});

export const PlaylistProvider = ({ children }) => {
  const [key] = useState(storageKey);
  const [playlists, setPlaylists] = useState(() => loadPlaylists(key));

  useEffect(() => {
    localStorage.setItem(key, JSON.stringify(playlists));
  }, [key, playlists]);

  const createPlaylist = useCallback(
    (title, tracks = []) => {
      const playlist = {
        id: `pl-${Date.now()}`,
        title: title?.trim() || `Minha playlist nº ${playlists.length + 1}`,
        createdAt: new Date().toISOString(),
        tracks: tracks.map(toStoredTrack),
      };
      setPlaylists((prev) => [playlist, ...prev]);
      return playlist;
    },
    [playlists.length],
  );

  const renamePlaylist = useCallback((id, title) => {
    const clean = title.trim();
    if (!clean) return;
    setPlaylists((prev) => prev.map((p) => (p.id === id ? { ...p, title: clean } : p)));
  }, []);

  const deletePlaylist = useCallback((id) => {
    setPlaylists((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const addTrack = useCallback((id, track) => {
    setPlaylists((prev) =>
      prev.map((p) =>
        p.id !== id || p.tracks.some((t) => t.id === track.id)
          ? p
          : { ...p, tracks: [...p.tracks, toStoredTrack(track)] },
      ),
    );
  }, []);

  const removeTrack = useCallback((id, trackId) => {
    setPlaylists((prev) =>
      prev.map((p) =>
        p.id === id ? { ...p, tracks: p.tracks.filter((t) => t.id !== trackId) } : p,
      ),
    );
  }, []);

  const getPlaylist = useCallback(
    (id) => playlists.find((p) => p.id === id) ?? null,
    [playlists],
  );

  const value = useMemo(
    () => ({
      playlists,
      createPlaylist,
      renamePlaylist,
      deletePlaylist,
      addTrack,
      removeTrack,
      getPlaylist,
    }),
    [playlists, createPlaylist, renamePlaylist, deletePlaylist, addTrack, removeTrack, getPlaylist],
  );

  return <PlaylistContext.Provider value={value}>{children}</PlaylistContext.Provider>;
};
