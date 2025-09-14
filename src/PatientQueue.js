import React from "react";

const priorityRank = { Emergency: 1, High: 2, Medium: 3, Low: 4 };

export default function PatientQueue({ patients }) {
  // Sort patients by priority then arrivalTime
  const sortedPatients = [...patients].sort((a, b) => {
    const p1 = priorityRank[a.priorityLevel] || 999;
    const p2 = priorityRank[b.priorityLevel] || 999;
    if (p1 !== p2) return p1 - p2;
    return new Date(a.arrivalTime) - new Date(b.arrivalTime);
  });

  return (
    <div className="mt-4">
      <h4>Patient Queue (Sorted by Priority & Arrival Time)</h4>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Queue No.</th>
            <th>Patient ID</th>
            <th>Priority</th>
            <th>Arrival Time</th>
            <th>Emergency</th>
            <th>Problem</th>
            <th>Status</th>
            <th>Doctor</th>
          </tr>
        </thead>
        <tbody>
          {sortedPatients.map((p, idx) => (
            <tr key={p.patientId}>
              <td>{idx + 1}</td>
              <td>{p.patientId}</td>
              <td>{p.priorityLevel}</td>
              <td>{p.arrivalTime}</td>
              <td>{p.emergencyStatus}</td>
              <td>{p.problemDescription}</td>
              <td>{p.status}</td>
              <td>{p.doctorId || "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
