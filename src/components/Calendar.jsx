import { useState } from "react";
import { events } from "../data";
import { u } from "../u";
import "./Calendar.css";

export default function Calendar() {
  const [sport, setSport] = useState("ENDURANCE");
  const [tab, setTab] = useState("UPCOMING");
  const [country, setCountry] = useState("all");
  const rows = sport === "ENDURANCE" && tab === "UPCOMING"
    ? events.filter((e) => country === "all" || e.flag === country) : [];
  const countries = [...new Map(events.map((e) => [e.flag, e.place.split(" · ")[0]]))];
  const pick = (value, current, set, label = value) => (
    <button key={value} className={`btn ${current === value ? "on" : ""}`} onClick={() => set(value)}>{label}</button>
  );
  return (
    <section className="section">
      <div className="title">
        <h2>Events Calendar <span className="btn">2026 / 27 SEASON</span></h2>
        <div className="group sports">{["ENDURANCE", "JUMPING", "FLAT RACING", "CAMEL RACING"].map((s) => pick(s, sport, setSport))}</div>
      </div>
      <div className="box">
        <div className="title bar">
          <div className="group">
            {pick("UPCOMING", tab, setTab, "UPCOMING 232")}
            {pick("PASSED", tab, setTab, "PASSED 99")}
            <button className="btn">▶ RIDERS CLIPS</button>
          </div>
          <select className="btn" value={country} onChange={(e) => setCountry(e.target.value)}>
            <option value="all">All countries</option>
            {countries.map(([code, name]) => <option key={code} value={code}>{name}</option>)}
          </select>
        </div>
        <div className="table">
          <table>
            <thead><tr><th>ROUND</th><th>RACE</th><th>DATE</th><th>CATEGORY</th><th>STATUS</th></tr></thead>
            <tbody>
              {rows.map((e) => (
                <tr key={e.round} className={e.round === "R100" ? "next" : ""}>
                  <td className="round">{e.round}</td>
                  <td><div className="race"><img src={u(`flags/${e.flag}.svg`)} alt="" /><div><b>{e.race}</b><small>{e.place}</small></div></div></td>
                  <td><b>{e.date}</b></td>
                  <td>{e.category}</td>
                  <td><span className={`btn ${e.round === "R100" ? "on" : ""}`}>● {e.round === "R100" ? "NEXT RACE" : "UPCOMING"}</span></td>
                </tr>
              ))}
              {!rows.length && <tr><td colSpan="5">No events in this demo.</td></tr>}
            </tbody>
          </table>
        </div>
        <a href="#" className="full">FULL SEASON CALENDAR →</a>
      </div>
    </section>
  );
}