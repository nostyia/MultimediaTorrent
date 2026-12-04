export interface Magnet {
  hash: string;
  nombre: string;
  trackers: string[];
}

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
  // Trackers WebRTC (Imprescindibles para el navegador)
  "wss://tracker.openwebtorrent.com",
  "wss://tracker.webtorrent.dev:443",
  "wss://tracker.openwebtorrent.com:443",
  "wss://open.ftorrent.com:443",

  // YIFY trackers
  "udp://tracker.opentrackr.org:1337/announce",
  "udp://tracker.torrent.eu.org:451/announce",
  "udp://tracker.dler.org:6969/announce",
  "udp://open.stealth.si:80/announce",
  "udp://open.demonii.com:1337/announce",
  "https://tracker.moeblog.cn:443/announce",
  "udp://open.dstud.io:6969/announce",
  "udp://tracker.srv00.com:6969/announce",
  "https://tracker.zhuqiy.com:443/announce",
  "https://tracker.pmman.tech:443/announce",

  // Trackers UDP / HTTP estándar (para clientes de escritorio)
  "udp://tracker.opentrackr.org:1337/announce",
  "udp://tracker.torrent.eu.org:451/announce",
  "udp://open.stealth.si:80/announce",
  "https://tracker.tamersrealm.org:443/announce",
];

function createMagnetLink(hash: string, name: string): string {
  const dn = encodeURIComponent(name);
  const tr = trackers.map((t) => `tr=${encodeURIComponent(t)}`).join("&");
  //console.log(tr);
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
