import { useNavigate } from "react-router-dom";

export default function ItineraryView() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Screen 9: Itinerary View & Budget</h2>

      <div className="section">
        <h4>Day 1</h4>
        <p>Morning: City Sightseeing</p>
        <p>Afternoon: Museum Visit</p>
        <p>Evening: Local Market</p>
        <p>Estimated Cost: ₹3,000</p>
      </div>

      <div className="section">
        <h4>Day 2</h4>
        <p>Morning: Travel to Next City</p>
        <p>Afternoon: Hotel Check-in</p>
        <p>Evening: Leisure Time</p>
        <p>Estimated Cost: ₹2,500</p>
      </div>

      <div className="section">
        <h4>Total Budget Summary</h4>
        <p>Total Days: 2</p>
        <p>Total Estimated Budget: ₹5,500</p>
      </div>

      {/* NEXT → Screen 10 (Community) */}
      <button onClick={() => navigate("/community")}>
        Next
      </button>
    </div>
  );
}
