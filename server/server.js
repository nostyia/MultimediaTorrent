import express from "express";
import cors from "cors";
import torrentStream from "torrent-stream";
import mime from "mime-types";

const app = express();
app.use(cors());

app.get("/stream", (req, res) => {
  const magnet = req.query.magnet;

  if (!magnet) {
    return res.status(400).send("Falta el parámetro magnet");
  }

  console.log("Iniciando stream para magnet:", magnet);

  const engine = torrentStream(magnet);

  engine.on("ready", () => {
    // Buscar el archivo de video en el torrent
    const file = engine.files.find(
      (f) =>
        f.name.endsWith(".mp4") ||
        f.name.endsWith(".mkv") ||
        f.name.endsWith(".webm"),
    );

    if (!file) {
      engine.destroy();
      return res
        .status(404)
        .send("No se encontró archivo de video en el torrent.");
    }

    console.log("Transmitiendo archivo:", file.name);

    const mimeType = mime.lookup(file.name) || "video/mp4";
    const total = file.length;

    // Soporte para HTTP Range Headers (imprescindible para rebobinar/pausar en el tag <video>)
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

  req.on("close", () => {
    console.log("Cliente desconectado, destruyendo motor de torrent...");
    engine.destroy();
  });
});

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Servidor de streaming corriendo en http://localhost:${PORT}`);
});
