"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

const VIDEO_ID = "pu_72pd20v8";
// Looped section of the song, in seconds (1:07 to 1:31).
const START = 67;
const END = 91;
const STORAGE_KEY = "invitation-music-muted";

interface YTPlayer {
  playVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  mute(): void;
  unMute(): void;
  destroy(): void;
  getPlayerState(): number;
  getCurrentTime(): number;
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
        onError?: (e: { data: number }) => void;
      };
    },
  ) => YTPlayer;
  PlayerState: { ENDED: number; PLAYING: number; BUFFERING: number };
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
  // True while the browser is holding sound back until the first tap or key press.
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let checkTimer: number | undefined;
    let failed = false;
    const loopTimer = window.setInterval(() => {
      const p = playerRef.current;
      if (p && readyRef.current && p.getCurrentTime() >= END) p.seekTo(START, true);
    }, 200);
    const play = () => {
      wantPlayRef.current = true;
      const p = playerRef.current;
      if (p && readyRef.current) {
        if (mutedRef.current ?? readStoredMuted()) p.mute(); else p.unMute();
        p.playVideo();
      }
    };
    const check = () => {
      window.clearTimeout(checkTimer);
      checkTimer = window.setTimeout(() => {
        const p = playerRef.current;
        if (!p || !readyRef.current || failed) return;
        const state = p.getPlayerState();
        if (state === window.YT?.PlayerState.PLAYING) {
          setBlocked(false);
          removeGestureListeners();
        } else if (state === window.YT?.PlayerState.BUFFERING) check();
        else setBlocked(true);
      }, 1000);
    };
    // Phones only allow sound from pointerup or touchend, so keep listening until it really plays.
    const gestures = ["pointerdown", "pointerup", "touchend", "keydown"];
    const removeGestureListeners = () => gestures.forEach((name) => document.removeEventListener(name, onGesture));
    function onGesture(event: Event) {
      if (event.target instanceof Element && event.target.closest(".music-toggle")) return;
      play();
      check();
    }
    gestures.forEach((name) => document.addEventListener(name, onGesture));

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
            check();
          },
          // YouTube refused the song, so stop promising music.
          onError: () => {
            failed = true;
            setBlocked(false);
          },
          onStateChange: (e) => {
            if (e.data === YT.PlayerState.ENDED) {
              playerRef.current?.seekTo(START, true);
              playerRef.current?.playVideo();
            }
            setPlaying(e.data === YT.PlayerState.PLAYING);
            if (e.data === YT.PlayerState.PLAYING) setBlocked(false);
          },
        },
      });
    });

    return () => {
      cancelled = true;
      window.clearTimeout(checkTimer);
      window.clearInterval(loopTimer);
      removeGestureListeners();
      playerRef.current?.destroy();
      playerRef.current = null;
      readyRef.current = false;
    };
  }, []);

  const toggle = () => {
    const next = blocked ? false : !muted;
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
      {blocked && !muted && <p className="music-hint">Tap anywhere for music</p>}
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
