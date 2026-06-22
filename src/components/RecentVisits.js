import React from 'react';

const RecentVisits = ({ visits }) => {
  // Sort visits by date (newest first) and take the last 3
  const sortedVisits = [...visits]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 3);

  return (
    <div className="visits-container">
      {sortedVisits.map((visit, index) => {
        const visitDate = new Date(visit.date).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });

        return (
          <div key={index} className="visit-card">
            <h3>{visit.reason}</h3>
            <p><strong>Date:</strong> {visitDate}</p>
            <p><strong>Doctor:</strong> {visit.doctor}</p>
            <p><strong>Diagnosis:</strong> {visit.diagnosis}</p>
            <p><strong>Treatment:</strong> {visit.treatment}</p>
          </div>
        );
      })}
    </div>
  );
};

export default RecentVisits;