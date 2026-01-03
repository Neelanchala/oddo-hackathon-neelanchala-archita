import { useNavigate } from "react-router-dom";

export default function TripList() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Screen 6: My Trips</h2>

      <div className="section">
        <h4>Ongoing Trips</h4>
        <p>• Paris Trip (12 Aug – 18 Aug)</p>
      </div>

      <div className="section">
        <h4>Upcoming Trips</h4>
        <p>• Rome Trip (5 Sep – 10 Sep)</p>
      </div>

      <div className="section">
        <h4>Completed Trips</h4>
        <p>• Delhi Trip (1 Jun – 5 Jun)</p>
      </div>

      {/* NEXT → Screen 7 (Profile) */}
      <button onClick={() => navigate("/profile")}>
        Next
      </button>
    </div>
  );
}
