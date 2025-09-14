import React from "react";

function DoctorStatusBadge({ status }) {
  const colors = {
    Available: "bg-success",
    Busy: "bg-warning text-dark",
    Offline: "bg-secondary",
  };
  const colorClass = colors[status] || "bg-info";
  return (
    <span className={`badge ${colorClass} px-2 py-1`} style={{ fontSize: 12 }}>
      {status}
    </span>
  );
}

function PatientStatusBadge({ status }) {
  const colors = {
    waiting: "bg-info text-dark",
    "in-consultation": "bg-warning text-dark",
    completed: "bg-success",
  };
  return (
    <span className={`badge ${colors[status] || "bg-secondary"}`} style={{ minWidth: 90, fontSize: 13 }}>
      {status.replace("-", " ")}
    </span>
  );
}

function EmergencyBadge({ emergency }) {
  return emergency === "Yes" ? (
    <span className="badge bg-danger me-2" style={{ fontSize: 13 }}>
      Emergency
    </span>
  ) : (
    <span className="badge bg-secondary me-2" style={{ fontSize: 13 }}>
      Normal
    </span>
  );
}

export default function DoctorPortal({ patients }) {
  // Sample 6 doctors with varied availability status
  const doctors = [
    { doctorId: "D101", availabilityStatus: "Available" },
    { doctorId: "D102", availabilityStatus: "Busy" },
    { doctorId: "D103", availabilityStatus: "Offline" },
    { doctorId: "D104", availabilityStatus: "Available" },
    { doctorId: "D105", availabilityStatus: "Busy" },
    { doctorId: "D106", availabilityStatus: "Available" },
  ];

  return (
    <div>
      <h4 className="mb-4" style={{ color: "#2c3e50", fontWeight: "700" }}>
        Doctor Portal
      </h4>
      <div className="row g-4">
        {doctors.map((doc) => {
          const docPatients = patients.filter((p) => p.doctorId === doc.doctorId);
          return (
            <div
              key={doc.doctorId}
              className="col-12 col-md-6 col-lg-4"
              style={{
                backgroundColor: "#f9fbff",
                borderRadius: 15,
                boxShadow: "0 6px 16px rgba(0,0,0,0.1)",
                padding: "20px",
                display: "flex",
                flexDirection: "column",
                height: "100%",
              }}
            >
              <h5 style={{ marginBottom: 12, color: "#34495e" }}>
                {doc.doctorId}{" "}
                <DoctorStatusBadge status={doc.availabilityStatus} />
              </h5>
              {docPatients.length === 0 ? (
                <p className="text-muted" style={{ fontStyle: "italic" }}>
                  No patients assigned.
                </p>
              ) : (
                <ul
                  className="list-group flex-grow-1 overflow-auto"
                  style={{ maxHeight: 320 }}
                >
                  {docPatients.map((p) => (
                    <li
                      key={p.patientId}
                      className="list-group-item d-flex justify-content-between align-items-center"
                      style={{
                        cursor: "pointer",
                        transition: "background-color 0.15s ease",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.backgroundColor = "#e8f0fe")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.backgroundColor = "")
                      }
                      title={`Problem: ${p.problemDescription || "N/A"}`}
                    >
                      <div>
                        <strong>{p.patientId}</strong>{" "}
                        <EmergencyBadge emergency={p.emergencyStatus} />
                      </div>
                      <PatientStatusBadge status={p.status} />
                    </li>
                  ))}
                </ul>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
