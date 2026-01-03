import { useNavigate } from "react-router-dom";

export default function Register() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Screen 2: Register</h2>

      <div className="section">
        <input type="text" placeholder="Full Name" />
        <input type="email" placeholder="Email Address" />
        <input type="text" placeholder="Phone Number" />
        <input type="text" placeholder="City" />
        <input type="text" placeholder="Country" />
      </div>

      {/* NEXT → Screen 3 (Dashboard) */}
      <button onClick={() => navigate("/dashboard")}>
        Next
      </button>
    </div>
  );
}
