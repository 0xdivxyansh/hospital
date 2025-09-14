import React, { useState } from "react";

function Icon({ name }) {
  const icons = {
    queue: "📝",
    consult: "💉",
    completed: "✅",
    doctor: "🩺",
  };
  return (
    <span role="img" aria-label={name} style={{ fontSize: 26 }}>
      {icons[name] || "❓"}
    </span>
  );
}

function AdminDashboardContent({ patients, doctors }) {
  const [filter, setFilter] = useState("");

  const inQueue = patients.filter((p) => p.status === "waiting");
  const inConsult = patients.filter((p) => p.status === "in-consultation");
  const completedToday = patients.filter(
    (p) => new Date(p.arrivalTime).toDateString() === new Date().toDateString()
  );
  const availableDoctors = doctors.filter(
    (d) => d.availabilityStatus.toLowerCase() === "available"
  );

  const filteredPatients = patients.filter(
    (p) =>
      p.patientId.toLowerCase().includes(filter.toLowerCase()) ||
      (p.doctorId && p.doctorId.toLowerCase().includes(filter.toLowerCase()))
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        padding: "2.5rem 1rem",
        color: "#223354",
        fontFamily:
          "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
      }}
    >
      <div
        className="container"
        style={{
          background:
            "rgba(255, 255, 255, 0.85)",
          borderRadius: 20,
          boxShadow:
            "0 10px 35px rgba(34, 51, 84, 0.2)",
          padding: "3rem 2.5rem 3rem",
          maxWidth: 1200,
          margin: "auto",
          backdropFilter: "saturate(180%) blur(8px)",
          border: "1px solid rgba(255, 255, 255, 0.3)",
        }}
      >
        <header
          style={{
            position: "sticky",
            top: 0,
            backgroundColor: "rgba(255, 255, 255, 0.95)",
            padding: "1rem 0",
            marginBottom: "2rem",
            borderRadius: "18px 18px 0 0",
            fontSize: 28,
            fontWeight: 800,
            color: "#1a237e",
            textAlign: "center",
            boxShadow: "0 3px 10px rgba(26, 35, 126, 0.15)",
            zIndex: 150,
          }}
        >
          Admin Dashboard
        </header>

        {/* Summary Cards */}
        <section
          className="row text-center mb-5"
          style={{ gap: 20 }}
        >
          {[
            {
              label: "Patients in Queue",
              value: inQueue.length,
              icon: "queue",
              color: "#1e88e5",
            },
            {
              label: "In Consultation",
              value: inConsult.length,
              icon: "consult",
              color: "#fbc02d",
            },
            {
              label: "Completed Today",
              value: completedToday.length,
              icon: "completed",
              color: "#43a047",
            },
            {
              label: "Available Doctors",
              value: availableDoctors.length,
              icon: "doctor",
              color: "#1565c0",
            },
          ].map(({ label, value, icon, color }, i) => (
            <div
              key={i}
              className="col-xl-3 col-md-6"
              style={{
                backgroundColor: "#f0f7ff",
                borderRadius: 16,
                boxShadow: `0 8px 25px ${color}70`,
                padding: 20,
                cursor: "default",
                transition: "transform 0.25s ease, box-shadow 0.25s ease",
                userSelect: "none",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = `0 12px 40px ${color}aa`;
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "none";
                e.currentTarget.style.boxShadow = `0 8px 25px ${color}70`;
              }}
            >
              <Icon name={icon} />
              <h5
                className="card-title mt-3"
                style={{ color, fontWeight: 700, fontSize: 20 }}
              >
                {label}
              </h5>
              <p
                className="display-6"
                style={{ color: "#0d2c54", fontWeight: 700, fontSize: 36 }}
              >
                {value}
              </p>
            </div>
          ))}
        </section>

        {/* Search */}
        <div className="row mb-4 justify-content-center">
          <div className="col-md-6 col-10">
            <input
              type="search"
              aria-label="Filter patients and doctors"
              className="form-control form-control-lg shadow-sm"
              placeholder="Search by Patient ID or Doctor ID"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              style={{
                borderRadius: 30,
                borderColor: "#1e88e5",
                transition: "border-color 0.3s",
                fontSize: 18,
                padding: "0.75rem 1rem",
              }}
              onFocus={(e) => (e.target.style.borderColor = "#1565c0")}
              onBlur={(e) => (e.target.style.borderColor = "#1e88e5")}
            />
          </div>
        </div>

        {/* Patient Records */}
        <section>
          <h5
            style={{
              marginBottom: 15,
              fontWeight: 700,
              color: "#0d2c54",
              fontSize: 24,
            }}
          >
            Patient Records
          </h5>
          <div
            style={{
              overflowX: "auto",
              maxHeight: "55vh",
              borderRadius: 14,
              boxShadow: "0 6px 20px rgba(13, 71, 161, 0.1)",
              backgroundColor: "white",
            }}
          >
            <table
              className="table table-striped table-hover align-middle mb-0"
              style={{ minWidth: 700 }}
            >
              <thead
                className="table-primary"
                style={{ position: "sticky", top: 0, zIndex: 100 }}
              >
                <tr>
                  <th scope="col">Patient ID</th>
                  <th scope="col">Emergency</th>
                  <th scope="col">Status</th>
                  <th scope="col">Doctor ID</th>
                  <th scope="col">Arrival Time</th>
                </tr>
              </thead>
              <tbody>
                {filteredPatients.length > 0 ? (
                  filteredPatients.map((p) => (
                    <tr key={p.patientId}>
                      <td>{p.patientId}</td>
                      <td>{p.emergencyStatus}</td>
                      <td>
                        <span
                          className={`badge ${
                            p.status === "completed"
                              ? "bg-success"
                              : p.status === "in-consultation"
                              ? "bg-warning text-dark"
                              : "bg-info text-dark"
                          }`}
                          style={{ fontSize: 14, padding: "0.4em 0.7em" }}
                        >
                          {p.status}
                        </span>
                      </td>
                      <td>{p.doctorId}</td>
                      <td>{p.arrivalTime}</td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="text-center py-4">
                      No patients found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Available Doctors */}
        <section style={{ marginTop: 30 }}>
          <h5
            style={{
              fontWeight: 700,
              marginBottom: 15,
              fontSize: 22,
              color: "#0d2c54",
            }}
          >
            Available Doctors
          </h5>
          <ul
            className="list-group list-group-horizontal gap-3 flex-wrap"
            style={{ userSelect: "none" }}
          >
            {availableDoctors.length > 0 ? (
              availableDoctors.map((doc) => (
                <li
                  key={doc.doctorId}
                  className="list-group-item flex-fill d-flex align-items-center justify-content-center"
                  style={{
                    backgroundColor: "#e3f2fd",
                    borderRadius: 24,
                    fontWeight: 600,
                    fontSize: 18,
                    color: "#0d47a1",
                    boxShadow: "0 4px 16px rgba(13, 71, 161, 0.15)",
                    cursor: "default",
                    height: 50,
                    gap: 8,
                  }}
                >
                  <Icon name="doctor" />
                  <span>
                    {doc.doctorId} -{" "}
                    <span className="text-success">{doc.availabilityStatus}</span>
                  </span>
                </li>
              ))
            ) : (
              <p style={{ color: "#566d8a" }}>No doctors available</p>
            )}
          </ul>
        </section>
      </div>
    </div>
  );
}

export default function AdminDashboardWithSingleBG(props) {
  return (
    <div
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
        fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
        color: "#223354",
        background:
          "linear-gradient(135deg, #67b26f, #4ca2cd)", // fresh green-blue gradient
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
        backgroundSize: "cover",
        backgroundPosition: "center center",
      }}
    >
      <div
        style={{
          position: "relative",
          zIndex: 10,
          padding: "2rem 0",
          maxWidth: 1280,
          margin: "0 auto",
          backdropFilter: "blur(10px)",
          backgroundColor: "rgba(255, 255, 255, 0.85)",
          borderRadius: 24,
          boxShadow: "0 14px 38px rgba(34, 50, 99, 0.25)",
          minHeight: "100vh",
        }}
      >
        <AdminDashboardContent {...props} />
      </div>
    </div>
  );
}
