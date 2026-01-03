import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "15px 20px",
        borderBottom: "1px solid #333",
        marginBottom: "20px",
      }}
    >
      <h3 style={{ cursor: "pointer" }} onClick={() => navigate("/dashboard")}>
        GlobeTrotter
      </h3>

      <div style={{ display: "flex", gap: "10px" }}>
        <button onClick={() => navigate("/create-trip")}>New Trip</button>
        <button onClick={() => navigate("/trips")}>My Trips</button>
      </div>
    </div>
  );
}
