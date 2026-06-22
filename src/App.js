import React, { useState, useEffect } from 'react';
import { PatientService } from './services/api';
import SideNav from './components/SideNav';
import PatientCard from './components/PatientCard';
import BloodPressureChart from './components/BloodPressureChart';
import RecentVisits from './components/RecentVisits';
import './App.css';

function App() {
  const [patientData, setPatientData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Debugging initial state
  console.log('App component mounted. Initial state:', { loading, error, patientData });

  useEffect(() => {
    let isMounted = true; // Flag to prevent state updates after unmount

    const fetchPatientData = async () => {
      try {
        console.log('Fetching patient data...');
        const data = await PatientService.getJessicaTaylor();
        
        if (!isMounted) return; // Don't update if component unmounted
        
        if (data) {
          console.log('Patient data received:', data);
          setPatientData(data);
        } else {
          console.warn('Patient data not found');
          setError('Patient data not found');
        }
      } catch (err) {
        console.error('Error fetching patient data:', err);
        if (isMounted) {
          setError(err.message || 'Failed to load patient data');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
          console.log('Loading complete');
        }
      }
    };

    fetchPatientData();

    return () => {
      isMounted = false; // Cleanup function
    };
  }, []);

  // Render loading state
  if (loading) {
    return (
      <div className="loading-screen">
        <div className="spinner"></div>
        <p>Loading patient data...</p>
      </div>
    );
  }

  // Render error state
  if (error) {
    return (
      <div className="error-screen">
        <h2>Error Loading Data</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  // Check if patientData exists before rendering main content
  if (!patientData) {
    return (
      <div className="error-screen">
        <h2>No Patient Data Available</h2>
        <p>Unable to load patient records.</p>
      </div>
    );
  }

  // Main render
  return (
    <div className="dashboard-container">
      <SideNav />
      <main className="main-content">
        <header className="main-header">
          <div className="search-bar">
            <input type="text" placeholder="Search..." />
            <button>🔍</button>
          </div>
          <div className="user-profile">
            <span className="notification-icon">🔔</span>
            <img 
              src="https://randomuser.me/api/portraits/women/44.jpg" 
              alt="Jessica Taylor" 
              className="profile-img" 
            />
          </div>
        </header>

        <section className="patient-overview">
          <h2>Patient Overview</h2>
          <PatientCard patient={patientData} />
        </section>

        <section className="chart-section">
          <h2>Blood Pressure History</h2>
          <div className="chart-container">
            <BloodPressureChart data={patientData.bloodPressureHistory} />
          </div>
        </section>

        <section className="visits-section">
          <h2>Recent Visits</h2>
          <RecentVisits visits={patientData.visits} />
        </section>
      </main>
    </div>
  );
}

export default App;