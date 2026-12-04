import { useEffect, useRef, useState } from "react";

type Asset = { url: string };

function safePlay(element: HTMLVideoElement, onNotAllowed?: () => void) {
  try {
    const playback = element.play();
    if (playback && typeof playback.catch === "function") {
      playback.catch((error: unknown) => {
        if (error instanceof DOMException && error.name === "NotAllowedError") onNotAllowed?.();
      });
    }
  } catch {
    // Alguns ambientes de teste não implementam o player de vídeo.
  }
}

type VideoFrameProps = {
  video: Asset;
  poster: Asset;
  label: string;
  hero?: boolean;
  autoPlay?: boolean;
  tag?: string;
};

export function VideoFrame({ video, poster, label, hero = false, autoPlay = false, tag }: VideoFrameProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);
  const [ended, setEnded] = useState(false);

  useEffect(() => {
    const element = videoRef.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      if (entry.isIntersecting && entry.intersectionRatio >= 0.5 && !ended) {
        safePlay(element);
      } else {
        element.pause();
      }
    }, { threshold: [0, 0.25, 0.5, 0.75, 1] });
    observer.observe(element);
    return () => observer.disconnect();
  }, [ended]);

  useEffect(() => {
    if (videoRef.current) videoRef.current.muted = muted;
  }, [muted]);

  const handleSound = () => {
    const element = videoRef.current;
    if (!element) return;
    if (ended) {
      element.currentTime = 0;
      setEnded(false);
      setMuted(false);
      element.muted = false;
      element.play().catch(() => {});
      return;
    }
    const nextMuted = !muted;
    setMuted(nextMuted);
    element.muted = nextMuted;
    if (!nextMuted && element.paused) {
      safePlay(element, () => {
        setMuted(true);
        element.muted = true;
      });
    }
  };

  const state = ended ? "ended" : muted ? "muted" : "on";
  const soundLabel = ended ? "Ver de novo" : muted ? "Ativar som" : "Som ligado";

  return (
    <div className={`frame ${hero ? "frame-hero" : "frame-wide"}`}>
      <video
        ref={videoRef}
        autoPlay={autoPlay}
        muted={muted}
        playsInline
        preload={hero ? "auto" : "metadata"}
        poster={poster.url}
        aria-label={label}
        onEnded={() => setEnded(true)}
        onPlay={() => setEnded(false)}
        onVolumeChange={(event) => setMuted(event.currentTarget.muted)}
      >
        <source src={video.url} type="video/mp4" />
      </video>
      <button className="sound-btn" type="button" data-sound="" data-state={state} aria-pressed={!muted} onClick={handleSound}>
        <svg className="i-muted" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 6h2.2L8 3.2v9.6L4.7 10H2.5zM11 6l3.5 4M14.5 6L11 10" /></svg>
        <svg className="i-on" viewBox="0 0 16 16" aria-hidden="true"><path d="M2.5 6h2.2L8 3.2v9.6L4.7 10H2.5zM10.6 5.6a3.4 3.4 0 010 4.8M12.4 3.8a6 6 0 010 8.4" /></svg>
        <svg className="i-ended" viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8a5 5 0 105-5H5.5M5.5 3l2-2M5.5 3l2 2" /></svg>
        <span>{soundLabel}</span>
      </button>
      {tag && <span className="frame-tag">{tag}</span>}
    </div>
  );
}
