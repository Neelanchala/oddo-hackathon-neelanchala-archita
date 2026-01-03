export default function Admin() {
  return (
    <div className="container">
      <h2>Screen 12: Admin Panel</h2>

      <div className="section">
        <h4>System Overview</h4>
        <p>Total Users: 128</p>
        <p>Total Trips Created: 342</p>
        <p>Active Trips: 56</p>
      </div>

      <div className="section">
        <h4>Management Actions</h4>
        <p>• View all users</p>
        <p>• Monitor trip activity</p>
        <p>• Review reported content</p>
      </div>

      <div className="section">
        <h4>Status</h4>
        <p>All systems running normally ✅</p>
      </div>

      <p style={{ marginTop: "20px", textAlign: "center" }}>
        End of Screen Flow
      </p>
    </div>
  );
}
