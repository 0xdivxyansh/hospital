import React from "react";

function Icon({ name }) {
  const icons = {
    queue: "📝",
    consult: "💉",
    completed: "✅",
    doctor: "🩺",
  };
  return <span role="img" aria-label={name} style={{ fontSize: 24 }}>{icons[name] || "❓"}</span>;
}

function StatusBadge({ status }) {
  const colors = {
    waiting: "bg-info text-dark",
    "in-consultation": "bg-warning text-dark",
    completed: "bg-success",
  };
  return (
    <span className={`badge ${colors[status] || "bg-secondary"}`} style={{ fontSize: 14, minWidth: 110, padding: "0.4em 0.8em" }}>
      {status.replace("-", " ")}
    </span>
  );
}

function EmergencyBadge({ emergency }) {
  return emergency === "Yes" ? (
    <span className="badge bg-danger" style={{ fontSize: 14, minWidth: 90 }}>
      Emergency
    </span>
  ) : (
    <span className="badge bg-secondary" style={{ fontSize: 14, minWidth: 90 }}>
      Normal
    </span>
  );
}

export default function QueueView({ patients }) {
  const queue = patients.filter((p) => p.status === "waiting");
  const inConsultation = patients.filter((p) => p.status === "in-consultation");
  const completed = patients.filter((p) => p.status === "completed");
  const today = patients.filter(
    (p) => new Date(p.arrivalTime).toDateString() === new Date().toDateString()
  );

  return (
    <div className="container" style={{ maxWidth: 1100 }}>
      <h4 className="mb-4 text-primary fw-bold">Queue Status</h4>

      {/* Summary Cards */}
      <div className="row mb-4 g-3 text-center">
        {[
          { label: "In Queue", value: queue.length, icon: "queue", color: "#2196f3" },
          { label: "In Consultation", value: inConsultation.length, icon: "consult", color: "#fbc02d" },
          { label: "Completed Today", value: today.length, icon: "completed", color: "#4caf50" },
        ].map(({ label, value, icon, color }, idx) => (
          <div key={idx} className="col-12 col-md-4">
            <div
              style={{
                backgroundColor: "#f5faff",
                borderRadius: 15,
                padding: "20px 0",
                boxShadow: `0 5px 18px ${color}80`,
                cursor: "default",
                userSelect: "none",
                transition: "transform 0.2s ease",
              }}
              className="shadow-sm"
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
            >
              <Icon name={icon} />
              <h5 style={{ color, fontWeight: "700", marginTop: 12, fontSize: "1.3rem" }}>{label}</h5>
              <p style={{ color: "#0d47a1", fontWeight: "700", fontSize: "2.4rem", marginBottom: 0 }}>{value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Queue Table */}
      <div style={{ overflowX: "auto", borderRadius: 12, boxShadow: "0 8px 30px rgba(0,0,0,0.1)" }}>
        <table
          className="table table-striped table-hover align-middle mb-0"
          style={{ minWidth: 800 }}
        >
          <thead
            className="table-primary"
            style={{ position: "sticky", top: 0, zIndex: 100 }}
          >
            <tr>
              <th style={{ width: "7%" }}>Queue No.</th>
              <th style={{ width: "18%" }}>Patient Id</th>
              <th style={{ width: "22%" }}>Arrival Time</th>
              <th style={{ width: "18%" }}>Emergency</th>
              <th style={{ width: "15%" }}>Status</th>
              <th style={{ width: "20%" }}>Doctor</th>
            </tr>
          </thead>
          <tbody>
            {patients.length > 0 ? (
              patients.map((p, idx) => (
                <tr key={p.patientId}>
                  <td>{idx + 1}</td>
                  <td>{p.patientId}</td>
                  <td>{p.arrivalTime}</td>
                  <td>
                    <EmergencyBadge emergency={p.emergencyStatus} />
                  </td>
                  <td>
                    <StatusBadge status={p.status} />
                  </td>
                  <td>{p.doctorId || "-"}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="text-center p-4">
                  No patients in the system.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
