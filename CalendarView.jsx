import { useNavigate } from "react-router-dom";

export default function CalendarView() {
  const navigate = useNavigate();

  return (
    <div className="container">
      <h2>Screen 11: Calendar View</h2>

      <div className="section">
        <h4>August 2024</h4>
        <p>• 12 Aug – Paris Trip Start</p>
        <p>• 18 Aug – Paris Trip End</p>
      </div>

      <div className="section">
        <h4>September 2024</h4>
        <p>• 5 Sep – Rome Trip Start</p>
        <p>• 10 Sep – Rome Trip End</p>
      </div>

      <div className="section">
        <h4>Upcoming Reminders</h4>
        <p>• Book hotel for Rome trip</p>
        <p>• Check flight prices</p>
      </div>

      {/* NEXT → Screen 12 (Admin Panel) */}
      <button onClick={() => navigate("/admin")}>
        Next
      </button>
    </div>
  );
}
