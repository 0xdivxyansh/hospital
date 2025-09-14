import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import PatientRegistration from "./PatientRegistration";
import QueueView from "./QueueView";
import DoctorPortal from "./DoctorPortal";
import AdminDashboard from "./AdminDashboard";
import hm from "./hm";

function App() {
  const [patients, setPatients] = useState([]);
  const [doctors] = useState([
    { doctorId: "D101", availabilityStatus: "Available" },
    { doctorId: "D102", availabilityStatus: "Available" }
  ]);

  const addPatient = (patient) => {
    let doctorId = patients.length % 2 === 0 ? "D101" : "D102";
    setPatients([...patients, { ...patient, doctorId, status: "waiting" }]);
  };

  return (
    <Router>
      <Navbar />
      <div className="container mt-4">
        <Routes>
          <Route path="/register" element={<PatientRegistration onRegister={addPatient} />} />
          <Route path="/queue" element={<QueueView patients={patients} />} />
          <Route path="/queue-manager" element={<hm />} />  {/* New integrated page */}
          <Route path="/doctor" element={<DoctorPortal doctors={doctors} patients={patients} />} />
          <Route path="/admin" element={<AdminDashboard patients={patients} doctors={doctors} />} />
          <Route path="/" element={<AdminDashboard patients={patients} doctors={doctors} />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
