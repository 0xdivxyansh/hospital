import React from "react";

function StatusBadge({ status }) {
  const colors = {
    waiting: "bg-info text-dark",
    "in-consultation": "bg-warning text-dark",
    completed: "bg-success",
  };
  return (
    <span
      className={`badge ${colors[status] || "bg-secondary"} me-2`}
      style={{ minWidth: 110, textTransform: "capitalize" }}
    >
      {status.replace("-", " ")}
    </span>
  );
}

function EmergencyBadge({ emergency }) {
  return emergency === "Yes" ? (
    <span
      className="badge bg-danger"
      style={{ minWidth: 80, marginRight: 10 }}
      title="Emergency Patient"
    >
      Emergency
    </span>
  ) : (
    <span
      className="badge bg-secondary"
      style={{ minWidth: 80, marginRight: 10 }}
      title="Normal Patient"
    >
      Normal
    </span>
  );
}

function DoctorDashboard({ doctorId, patients }) {
  const assignedPatients = patients.filter((p) => p.doctorId === doctorId);

  return (
    <div className="mt-4">
      <h4 className="mb-3" style={{ color: "#2e3a87", fontWeight: "700" }}>
        Doctor Dashboard - {doctorId}
      </h4>
      {assignedPatients.length === 0 ? (
        <p className="text-muted">No patients assigned currently.</p>
      ) : (
        <div className="row g-3">
          {assignedPatients.map((p) => (
            <div
              key={p.patientId}
              className="col-12 col-md-6"
              style={{
                background: "white",
                borderRadius: 12,
                padding: "15px 20px",
                boxShadow:
                  "0 4px 12px rgba(0, 0, 0, 0.08), 0 1px 3px rgba(0, 0, 0, 0.05)",
                transition: "transform 0.2s ease",
                cursor: "default",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "none")}
            >
              <div className="d-flex align-items-center mb-2 flex-wrap">
                <strong style={{ fontSize: 18, marginRight: 10 }}>
                  Patient ID: {p.patientId}
                </strong>
                <EmergencyBadge emergency={p.emergencyStatus} />
                <StatusBadge status={p.status} />
              </div>
              <p style={{ marginBottom: 0, color: "#444" }}>
                <strong>Problem:</strong>{" "}
                <span style={{ fontStyle: "italic" }}>
                  {p.problemDescription || "No description"}
                </span>
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default DoctorDashboard;
