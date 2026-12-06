import { useState } from "react";
import SeasonList from "./SeasonList.jsx";

function SeriesCard({ title, genre, startYear, creator, ended, nextYear, seasons }) {
  const [isSaved, setIsSaved] = useState(false);
  const [episodesOpen, setEpisodesOpen] = useState(false);

  const badgeClass = ended ? "badge badge--ended" : "badge badge--running";
  const badgeText = ended ? "הסתיימה" : "משודרת";
  const seasonsText = seasons.length === 0 ? "עוד אין עונות" : `${seasons.length} עונות`;

  return (
    <article className={isSaved ? "series-card series-card--saved" : "series-card"}>
      <div className="series-card__top">
        <h2 className="series-card__title">{title}</h2>
        <span className={badgeClass}>{badgeText}</span>
      </div>
      <p className="series-card__meta">
        {genre} · {startYear} · {creator}
      </p>
      <p className="series-card__meta">{seasonsText}</p>
      {nextYear ? <p className="series-card__next">עונה חדשה ב־{nextYear}</p> : null}
      <div className="series-card__actions">
        <button className="btn" onClick={() => setIsSaved(current => !current)}>
          {isSaved ? "★ שמורה" : "☆ לשמור"}
        </button>
        <button className="btn" onClick={() => setEpisodesOpen(current => !current)}>
          {episodesOpen ? "הסתר פרקים" : "הצג פרקים"}
        </button>
      </div>
      {episodesOpen ? <SeasonList seasons={seasons} /> : null}
    </article>
  );
}

export default SeriesCard;
