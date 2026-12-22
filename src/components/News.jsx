import { news } from "../data";
import { u } from "../u";
import "./News.css";

export default function News() {
  return (
    <section className="section">
      <div className="title"><h2>News</h2><a href="#">ALL NEWS →</a></div>
      <div className="news">
        <article className="big"><img src={u(news[0].img)} alt="" /><small>NEWS · 7 Dec 2026</small></article>
        <div className="news-right">
          {news.slice(1).map((n, i) => (
            <article key={n.title} className={i < 2 ? "card" : "line"}>
              <img src={u(n.img)} alt="" />
              <div><small>NEWS</small><h3>{n.title}</h3></div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}