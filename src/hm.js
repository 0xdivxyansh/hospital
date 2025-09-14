import React, { useState } from "react";
import PatientRegistration from "./PatientRegistration";
import PatientQueue from "./PatientQueue";

export default function HospitalQueueManager() {
  const [patients, setPatients] = useState([]);

  const addPatient = (patient) => {
    // Add new patient with initial status 'waiting'
    setPatients((prev) => [...prev, patient]);
  };

  return (
    <div style={{ maxWidth: 1000, margin: "auto", padding: 20 }}>
      <PatientRegistration onRegister={addPatient} />
      <PatientQueue patients={patients} />
    </div>
  );
}
