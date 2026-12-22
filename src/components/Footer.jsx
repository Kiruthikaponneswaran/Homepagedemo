import { topPartners, partners } from "../data";
import { u } from "../u";
import "./Footer.css";

const columns = {
  SPORT: ["Endurance", "Jumping", "Flat Racing"],
  WATCH: ["EIEV TV", "Riders Clips", "EQUIN.C"],
  EIEV: ["Contact", "About EIEV", "Media Accreditation"],
};
const logos = (list) => list.map((p) => <img key={p} src={u(`partner-logos/${p}.png`)} alt={p} />);

export default function Footer() {
  return (
    <footer>
      <section className="section">
        <h2 className="plain">Our Partners</h2>
        <div className="top-logos">{logos(topPartners)}</div>
      </section>
      <div className="section logos">{logos(partners)}</div>
      <div className="section cols">
        <div>
          <img src={u("logos/logo-eievtv.png")} alt="EIEV TV" width="180" />
          <small>The digital home of equestrian sports — live racing, results and storytelling from the Emirates and beyond.</small>
        </div>
        {Object.entries(columns).map(([title, links]) => (
          <div key={title}><h3>{title}</h3>{links.map((l) => <a key={l} href="#">{l}</a>)}</div>
        ))}
        <div>
          <h3>RACE ALERTS</h3>
          <small>Start lists, live links and results, the morning of every ride.</small>
          <div className="join"><input className="btn" type="email" placeholder="you@example.com" /><button className="btn on">JOIN</button></div>
        </div>
      </div>
    </footer>
  );
}