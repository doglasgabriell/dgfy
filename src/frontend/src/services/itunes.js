import axios from "axios";

const itunes = axios.create({
  baseURL: import.meta.env.VITE_ITUNES_URL ?? "https://itunes.apple.com",
});

const BASE_PARAMS = { media: "music", country: "BR" };

const ARTISTS = ["Matuê", "Alee", "Dfideliz", "Veigh"];

const onlyPlayable = (list) => {
  const seen = new Set();
  return list.filter((t) => t.previewUrl && !seen.has(t.trackId) && seen.add(t.trackId));
};

export const fetchItunesSongs = async () => {
  const responses = await Promise.all(
    ARTISTS.map((term) =>
      itunes.get("/search", { params: { ...BASE_PARAMS, term, entity: "song", limit: 6 } }),
    ),
  );
  return onlyPlayable(responses.flatMap((res) => res.data.results ?? []));
};

export const searchSongs = async (term, limit = 25) => {
  const { data } = await itunes.get("/search", {
    params: { ...BASE_PARAMS, term, entity: "song", limit },
  });
  return onlyPlayable(data.results ?? []);
};

export const searchAlbums = async (term, limit = 12) => {
  const { data } = await itunes.get("/search", {
    params: { ...BASE_PARAMS, term, entity: "album", limit },
  });
  return data.results ?? [];
};

export const fetchAlbum = async (collectionId) => {
  const { data } = await itunes.get("/lookup", {
    params: { id: collectionId, entity: "song", country: "BR" },
  });
  const results = data.results ?? [];
  return {
    album: results.find((r) => r.wrapperType === "collection") ?? null,
    songs: onlyPlayable(results.filter((r) => r.wrapperType === "track")),
  };
};
