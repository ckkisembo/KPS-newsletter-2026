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
          JANET’S BACK ON
          <br />
          THE MARKET!
        </h2>

        <p className="cad__copy">
          She is a lot of one lady. Previously off-market, fully restored,
          opinions included. Sense of humour required.
        </p>

        <div className="cad__terms">
          Viewings by appointment only. The group chat reserves veto rights.
          All sales final, no refunds, no returns.
        </div>
      </div>
    </aside>
  );
}