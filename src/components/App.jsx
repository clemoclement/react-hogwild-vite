import { useState } from "react";
import Nav from "./Nav";
import Filters from "./Filters";
import HogCard from "./HogCard";
import HogForm from "./HogForm";
import hogsData from "../porkers_data";

// The weight key in the data file can be very long, so find it by prefix.
function normalize(hog, index) {
  const weightKey = Object.keys(hog).find((k) => k.startsWith("weight"));
  return {
    id: `${hog.name}-${index}`,
    name: hog.name,
    specialty: hog.specialty,
    greased: hog.greased,
    weight: Number(hog[weightKey]),
    medal: hog["highest medal achieved"],
    image: hog.image,
  };
}

function App() {
  const [hogs, setHogs] = useState(() => hogsData.map(normalize));
  const [hiddenIds, setHiddenIds] = useState([]);
  const [greasedOnly, setGreasedOnly] = useState(false);
  const [sortBy, setSortBy] = useState("");

  function hideHog(id) {
    setHiddenIds((ids) => [...ids, id]);
  }

  function addHog(newHog) {
    setHogs((current) => [
      ...current,
      normalize(
        {
          name: newHog.name,
          specialty: newHog.specialty,
          greased: newHog.greased,
          weight: newHog.weight,
          "highest medal achieved": newHog.medal,
          image: newHog.image,
        },
        current.length
      ),
    ]);
  }

  const visibleHogs = hogs
    .filter((hog) => !hiddenIds.includes(hog.id))
    .filter((hog) => !greasedOnly || hog.greased)
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "weight") return a.weight - b.weight;
      return 0;
    });

  return (
    <div className="App">
      <Nav />
      <main className="ui container" style={{ paddingBottom: "3rem" }}>
        <Filters
          greasedOnly={greasedOnly}
          onGreasedChange={setGreasedOnly}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />
        <HogForm onAddHog={addHog} />
        <div className="ui stackable three column grid">
          {visibleHogs.map((hog) => (
            <div className="column" key={hog.id}>
              <HogCard hog={hog} onHide={hideHog} />
            </div>
          ))}
        </div>
        {visibleHogs.length === 0 && (
          <p className="ui message">No hogs to show. Try changing the filter.</p>
        )}
      </main>
    </div>
  );
}

export default App;
