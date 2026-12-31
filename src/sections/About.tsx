export function About() {
  return (
    <section className="section about-section" id="about">
      <div className="section-heading">
        <p className="eyebrow">ABOUT ME</p>
        <h2>
          What happens <span>after detection?</span>
        </h2>
      </div>
      <div className="story">
        <figure className="contours">
          <svg viewBox="0 0 400 258" aria-hidden="true">
            <defs>
              <pattern
                id="survey-grid"
                width="25"
                height="25"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M0 25V0H25"
                  fill="none"
                  stroke="#94dcff"
                  opacity=".18"
                />
              </pattern>
              <linearGradient id="depth">
                <stop stopColor="#5788ff" />
                <stop offset="1" stopColor="#76fcec" />
              </linearGradient>
            </defs>
            <rect width="400" height="258" fill="url(#survey-grid)" />
            {Array.from({ length: 24 }, (_, i) => (
              <path
                key={i}
                transform={
                  "translate(246 112) scale(" +
                  (0.12 + i * 0.068) +
                  ") rotate(" +
                  i * 2 +
                  ")"
                }
                d="M-132 3C-130-73 -62-35 -28-81S96-147 126-69 57-5 57 45 42 117-42 81 -146 72-132 3Z"
                stroke="url(#depth)"
                strokeWidth={1.15 / (0.12 + i * 0.068)}
                fill="none"
              />
            ))}
            <path
              d="M45 206Q145 231 166 150T246 112"
              stroke="white"
              strokeDasharray="5 5"
              strokeWidth="2"
              fill="none"
            />
            <circle cx="45" cy="206" r="5" fill="white" />
            <circle cx="246" cy="112" r="18" fill="#78fff84d" stroke="white" />
            <circle cx="246" cy="112" r="6" fill="white" />
          </svg>
          <figcaption>Fig. 02 &nbsp; / &nbsp; Mapping a hotspot</figcaption>
        </figure>
        <div className="story-copy">
          <p>
            I’m Elankathir, a second-year AI and Data Science student in Karur.
            I learn best when one question leads to another.
          </p>
          <p>
            Take AquaTrace AI. Finding plastic in a photo is useful. But if
            you’re organising a beach cleanup, the first question is probably{" "}
            <em>where should we start?</em>
          </p>
          <p>
            That question led me from computer vision to mapping pollution
            hotspots and exploring how waste drifts. It’s also why I like
            building the whole application, from the model to the map someone
            can use.
          </p>
          <a href="#aquatrace-ai">Explore AquaTrace AI ↓</a>
        </div>
      </div>
    </section>
  );
}
