import React from 'react';

const PatientCard = ({ patient }) => {
  const latestVitals = patient.vitalSigns[patient.vitalSigns.length - 1];

  return (
    <div className="patient-card">
      <div className="patient-info">
        <img 
          src="https://randomuser.me/api/portraits/women/44.jpg" 
          alt={patient.firstName + ' ' + patient.lastName} 
          className="patient-img" 
        />
        <div className="patient-details">
          <h3>{patient.firstName} {patient.lastName}</h3>
          <p>Patient ID: {patient.id}</p>
          <p>Age: {patient.age}</p>
          <p>Gender: {patient.gender}</p>
        </div>
      </div>
      <div className="patient-stats">
        <div className="stat-item">
          <h4>Blood Pressure</h4>
          <p>{latestVitals.bloodPressure.systolic}/{latestVitals.bloodPressure.diastolic}</p>
        </div>
        <div className="stat-item">
          <h4>Heart Rate</h4>
          <p>{latestVitals.heartRate}</p>
        </div>
        <div className="stat-item">
          <h4>Glucose</h4>
          <p>{latestVitals.glucose}</p>
        </div>
      </div>
    </div>
  );
};

export default PatientCard;