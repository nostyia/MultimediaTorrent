interface TorrentPlayerProps {
  magnetUri: string;
}

export const TorrentPlayer = ({ magnetUri }: TorrentPlayerProps) => {
  const streamUrl = `http://localhost:4000/stream?magnet=${encodeURIComponent(magnetUri)}`;

  return (
    <div className="peerflix-player" style={{ marginTop: "1rem" }}>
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
        Tu navegador no soporta la reproducción de este video.
      </video>
    </div>
  );
};
