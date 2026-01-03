import { useNavigate } from "react-router-dom";

export default function Community() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Screen 10: Community</h2>

      <div className="section">
        <h4>Recent Community Posts</h4>
        <p>• Alice shared a 5-day Paris itinerary</p>
        <p>• Rahul posted budget tips for Europe trips</p>
        <p>• Maria shared photos from her Rome visit</p>
      </div>

      <div className="section">
        <h4>Popular Discussions</h4>
        <p>• Best time to visit Paris</p>
        <p>• Cheapest transport options in Europe</p>
      </div>

      {/* NEXT → Screen 11 (Calendar View) */}
      <button onClick={() => navigate("/calendar")}>
        Next
      </button>
    </div>
  );
}
