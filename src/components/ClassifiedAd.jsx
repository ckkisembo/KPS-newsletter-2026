import { useRef, useState } from "react";
//import "./ClassifiedAd.css";

const BARS = [10, 18, 26, 14, 30, 22, 12, 28, 34, 20, 10, 24, 32, 16, 26, 12, 20, 8];

const fmt = (s) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function ClassifiedAd({
  name = "Janet",
  audioSrc = "/jan_ntwa.mp3", // file in /public (or any full URL)
}) {
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);

  const toggle = () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) a.play().catch((err) => { console.error("Play failed:", err); setPlaying(false); });
    else a.pause();
  };

  const progress = length ? time / length : 0;

  return (
    <aside className="cad" aria-label="Classified advertisement">
      <div className="cad__frame">
        <div className="cad__top">
          <span>BREAKING NEWS</span>
          <span>IT'S OFFICIAL!</span>
        </div>

        <h2 className="cad__headline">
          SHE’S BACK ON
          <br />
          THE MARKET!
        </h2>

        <p className="cad__copy">
          {name}. Lot of one lady. Previously off-market, fully restored,
          opinions included. Sense of humour required.
        </p>

        <button
          type="button"
          className="cad__bubble"
          onClick={toggle}
          aria-pressed={playing}
          aria-label={playing ? "Pause her voice note" : "Play her voice note"}
        >
          <span className="cad__play" aria-hidden="true">
            {playing ? (
              <svg width="16" height="16" viewBox="0 0 16 16">
                <path d="M3 2h4v12H3zM9 2h4v12H9z" fill="#efe4c8" />
              </svg>
            ) : (
              <svg width="16" height="16" viewBox="0 0 16 16">
                <path d="M4 2 L14 8 L4 14 Z" fill="#efe4c8" />
              </svg>
            )}
          </span>
          <span className="cad__wave" aria-hidden="true">
            {BARS.map((h, i) => (
              <i
                key={i}
                className={i / BARS.length < progress ? "is-on" : ""}
                style={{ height: h }}
              />
            ))}
          </span>
          <span className="cad__time">
            {length ? fmt(playing || time ? time : length) : "0:00"}
            <br />
            hear it
            <br />
            from her
          </span>
        </button>

        <audio
          ref={audioRef}
          src={audioSrc}
          preload="metadata"
          onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onEnded={() => { setPlaying(false); setTime(0); }}
          onError={(e) => console.error("Audio error:", e.currentTarget.error, e.currentTarget.src)}
        />

        <div className="cad__terms">
          Viewings by appointment only. The group chat reserves veto rights.
          All sales final, no refunds, no returns.
        </div>
      </div>
    </aside>
  );
}