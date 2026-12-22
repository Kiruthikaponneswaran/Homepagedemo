import { useState } from "react";
import ChannelList from "./ChannelList";
import { videos, news } from "../data";
import { u } from "../u";
import "./Live.css";

export default function Live() {
  const [channel, setChannel] = useState("YAS TV");
  const [playing, setPlaying] = useState(false);
  const side = [...videos.slice(0, 5), news[0]];
  return (
    <>
      <div className="row status"><span className="badge"><span className="dot" /> LIVE NOW</span><span>MY TIME <b>{new Date().toTimeString().slice(0, 5)}</b></span></div>
      <section className="section live" id="live">
        <div className="box">
          <div className="player">
            <span className="badge tag"><span className="dot" /> LIVE</span>
            <span className="badge now-on">Watching: <b>{channel}</b></span>
            <button className="play" aria-label="Play" onClick={() => setPlaying(!playing)}>
              <img src={u(`icons/white/${playing ? "close" : "play-filled"}.svg`)} alt="" />
            </button>
            {playing ? <div className="bars"><i /><i /><i /><i /><i /></div> : <p>TAP TO WATCH THE LIVE PREVIEW</p>}
          </div>
          <p className="watch-on"><span>WATCH ON</span><span>5 FEEDS</span></p>
          <ChannelList active={channel} onSelect={setChannel} />
        </div>
        <aside>
          <div className="title"><h2>EIEV TV News</h2><span className="updating">● UPDATING</span></div>
          <div className="box">
            {side.map((v, i) => (
              <article key={v.title} className={i === 0 ? "first" : ""}>
                <img src={u(v.img)} alt="" />
                <div><h3>{v.title}</h3><small>{v.meta ?? "7 Dec 2026 · News"}</small></div>
              </article>
            ))}
          </div>
          <button className="btn all">ALL EIEV TV NEWS →</button>
        </aside>
      </section>
    </>
  );
}