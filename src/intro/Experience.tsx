import { useEffect, useRef, useState } from "react";
import { Orbit } from "./Orbit";
import "./intro.css";

function firstVisit() {
  if (location.hash) return false;
  try {
    return sessionStorage.getItem("ek-entered") !== "yes";
  } catch {
    return true;
  }
}

export function Experience() {
  const [intro, setIntro] = useState(firstVisit);
  const [playing, setPlaying] = useState(false);
  const [error, setError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLAudioElement>(null);
  const greeting = useRef<HTMLAudioElement>(null);
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    node.showModal();
    return () => node.close();
  }, [intro]);

  function toggle() {
    const music = track.current!;
    if (!music.src) music.src = "/audio/ambient.mp3";
    if (error) music.load();
    setError(false);
    if (!music.paused) {
      music.pause();
      greeting.current?.pause();
    } else {
      music.volume = 0.42;
      void music.play().catch((err) => {
        if (err.name !== "AbortError") setError(true);
      });
    }
  }
  function enter(sound: boolean) {
    if (sound) {
      if (greeting.current) greeting.current.src = "/audio/welcome.mp3";
      void greeting.current?.play().catch(() => {});
      toggle();
    }
    try {
      sessionStorage.setItem("ek-entered", "yes");
    } catch {
      /* Storage disabled */
    }
    dialog.current?.close();
    setIntro(false);
    document.getElementById("main")?.focus({ preventScroll: true });
  }
  return (
    <>
      <audio
        ref={track}
        loop
        preload="none"
        onPlaying={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <audio ref={greeting} preload="none" />
      {intro ? (
        <dialog
          className="intro"
          aria-labelledby="intro-title"
          ref={dialog}
          onCancel={(e) => {
            e.preventDefault();
            enter(false);
          }}
        >
          <div className="intro-layout">
            <div className="intro-brand">
              ELANKATHIR K <span>/</span> PORTFOLIO
            </div>
            <div className="intro-art">
              <Orbit />
              <div className="monogram" aria-hidden="true">
                EK<span>.</span>
              </div>
            </div>
            <div>
              <h1 id="intro-title">
                Welcome, everyone<span>.</span>
              </h1>
              <p>Elankathir K &nbsp; / &nbsp; AI &amp; Data Science</p>
              <div className="intro-actions">
                <button onClick={() => enter(true)}>
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 18 18"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M2 8v2M6 4v10M10 2v14M14 6v6" />
                  </svg>
                  Enter with sound
                </button>
                <button onClick={() => enter(false)}>
                  Skip intro <span>↗</span>
                </button>
              </div>
            </div>
          </div>
        </dialog>
      ) : (
        <button
          type="button"
          aria-label={
            error
              ? "Retry music"
              : playing
                ? "Background music — Sound on"
                : "Background music — Sound off"
          }
          aria-pressed={playing}
          className="music-toggle"
          title={error ? "Retry music" : playing ? "Mute music" : "Play music"}
          onClick={toggle}
        >
          <span aria-hidden="true">{error ? "!" : playing ? "♫" : "♪"}</span>{" "}
          <span className="hidden min-[1200px]:inline">
            {error ? "Retry music" : playing ? "Sound on" : "Sound off"}
          </span>
        </button>
      )}
    </>
  );
}
