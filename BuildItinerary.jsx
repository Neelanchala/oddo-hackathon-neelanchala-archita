import { useNavigate } from "react-router-dom";

export default function BuildItinerary() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Screen 5: Build Itinerary</h2>

      <div className="section">
        <h4>Day 1</h4>
        <input type="text" placeholder="Place / Activity" />
        <input type="text" placeholder="Accommodation" />
        <input type="number" placeholder="Estimated Cost" />
      </div>

      <div className="section">
        <h4>Day 2</h4>
        <input type="text" placeholder="Place / Activity" />
        <input type="text" placeholder="Accommodation" />
        <input type="number" placeholder="Estimated Cost" />
      </div>

      <div className="section">
        <p>➕ Add more days (demo)</p>
      </div>

      {/* NEXT → Screen 6 (Trip List) */}
      <button onClick={() => navigate("/trips")}>
        Next
      </button>
    </div>
  );
}
