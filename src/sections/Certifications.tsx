import { useEffect, useRef, useState } from "react";
import { certificates } from "../data/certificates";
import "./gallery.css";

const count = certificates.length;
const wrap = (i: number) => (i + count) % count;
export function Certifications() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const [zoom, setZoom] = useState(false);
  const section = useRef<HTMLElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef(false);
  const touch = useRef(0);
  const active = certificates[index];
  useEffect(() => {
    const media = matchMedia("(prefers-reduced-motion: reduce)");
    const pause = () => setPaused(true);
    media.addEventListener("change", pause);
    const watcher = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    watcher.observe(section.current!);
    return () => {
      watcher.disconnect();
      media.removeEventListener("change", pause);
    };
  }, []);
  useEffect(() => {
    if (paused || hover || !visible) return;
    const timer = setInterval(() => {
      if (!document.hidden) setIndex((i) => wrap(i + 1));
    }, 4800);
    return () => clearInterval(timer);
  }, [paused, hover, visible]);
  function go(offset: number) {
    returnFocus.current = !!section.current?.querySelector(
      ".gallery-window :focus",
    );
    setPaused(true);
    setIndex((i) => wrap(i + offset));
    setZoom(false);
  }
  useEffect(() => {
    if (returnFocus.current && !dialog.current?.open)
      section.current
        ?.querySelector<HTMLButtonElement>("article button")
        ?.focus({ preventScroll: true });
    returnFocus.current = false;
  }, [index]);
  function controls() {
    return (
      <>
        <button
          type="button"
          aria-label="Previous certificate"
          onClick={() => go(-1)}
        >
          ←
        </button>
        <span>
          {index + 1} / {count}
        </span>
        <button
          type="button"
          aria-label="Next certificate"
          onClick={() => go(1)}
        >
          →
        </button>
      </>
    );
  }
  return (
    <section
      id="certifications"
      ref={section}
      className="section gallery"
      aria-label="Certificate gallery"
      onKeyDown={(event) => {
        if (
          zoom &&
          event.target instanceof HTMLElement &&
          event.target.matches(".scan")
        )
          return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          go(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="section-heading">
        <p className="eyebrow">CONTINUOUS LEARNING</p>
        <h2>
          Certifications &amp; <span>achievements.</span>
        </h2>
      </div>
      <div className="gallery-controls">
        <button type="button" onClick={() => setPaused(!paused)}>
          {paused ? "Play" : "Pause"} gallery
        </button>
        {controls()}
      </div>
      <div
        className="gallery-window"
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        onFocus={() => setPaused(true)}
        onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
        onTouchEnd={(e) => {
          const delta = touch.current - e.changedTouches[0].clientX;
          if (Math.abs(delta) > 48) go(delta > 0 ? 1 : -1);
        }}
      >
        <div className="gallery-row" key={index}>
          {[0, 1, 2].map((offset) => {
            const c = certificates[wrap(index + offset)];
            return (
              <article key={c.id}>
                <button
                  type="button"
                  aria-label={"View " + c.title}
                  onClick={() => {
                    go(offset);
                    dialog.current?.showModal();
                  }}
                >
                  <img
                    src={"/certificates/" + c.id + ".webp"}
                    alt=""
                    loading="lazy"
                  />
                </button>
                <p className="issuer">
                  {String(c.id).padStart(2, "0")} / {c.issuer}
                </p>
                <h3>{c.title}</h3>
                <p>{c.note}</p>
                {c.url && (
                  <a href={c.url} target="_blank" rel="noreferrer">
                    View credential ↗
                  </a>
                )}
              </article>
            );
          })}
        </div>
      </div>
      <dialog
        ref={dialog}
        aria-label="Certificate viewer"
        onClose={() => {
          setZoom(false);
          section.current
            ?.querySelector<HTMLButtonElement>("article button")
            ?.focus({ preventScroll: true });
        }}
      >
        <div className="viewer">
          <div className="gallery-controls">
            {controls()}
            <button type="button" onClick={() => setZoom(!zoom)}>
              {zoom ? "Fit" : "Zoom"}
            </button>
            <button type="button" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </div>
          <div className="scan" data-zoom={zoom} key={active.id} tabIndex={0}>
            <img
              src={"/certificates/" + active.id + ".webp"}
              alt={active.title + " — " + active.issuer}
            />
          </div>
          <p>
            {active.title} · {active.issuer}
          </p>
        </div>
      </dialog>
    </section>
  );
}
