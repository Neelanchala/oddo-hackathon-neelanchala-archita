import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Screen 3: Dashboard</h2>

      <div className="section">
        <h3>Welcome to GlobeTrotter</h3>
        <p>Plan, manage, and explore your trips easily.</p>
      </div>

      <div className="section">
        <h4>Quick Overview</h4>
        <p>• Total Trips Planned: 3</p>
        <p>• Upcoming Trips: 1</p>
        <p>• Completed Trips: 2</p>
      </div>

      {/* NEXT → Screen 4 (Create Trip) */}
      <button onClick={() => navigate("/create-trip")}>
        Next
      </button>
    </div>
  );
}
