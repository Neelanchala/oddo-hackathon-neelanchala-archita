import { useNavigate } from "react-router-dom";

export default function CreateTrip() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Screen 4: Create New Trip</h2>

      <div className="section">
        <input type="text" placeholder="Trip Name" />
        <input type="text" placeholder="Destination" />
        <input type="date" placeholder="Start Date" />
        <input type="date" placeholder="End Date" />
      </div>

      <div className="section">
        <textarea placeholder="Short Trip Description"></textarea>
      </div>

      {/* NEXT → Screen 5 (Build Itinerary) */}
      <button onClick={() => navigate("/build-itinerary")}>
        Next
      </button>
    </div>
  );
}
