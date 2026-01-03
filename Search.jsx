import { useNavigate } from "react-router-dom";

export default function Search() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Screen 8: Search Destination / Activity</h2>

      <div className="section">
        <input type="text" placeholder="Search city, place, or activity" />
      </div>

      <div className="section">
        <h4>Search Results</h4>
        <p>• Eiffel Tower, Paris</p>
        <p>• Colosseum, Rome</p>
        <p>• Gateway of India, Mumbai</p>
      </div>

      {/* NEXT → Screen 9 (Itinerary View) */}
      <button onClick={() => navigate("/itinerary")}>
        Next
      </button>
    </div>
  );
}
