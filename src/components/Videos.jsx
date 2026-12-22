import { useState } from "react";
import ChannelList from "./ChannelList";
import { videos } from "../data";
import { u } from "../u";
import "./Videos.css";

export default function Videos() {
  const [now, setNow] = useState(videos[0]);
  return (
    <section className="section">
      <ChannelList />
      <div className="title"><h2 className="tv">EIEV TV</h2><a href="#">ALL VIDEOS</a></div>
      <div className="videos">
        <div className="playlist">
          <p className="label">PLAYLIST</p>
          {videos.map((v) => (
            <button key={v.title} className={`btn ${now === v ? "current" : ""}`} onClick={() => setNow(v)}>
              <span className="thumb"><img src={u(v.img)} alt="" /><i>{v.meta.split("· ").pop()}</i></span><b>{v.title}</b>
            </button>
          ))}
        </div>
        <div className="now">
          <p className="label">NOW PLAYING</p>
          <div className="screen">
            <img src={u(now.img)} alt={now.title} />
            <span><img src={u("icons/white/play.svg")} alt="Play" /></span>
          </div>
        </div>
      </div>
    </section>
  );
}