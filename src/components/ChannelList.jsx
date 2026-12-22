import { useState } from "react";
import { channels } from "../data";
import { u } from "../u";

export default function ChannelList({ active, onSelect }) {
  const [own, setOwn] = useState("YAS TV");
  const current = active ?? own;
  return (
    <div className="channels">
      {channels.map(([name, logo]) => (
        <button key={name} className={`btn ${current === name ? "selected" : ""}`} onClick={() => (onSelect ?? setOwn)(name)}>
          <img src={u(`channel-logos/${logo}.png`)} alt="" />
          <span>● {name}</span>
        </button>
      ))}
    </div>
  );
}