// Uso da IA para adiantar o projeto

import { createContext, useCallback, useMemo, useRef, useState } from "react";

export const PlayerContext = createContext(null);

export const PlayerProvider = ({ children }) => {
  const [currentTrack, setCurrentTrack] = useState(null);
  const [queue, setQueue] = useState([]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [shuffle, setShuffle] = useState(false);

  const [playlistSource, setPlaylistSource] = useState(null);

  const resumeRef = useRef({ epoch: 0, saved: null });

  const playTrack = useCallback((track, list = [], source = null) => {
    resumeRef.current.epoch += 1;
    setPlaylistSource(source);
    setQueue(list.length ? list : [track]);
    setCurrentTrack(track);
    setIsPlaying(true);
  }, []);

  const togglePlay = useCallback(() => setIsPlaying((prev) => !prev), []);
  const toggleShuffle = useCallback(() => setShuffle((prev) => !prev), []);

  const playNext = useCallback(() => {
    if (!currentTrack) return;
    const index = queue.findIndex((t) => t.id === currentTrack.id);

    if (shuffle && queue.length > 1) {
      const others = queue.filter((t) => t.id !== currentTrack.id);
      setCurrentTrack(others[Math.floor(Math.random() * others.length)]);
      setIsPlaying(true);
      return;
    }

    const next = queue[index + 1];
    if (next) {
      setCurrentTrack(next);
      setIsPlaying(true);
    } else {
      setIsPlaying(false); 
    }
  }, [currentTrack, queue, shuffle]);

  const playPrevious = useCallback(() => {
    if (!currentTrack) return;
    const index = queue.findIndex((t) => t.id === currentTrack.id);
    const previous = queue[index - 1];

    setCurrentTrack(previous ?? { ...currentTrack });
    setIsPlaying(true);
  }, [currentTrack, queue]);

  const currentIndex = currentTrack ? queue.findIndex((t) => t.id === currentTrack.id) : -1;
  const upNext = useMemo(
    () => (currentIndex >= 0 ? queue.slice(currentIndex + 1) : []),
    [queue, currentIndex],
  );


  const playFromQueue = useCallback((track) => {
    setCurrentTrack(track);
    setIsPlaying(true);
  }, []);


  const addToQueue = useCallback(
    (track) => {
      if (!currentTrack) {
        playTrack(track);
        return;
      }
      if (track.id === currentTrack.id) return;
      setQueue((prev) => {
        const rest = prev.filter((t) => t.id !== track.id);
        const index = rest.findIndex((t) => t.id === currentTrack.id);
        rest.splice(index + 1, 0, track);
        return rest;
      });
    },
    [currentTrack, playTrack],
  );

  const stopPlayer = useCallback(() => {
    resumeRef.current.epoch += 1;
    setPlaylistSource(null);
    setCurrentTrack(null);
    setQueue([]);
    setIsPlaying(false);
  }, []);

  const saveResume = useCallback((src, time) => {
    resumeRef.current.saved = { src, time, epoch: resumeRef.current.epoch };
  }, []);

  const takeResume = useCallback((src) => {
    const { saved, epoch } = resumeRef.current;
    return saved && saved.epoch === epoch && saved.src === src ? saved.time : 0;
  }, []);

  const value = useMemo(
    () => ({
      currentTrack,
      playlistSource,
      saveResume,
      takeResume,
      isPlaying,
      setIsPlaying,
      shuffle,
      playTrack,
      togglePlay,
      toggleShuffle,
      playNext,
      playPrevious,
      stopPlayer,
      upNext,
      playFromQueue,
      addToQueue,
    }),
    [currentTrack, playlistSource, saveResume, takeResume, isPlaying, shuffle, playTrack, togglePlay, toggleShuffle, playNext, playPrevious, stopPlayer, upNext, playFromQueue, addToQueue],
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
};
