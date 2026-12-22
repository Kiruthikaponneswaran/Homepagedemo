import { useState } from "react";
import { u } from "../u";
import "./Header.css";

const links = ["HOME", "ENDURANCE", "JUMPING", "FLAT RACING", "CAMEL RACING", "EQUINFC", "EQUIN.C", "EIEV TV", "NEWS", "CONTACT"];

function Socials() {
  return (
    <div className="socials">
      {["instagram", "youtube", "facebook", "tiktok", "x"].map((n) => (
        <a key={n} href="#" className="btn"><img className="icon" src={u(`icons/white/${n}.svg`)} alt={n} /></a>
      ))}
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="row topbar">
        <span>THE DIGITAL HOME OF EQUESTRIAN SPORTS</span>
        <Socials />
      </div>
      <header>
        <img className="logo" src={u("logos/logo-eievtv.png")} alt="EIEV TV" />
        <nav className={open ? "open" : ""}>
          {links.map((l, i) => <a key={l} href="#" className={i === 0 ? "active" : ""} onClick={() => setOpen(false)}>{l}</a>)}
          <div className="extras"><button className="btn">العربية</button><Socials /></div>
        </nav>
        <div className="actions">
          <button className="btn wide">العربية</button>
          <button className="btn"><img className="icon" src={u("icons/white/search.svg")} alt="Search" /></button>
          <button className="btn watch" onClick={() => document.getElementById("live").scrollIntoView({ behavior: "smooth" })}>
            <span className="dot" /> WATCH LIVE
          </button>
          <button className="btn menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <img className="icon" src={u(`icons/white/${open ? "close" : "menu"}.svg`)} alt="" />
          </button>
        </div>
      </header>
    </>
  );
}
