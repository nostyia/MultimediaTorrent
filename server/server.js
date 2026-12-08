import express from "express";
import cors from "cors";
import torrentStream from "torrent-stream";
import mime from "mime-types";
import fs from "fs";
import path from "path";

const app = express();
app.use(cors());

app.get("/stream", (req, res) => {
  const magnet = req.query.magnet;

  if (!magnet) {
    return res.status(400).send("Falta el parámetro magnet");
  }

  console.log("Iniciando stream optimizado para magnet:", magnet);

  const options = {
    tmp: "./tmp",
    connections: 100,
    uploadSpeed: 0,
    downloadSpeed: 0,
    trackers: [
      "udp://tracker.openbittorrent.com:80/announce",
      "udp://tracker.opentrackr.org:1337/announce",
      "udp://tracker.coppersurfer.tk:6969/announce",
      "udp://tracker.leechers-paradise.org:6969/announce",
      "udp://9.rarbg.to:2710/announce",
      "udp://p4p.arenabg.com:1337/announce",
      "udp://tracker.internetwarriors.net:1337/announce",
      "wss://tracker.openwebtorrent.com",
    ],
  };

  const engine = torrentStream(magnet, options);

  engine.on("ready", () => {
    const file = engine.files.find(
      (f) =>
        f.name.endsWith(".mp4") ||
        f.name.endsWith(".mkv") ||
        f.name.endsWith(".webm") ||
        f.name.endsWith(".avi"),
    );

    if (!file) {
      engine.destroy();
      return res
        .status(404)
        .send("No se encontró archivo de video en el torrent.");
    }

    console.log(
      "Transmitiendo archivo con alta prioridad de streaming:",
      file.name,
    );

    file.select();

    const mimeType = mime.lookup(file.name) || "video/mp4";
    const total = file.length;

    const range = req.headers.range;

    if (range) {
      const parts = range.replace(/bytes=/, "").split("-");
      const partialstart = parts[0];
      const partialend = parts[1];

      const start = parseInt(partialstart, 10);
      const end = partialend ? parseInt(partialend, 10) : total - 1;
      const chunksize = end - start + 1;

      res.writeHead(206, {
        "Content-Range": `bytes ${start}-${end}/${total}`,
        "Accept-Ranges": "bytes",
        "Content-Length": chunksize,
        "Content-Type": mimeType,
      });

      const stream = file.createReadStream({ start, end });
      stream.pipe(res);
    } else {
      res.writeHead(200, {
        "Content-Length": total,
        "Content-Type": mimeType,
      });

      const stream = file.createReadStream();
      stream.pipe(res);
    }
  });

  engine.on("error", (err) => {
    console.error("Error en torrent-stream:", err);
  });

  req.on("close", () => {
    console.log("Cliente desconectado, destruyendo motor de torrent...");
    engine.destroy();

    if (engine.torrent && engine.torrent.infoHash) {
      const torrentTmpDir = path.join(
        "./tmp/torrent-stream",
        engine.torrent.infoHash,
      );

      setTimeout(() => {
        fs.rm(torrentTmpDir, { recursive: true, force: true }, (err) => {
          if (err) {
            console.error("No se pudo limpiar la carpeta temporal:", err);
          } else {
            console.log(`Carpeta temporal limpiada: ${torrentTmpDir}`);
          }
        });
      }, 1000);
    }
  });
});

app.get("/ping", (req, res) => {
  res.status(200).send("OK");
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Servidor de streaming corriendo en http://localhost:${PORT}`);
});