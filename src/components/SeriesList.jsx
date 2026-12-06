import SeriesCard from "./SeriesCard.jsx";

function SeriesList({ series, savedIds, onSave }) {
  const cards = series.map(({ id, title, genre, startYear, creator, ended, nextSeason, seasons }) => (
    <SeriesCard
      key={id}
      title={title}
      genre={genre}
      startYear={startYear}
      creator={creator.name}
      ended={ended}
      nextYear={nextSeason?.year}
      seasons={seasons}
      isSaved={savedIds.includes(id)}
      onSave={() => onSave(id)}
    />
  ));

  return <section className="series-list">{cards}</section>;
}

export default SeriesList;
