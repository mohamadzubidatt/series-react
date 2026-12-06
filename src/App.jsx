import { useState } from "react";
import Header from "./components/Header.jsx";
import SeriesList from "./components/SeriesList.jsx";
import { platform, series } from "./data/series.js";

function App() {
  const [runningOnly, setRunningOnly] = useState(false);
  const [byYear, setByYear] = useState(false);
  // Kept here and not in SeriesCard, so a card hidden by the filter doesn't lose it.
  const [savedIds, setSavedIds] = useState([]);

  const toggleSaved = id =>
    setSavedIds(current =>
      current.includes(id) ? current.filter(savedId => savedId !== id) : [...current, id]
    );

  // The visible list is not state: it is computed again from the two buttons on every render.
  const filtered = runningOnly ? series.filter(show => show.ended === false) : series;
  const visible = byYear
    ? filtered.slice().sort((a, b) => a.startYear - b.startYear)
    : filtered;

  return (
    <>
      <Header platform={platform} count={series.length} savedCount={savedIds.length} />
      <main className="page">
        <div className="toolbar">
          <button
            className={runningOnly ? "btn btn--active" : "btn"}
            onClick={() => setRunningOnly(current => !current)}
          >
            רק סדרות משודרות
          </button>
          <button
            className={byYear ? "btn btn--active" : "btn"}
            onClick={() => setByYear(current => !current)}
          >
            מיון לפי שנה
          </button>
        </div>
        <h2 className="page__title">הסדרות ({visible.length})</h2>
        <SeriesList series={visible} savedIds={savedIds} onSave={toggleSaved} />
      </main>
    </>
  );
}

export default App;
