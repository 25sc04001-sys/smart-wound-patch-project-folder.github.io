import { useRef, useState } from "react";
import { Play, Pause, Volume2, VolumeX, Maximize2 } from "lucide-react";

/**
 * Drop your demo video file at: /app/frontend/public/videos/trisense-demo.mp4
 * (or pass any src as prop). The player gracefully shows a placeholder
 * if the file is missing.
 */
export default function VideoPlayer({
  src = "/videos/trisense-demo.mp4",
  poster,
  title = "TriSense Heal Patch — Demo",
  className = "",
  autoPlay = false,
}) {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      const p = v.play();
      if (p && typeof p.then === "function") p.catch(() => { /* ignore play interruption */ });
      setPlaying(true);
    } else {
      v.pause();
      setPlaying(false);
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const goFull = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.requestFullscreen) v.requestFullscreen();
    else if (v.webkitEnterFullscreen) v.webkitEnterFullscreen();
  };

  return (
    <div className={`relative group rounded-3xl overflow-hidden bg-slate-900 shadow-xl ${className}`} data-testid="video-player">
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        muted={muted}
        playsInline
        autoPlay={autoPlay}
        preload="metadata"
        controls={false}
        onEnded={() => setPlaying(false)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="w-full h-full object-cover aspect-video bg-black"
        data-testid="video-element"
      >
        <source src={src} type="video/mp4" />
        {title}
      </video>

      {!playing && (
        <button
          onClick={toggle}
          className="absolute inset-0 flex flex-col items-center justify-center bg-gradient-to-br from-black/40 via-black/20 to-teal-900/30 hover:bg-black/30 transition-colors"
          data-testid="video-play-overlay"
          aria-label="Play video"
        >
          <div className="w-20 h-20 rounded-full bg-white/95 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform pulse-ring">
            <Play className="w-9 h-9 text-teal-700 ml-1" fill="currentColor" />
          </div>
          <div className="mt-5 font-heading text-xl text-white font-medium drop-shadow-lg">
            {title}
          </div>
          <div className="mt-1 text-xs uppercase tracking-[0.2em] text-teal-200 font-bold">
            Click to play
          </div>
        </button>
      )}

      {playing && (
        <div className="absolute bottom-3 left-3 right-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={toggle}
            className="w-10 h-10 rounded-full bg-black/60 backdrop-blur text-white flex items-center justify-center hover:bg-black/80"
            data-testid="video-play-pause"
            aria-label="Pause"
          >
            <Pause className="w-4 h-4" />
          </button>
          <button
            onClick={toggleMute}
            className="w-10 h-10 rounded-full bg-black/60 backdrop-blur text-white flex items-center justify-center hover:bg-black/80"
            data-testid="video-mute"
            aria-label="Toggle mute"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <div className="flex-1" />
          <button
            onClick={goFull}
            className="w-10 h-10 rounded-full bg-black/60 backdrop-blur text-white flex items-center justify-center hover:bg-black/80"
            data-testid="video-fullscreen"
            aria-label="Fullscreen"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
