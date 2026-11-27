import { useState } from "react";

function HogCard({ hog, onHide }) {
  const [showDetails, setShowDetails] = useState(false);

  function toggle() {
    setShowDetails((open) => !open);
  }

  function handleKeyDown(e) {
    // Only react when the card itself has focus, not the Hide Me button.
    if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      toggle();
    }
  }

  return (
    <div
      aria-label="hog card"
      className="ui eight wide column card"
      style={{ width: "100%", cursor: "pointer" }}
      tabIndex={0}
      onClick={toggle}
      onKeyDown={handleKeyDown}
    >
      <div className="image">
        <img src={hog.image} alt={`Photo of ${hog.name}`} />
      </div>
      <div className="content">
        <h3 className="header">{hog.name}</h3>
        {showDetails && (
          <div className="description">
            <p>Specialty: {hog.specialty}</p>
            <p><strong>Weight:</strong> <span>{hog.weight}</span></p>
            <p><span>{hog.greased ? "Greased" : "Nongreased"}</span></p>
            <p><strong>Highest medal achieved:</strong> <span>{hog.medal}</span></p>
          </div>
        )}
      </div>
      <div className="extra content">
        <button
          type="button"
          className="ui button"
          onClick={(e) => {
            e.stopPropagation(); // don't also toggle the details
            onHide(hog.id);
          }}
        >
          Hide Me
        </button>
      </div>
    </div>
  );
}

export default HogCard;
