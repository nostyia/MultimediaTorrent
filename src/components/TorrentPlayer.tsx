import { useEffect, useState } from "react";

interface TorrentPlayerProps {
  magnetUri: string;
}

export const TorrentPlayer = ({ magnetUri }: TorrentPlayerProps) => {
  const [serverReady, setServerReady] = useState<boolean | null>(null);
  const streamUrl = `http://localhost:4000/stream?magnet=${encodeURIComponent(magnetUri)}`;

  useEffect(() => {
    // Verificar si el servidor está vivo
    fetch("http://localhost:4000/ping")
      .then(() => setServerReady(true))
      .catch(() => setServerReady(false));
  }, []);

  if (serverReady === null) {
    return <p>Checking streaming server connection...</p>;
  }

  if (serverReady === false) {
    return (
      <p style={{ color: "red" }}>
        Streaming server is offline. Please make sure the server is running.
      </p>
    );
  }

  return (
    <div style={{ marginTop: "1rem" }}>
      <video
        controls
        src={streamUrl}
        style={{
          width: "100%",
          maxHeight: "500px",
          borderRadius: "8px",
          backgroundColor: "#000",
        }}
      >
        Your browser does not support the video tag.
      </video>
    </div>
  );
};
