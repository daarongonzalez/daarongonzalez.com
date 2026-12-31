import { useEffect, useRef, useState } from "react";
import type { PlaylistData } from "@/lib/spotify";
import record from "@/assets/images/stamps/record.webp";

interface PlaylistCardProps {
  /** Null when Spotify could not be reached — the card links out instead. */
  data: PlaylistData | null;
  fallbackName: string;
  fallbackTrackTitle: string;
  playlistUrl: string;
}

export default function PlaylistCard({
  data,
  fallbackName,
  fallbackTrackTitle,
  playlistUrl,
}: PlaylistCardProps) {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const name = data?.name || fallbackName;
  const cover = data?.coverUrl ?? null;
  const track = data?.track ?? null;
  const href = data?.playlistUrl ?? playlistUrl;

  const trackLine = track
    ? [track.title, track.artist].filter(Boolean).join(" — ")
    : fallbackTrackTitle;

  // A clip that ends should reset the card rather than leave it looking paused
  // mid-track.
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onTime = () => {
      if (audio.duration) setProgress((audio.currentTime / audio.duration) * 100);
    };
    const onEnded = () => {
      setPlaying(false);
      setProgress(0);
      audio.currentTime = 0;
    };

    audio.addEventListener("timeupdate", onTime);
    audio.addEventListener("ended", onEnded);
    return () => {
      audio.removeEventListener("timeupdate", onTime);
      audio.removeEventListener("ended", onEnded);
    };
  }, [track?.previewUrl]);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
      setPlaying(false);
      return;
    }
    // Autoplay policy can still refuse this; a rejected promise must not leave
    // the card animating with no sound.
    void audio
      .play()
      .then(() => setPlaying(true))
      .catch(() => setPlaying(false));
  };

  return (
    // The one navy tile in a row of gold ones. Deliberately not a .bento, so it
    // keeps a flat radius on hover and reads as the off-duty tile.
    <div className="flex flex-col overflow-hidden rounded-2xl bg-brand-base text-white">
      {/* Sleeve in front, record behind and to the right. */}
      <div className="flex h-[264px] items-center justify-center px-5">
        <div className="relative aspect-[1.4/1] w-full max-w-[250px]">
          <div
            className="playlist-disc-shift absolute right-0 top-0 h-full transition-transform duration-500 ease-out"
            style={{ transform: playing ? "translateX(5%)" : "translateX(0)" }}
          >
            <img
              src={record.src}
              width={record.width}
              height={record.height}
              alt=""
              className="playlist-disc h-full w-auto max-w-none"
              style={{ animationPlayState: playing ? "running" : "paused" }}
            />
          </div>

          <div className="absolute left-0 top-1/2 aspect-square w-[58%] -translate-y-1/2 overflow-hidden rounded-md border-4 border-white bg-white">
            {cover ? (
              <img
                src={cover}
                alt={`${name} playlist cover`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="hd flex h-full items-center p-3 text-lg leading-[1.1] text-brand-base" aria-hidden="true">
                {name}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-5 px-6 pb-8 pt-6">
        <h2 className="hd m-0 text-2xl leading-tight text-sun-base">{name}</h2>

        <div className="mt-auto flex items-center gap-3">
          {track ? (
            <button
              type="button"
              onClick={toggle}
              aria-label={playing ? `Pause ${track.title}` : `Play a clip of ${track.title}`}
              aria-pressed={playing}
              className="flex h-11 w-11 flex-none cursor-pointer items-center justify-center rounded-full bg-sun-base text-ink-darker transition-transform duration-150 hover:scale-[1.07]"
            >
              {playing ? <PauseIcon /> : <PlayIcon />}
            </button>
          ) : (
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={`Open ${name} on Spotify`}
              className="flex h-11 w-11 flex-none items-center justify-center rounded-full bg-sun-base text-ink-darker transition-transform duration-150 hover:scale-[1.07]"
            >
              <PlayIcon />
            </a>
          )}

          <div className="min-w-0 flex-1">
            <div className="mb-2 line-clamp-2 text-sm font-bold leading-snug">
              {trackLine}
            </div>
            <div className="relative h-[3px] rounded-full bg-white/25">
              <div
                className="absolute bottom-0 left-0 top-0 rounded-full bg-sun-base transition-[width] duration-200 ease-linear"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {track && (
        <audio ref={audioRef} src={track.previewUrl} preload="none" className="hidden" />
      )}
    </div>
  );
}

// Phosphor's play and pause, drawn inline rather than "▶" / "❚❚" text: iOS swaps
// those characters for its colour emoji.
function PlayIcon() {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M240,128a15.74,15.74,0,0,1-7.6,13.51L88.32,229.65a16,16,0,0,1-16.2.3A15.86,15.86,0,0,1,64,216.13V39.87a15.86,15.86,0,0,1,8.12-13.82,16,16,0,0,1,16.2.3L232.4,114.49A15.74,15.74,0,0,1,240,128Z" />
    </svg>
  );
}

function PauseIcon() {
  return (
    <svg viewBox="0 0 256 256" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M216,48V208a16,16,0,0,1-16,16H160a16,16,0,0,1-16-16V48a16,16,0,0,1,16-16h40A16,16,0,0,1,216,48ZM96,32H56A16,16,0,0,0,40,48V208a16,16,0,0,0,16,16H96a16,16,0,0,0,16-16V48A16,16,0,0,0,96,32Z" />
    </svg>
  );
}
