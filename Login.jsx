import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Screen 1: Login</h2>

      <div className="section">
        <input type="text" placeholder="Username" />
        <input type="password" placeholder="Password" />
      </div>

      {/* NEXT → Screen 2 (Register) */}
      <button onClick={() => navigate("/register")}>
        Next
      </button>
    </div>
  );
}
