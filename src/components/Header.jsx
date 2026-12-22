import { useState } from "react";
import { u } from "../u";
import "./Header.css";

const links = ["HOME", "ENDURANCE", "JUMPING", "FLAT RACING", "CAMEL RACING", "EQUINFC", "EQUIN.C", "EIEV TV", "NEWS", "CONTACT"];

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <div className="row topbar">
        <span>THE DIGITAL HOME OF EQUESTRIAN SPORTS</span>
        <div className="socials">
          {["instagram", "youtube", "facebook", "tiktok", "x"].map((n) => (
            <a key={n} href="#" className="btn"><img className="icon" src={u(`icons/white/${n}.svg`)} alt={n} /></a>
          ))}
        </div>
      </div>
      <div className="row">
        <img src={u("logos/logo-eievtv.png")} alt="EIEV TV" height="52" />
        <nav className={open ? "open" : ""}>{links.map((l, i) => <a key={l} href="#" onClick={() => setOpen(false)} className={i === 0 ? "active" : ""}>{l}</a>)}</nav>
        <div className="socials">
          <button className="btn">العربية</button>
          <button className="btn"><img className="icon" src={u("icons/white/search.svg")} alt="Search" /></button>
          <button className="btn watch">● WATCH LIVE</button>
          <button className="btn menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <img className="icon" src={u(`icons/white/${open ? "close" : "menu"}.svg`)} alt="" />
          </button>
        </div>
      </div>
    </header>
  );
}