// uso da ia para adiantar

const STORAGE_URL = import.meta.env.VITE_STORAGE_URL;

export const FALLBACK_COVER =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    "<svg xmlns='http://www.w3.org/2000/svg' width='300' height='300'>" +
      "<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>" +
      "<stop offset='0' stop-color='#ff8000'/><stop offset='1' stop-color='#27272a'/>" +
      "</linearGradient></defs><rect width='300' height='300' fill='url(#g)'/>" +
      "<text x='150' y='185' font-size='110' text-anchor='middle' fill='white' opacity='.85'>♪</text></svg>",
  );

export const storageUrl = (path) =>
  path ? `${STORAGE_URL}/${String(path).replace(/^\/+/, "")}` : null;


export const extractList = (payload) =>
  Array.isArray(payload) ? payload : (payload?.data ?? []);

export const normalizeSong = (song) => ({
  id: song.id,
  title: song.title,
  artist: song.album?.artist?.name ?? song.album?.title ?? "Artista desconhecido",
  album: song.album?.title ?? "",
  cover: storageUrl(song.album?.cover_image) ?? FALLBACK_COVER,
  audioUrl: storageUrl(song.audio_path),
  duration: Number(song.duration_seconds) || 0,
  addedAt: song.pivot?.created_at ?? song.created_at,
  explicit: Boolean(song.is_explicit),
});

export const onImgError = (event) => {
  event.currentTarget.onerror = null;
  event.currentTarget.src = FALLBACK_COVER;
};

const bigArtwork = (url) => (url ?? "").replace("100x100", "300x300") || FALLBACK_COVER;

export const normalizeItunesTrack = (t) => ({
  id: t.trackId,
  title: t.trackName,
  artist: t.artistName,
  album: t.collectionName ?? "",
  albumId: t.collectionId ?? null,
  cover: bigArtwork(t.artworkUrl100),
  audioUrl: t.previewUrl ?? null,
  duration: Math.round((t.trackTimeMillis ?? 0) / 1000),
  addedAt: t.releaseDate, 
  explicit: t.trackExplicitness === "explicit",
});

export const normalizeItunesAlbum = (a) => ({
  id: a.collectionId,
  title: a.collectionName,
  artist: a.artistName,
  cover: bigArtwork(a.artworkUrl100),
  year: a.releaseDate ? a.releaseDate.slice(0, 4) : "",
  trackCount: a.trackCount ?? 0,
});

export const albumsFromTracks = (tracks) => {
  const seen = new Set();
  return tracks
    .filter((t) => t.albumId && !seen.has(t.albumId) && seen.add(t.albumId))
    .map((t) => ({ id: t.albumId, title: t.album, artist: t.artist, cover: t.cover, year: "" }));
};

export const playlistCover = (playlist) => playlist?.tracks?.[0]?.cover ?? FALLBACK_COVER;
export const playlistSeconds = (playlist) =>
  (playlist?.tracks ?? []).reduce((sum, t) => sum + (Number(t.duration) || 0), 0);

export const firstTrack = (tracks, shuffle) =>
  shuffle ? tracks[Math.floor(Math.random() * tracks.length)] : tracks[0];
