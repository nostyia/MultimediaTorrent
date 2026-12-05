interface YtsTorrent {
  quality: string;
  size: string;
  seeds: number;
  peers: number;
  hash: string;
}

interface YtsMovie {
  title: string;
  year: number;
  torrents: YtsTorrent[];
}

const API_BASE_URL = "https://movies-api.accel.li/api/v2/";
const trackers = [
  "wss://tracker.openwebtorrent.com",
  "wss://tracker.btorrent.xyz",
  "wss://tracker.files.fm:7073/announce",
  "wss://tracker.webtorrent.dev",
  "wss://tracker.novage.com.ua:443/announce",
  "udp://tracker.opentrackr.org:1337/announce",
  "udp://tracker.torrent.eu.org:451/announce",
  "udp://open.stealth.si:80/announce",
  "udp://tracker.dler.org:6969/announce",
  "https://tracker.tamersrealm.org:443/announce",
];

function createMagnetLink(hash: string, name: string): string {
  const dn = encodeURIComponent(name);
  const tr = trackers.map((t) => `tr=${encodeURIComponent(t)}`).join("&");
  return `magnet:?xt=urn:btih:${hash}&dn=${dn}&${tr}`;
}

async function searchYts(query: string) {
  const url = `${API_BASE_URL}list_movies.json?query_term=${encodeURIComponent(query)}&limit=10`;
  const res = await fetch(url);
  const data = await res.json();

  return (data.data.movies || []).map((movie: YtsMovie) => ({
    title: movie.title,
    year: movie.year,
    torrents: (movie.torrents || []).map((t: YtsTorrent) => ({
      quality: t.quality,
      size: t.size,
      seeds: t.seeds,
      peers: t.peers,
      magnet: createMagnetLink(t.hash, `${movie.title} [${t.quality}]`),
    })),
  }));
}

export { createMagnetLink, searchYts };
