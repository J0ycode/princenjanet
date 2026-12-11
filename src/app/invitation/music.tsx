"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const VIDEO_ID = "Ptk_1Dc2iPY";
const START = 15;
const STORAGE_KEY = "invitation-music-muted";

interface YTPlayer {
  playVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  mute(): void;
  unMute(): void;
  destroy(): void;
  getPlayerState(): number;
}

interface YTNamespace {
  Player: new (
    el: HTMLElement,
    opts: {
      host?: string;
      width: number;
      height: number;
      videoId: string;
      playerVars: Record<string, number | string>;
      events: {
        onReady?: () => void;
        onStateChange?: (e: { data: number }) => void;
      };
    },
  ) => YTPlayer;
  PlayerState: { ENDED: number; PLAYING: number };
}

declare global {
  interface Window {
    YT?: YTNamespace;
    onYouTubeIframeAPIReady?: () => void;
  }
}

function loadApi(): Promise<YTNamespace> {
  return new Promise((resolve) => {
    if (window.YT?.Player) return resolve(window.YT);
    const prev = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prev?.();
      if (window.YT) resolve(window.YT);
    };
    if (!document.querySelector('script[src="https://www.youtube.com/iframe_api"]')) {
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.async = true;
      document.head.appendChild(s);
    }
  });
}

const noopSubscribe = () => () => {};
const readStoredMuted = () => localStorage.getItem(STORAGE_KEY) === "1";

export default function Music() {
  const hostRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayer | null>(null);
  const readyRef = useRef(false);
  const wantPlayRef = useRef(false);
  const mutedRef = useRef<boolean | null>(null);
  const storedMuted = useSyncExternalStore(noopSubscribe, readStoredMuted, () => false);
  const [mutedChoice, setMuted] = useState<boolean | null>(null);
  const muted = mutedChoice ?? storedMuted;
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let checkTimer: number | undefined;
    const play = () => {
      wantPlayRef.current = true;
      const p = playerRef.current;
      if (p && readyRef.current) {
        if (mutedRef.current ?? readStoredMuted()) p.mute(); else p.unMute();
        p.playVideo();
      }
    };
    const removeGestureListeners = () => {
      document.removeEventListener("pointerdown", onGesture);
      document.removeEventListener("keydown", onGesture);
    };
    function onGesture() {
      removeGestureListeners();
      play();
    }
    document.addEventListener("pointerdown", onGesture);
    document.addEventListener("keydown", onGesture);
    document.addEventListener("invitation:open", play);

    loadApi().then((YT) => {
      if (cancelled || !hostRef.current) return;
      playerRef.current = new YT.Player(hostRef.current, {
        host: "https://www.youtube-nocookie.com",
        width: 200,
        height: 200,
        videoId: VIDEO_ID,
        playerVars: { start: START, controls: 0, playsinline: 1, rel: 0, disablekb: 1 },
        events: {
          onReady: () => {
            readyRef.current = true;
            if (wantPlayRef.current || !readStoredMuted()) play();
            checkTimer = window.setTimeout(() => {
              if (playerRef.current?.getPlayerState() === YT.PlayerState.PLAYING) removeGestureListeners();
            }, 1000);
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.ENDED) {
              playerRef.current?.seekTo(START, true);
              playerRef.current?.playVideo();
            }
            setPlaying(e.data === YT.PlayerState.PLAYING);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      window.clearTimeout(checkTimer);
      removeGestureListeners();
      document.removeEventListener("invitation:open", play);
      playerRef.current?.destroy();
      playerRef.current = null;
      readyRef.current = false;
    };
  }, []);

  const toggle = () => {
    const next = !muted;
    mutedRef.current = next;
    setMuted(next);
    localStorage.setItem(STORAGE_KEY, next ? "1" : "0");
    const p = playerRef.current;
    if (!p || !readyRef.current) {
      wantPlayRef.current = true;
      return;
    }
    if (next) p.mute(); else p.unMute();
    if (!playing) p.playVideo();
  };

  return (
    <>
      <div className="music-player" aria-hidden="true">
        <div ref={hostRef} />
      </div>
      <button
        type="button"
        className="music-toggle"
        data-playing={playing && !muted}
        aria-label={muted ? "Unmute music" : "Mute music"}
        aria-pressed={muted}
        onClick={toggle}
      >
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor" />
          {muted ? (
            <path d="M17 9l5 6M22 9l-5 6" />
          ) : (
            <path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" />
          )}
        </svg>
      </button>
    </>
  );
}
