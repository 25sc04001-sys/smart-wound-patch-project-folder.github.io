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
  const [errored, setErrored] = useState(false);

  const toggle = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play();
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
      {!errored ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted={muted}
          playsInline
          autoPlay={autoPlay}
          onEnded={() => setPlaying(false)}
          onError={() => setErrored(true)}
          className="w-full h-full object-cover aspect-video bg-black"
          data-testid="video-element"
        />
      ) : (
        <div className="w-full aspect-video flex flex-col items-center justify-center text-center p-8 bg-gradient-to-br from-slate-900 via-slate-800 to-teal-900">
          <div className="absolute inset-0 opacity-30" style={{
            backgroundImage:
              "radial-gradient(circle at 30% 30%, rgba(13,148,136,0.6), transparent 50%), radial-gradient(circle at 70% 70%, rgba(6,182,212,0.4), transparent 50%)",
          }} />
          <div className="relative z-10 max-w-md">
            <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center mx-auto mb-4">
              <Play className="w-7 h-7 text-teal-300" />
            </div>
            <div className="font-heading text-xl text-white font-medium">{title}</div>
            <p className="text-sm text-slate-300 mt-2">
              Video will appear here. Upload your demo file as
              <code className="mx-1 px-1.5 py-0.5 bg-white/10 rounded text-xs text-teal-200">trisense-demo.mp4</code>
              into <code className="px-1.5 py-0.5 bg-white/10 rounded text-xs text-teal-200">/app/frontend/public/videos/</code>
            </p>
          </div>
        </div>
      )}

      {!errored && !playing && (
        <button
          onClick={toggle}
          className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/40 transition-colors"
          data-testid="video-play-overlay"
          aria-label="Play video"
        >
          <div className="w-20 h-20 rounded-full bg-white/95 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
            <Play className="w-9 h-9 text-teal-700 ml-1" fill="currentColor" />
          </div>
        </button>
      )}

      {!errored && playing && (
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
