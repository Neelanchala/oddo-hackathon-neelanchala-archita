import { useNavigate } from "react-router-dom";

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Screen 7: User Profile</h2>

      <div className="section">
        <h4>Personal Information</h4>
        <p>Name: John Doe</p>
        <p>Email: johndoe@example.com</p>
        <p>Phone: +91 98765 43210</p>
      </div>

      <div className="section">
        <h4>Preferences</h4>
        <p>Preferred Travel Type: Adventure</p>
        <p>Budget Range: Medium</p>
      </div>

      {/* NEXT → Screen 8 (Search) */}
      <button onClick={() => navigate("/search")}>
        Next
      </button>
    </div>
  );
}
