function SeriesCard({ title, genre, startYear, creator, ended, nextYear, seasons }) {
  const badgeClass = ended ? "badge badge--ended" : "badge badge--running";
  const badgeText = ended ? "הסתיימה" : "משודרת";
  const seasonsText = seasons.length === 0 ? "עוד אין עונות" : `${seasons.length} עונות`;

  return (
    <article className="series-card">
      <div className="series-card__top">
        <h2 className="series-card__title">{title}</h2>
        <span className={badgeClass}>{badgeText}</span>
      </div>
      <p className="series-card__meta">
        {genre} · {startYear} · {creator}
      </p>
      <p className="series-card__meta">{seasonsText}</p>
      {nextYear ? <p className="series-card__next">עונה חדשה ב־{nextYear}</p> : null}
    </article>
  );
}

export default SeriesCard;
