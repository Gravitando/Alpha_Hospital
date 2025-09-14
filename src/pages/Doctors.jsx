import "./Doctors.css";
import videoBg from "../assets/b3.mp4";
import axios from "axios";
import React, { useState, useEffect } from "react";

const Doctors = () => {
  const [selectedSpecialty, setSelectedSpecialty] = useState("All"); // moved inside component
  const [searchTerm, setSearchTerm] = useState("");
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        setLoading(true);
        const res = await axios.get("http://localhost:8080/doctor");
        setDoctors(res.data);
      } catch (err) {
        setError("Failed to fetch doctors.");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesName = doctor.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesSpecialty =
      selectedSpecialty === "All" || doctor.specialty === selectedSpecialty;
    return matchesName && matchesSpecialty;
  });

  const handleBookAppointment = (doctorName) => {
    alert(`Booking appointment with Dr. ${doctorName}`);
  };

  const specialties = [
    "All",
    "Cardiology",
    "Neurology",
    "Orthopedics",
    "Pediatrics",
    "Dermatology",
    "Ophthalmology",
    "Psychiatry",
    "Emergency Medicine",
    "Internal Medicine",
  ];

  return (
    <div className="doctors-container">
      <section className="doctors-hero">
        <video autoPlay muted loop playsInline className="background-video">
          <source src={videoBg} type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        <div className="video-overlay"></div>

        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Meet Our Expert Doctors</h1>
            <p className="hero-description">
              World-class healthcare professionals dedicated to your wellness
              and recovery.
            </p>
          </div>
        </div>
      </section>

      <section className="search-filter">
        <div className="container">
          <div className="search-filter-content">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input
                type="text"
                placeholder="     Search... "
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="search-input"
              />
            </div>

            <div className="specialty-filters">
              {specialties.map((specialty) => (
                <button
                  key={specialty}
                  className={`filter-btn ${
                    selectedSpecialty === specialty ? "active" : ""
                  }`}
                  onClick={() => setSelectedSpecialty(specialty)}
                >
                  {specialty}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <main className="main-content">
        <div className="container">
          {/* Doctors Grid */}
          <section className="doctors-section">
            {loading && <p>Loading doctors...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}
            {!loading && !error && (
              <div className="doctors-grid">
                {filteredDoctors.length === 0 ? (
                  <p>No doctors found.</p>
                ) : (
                  filteredDoctors.map((doctor) => (
                    <div key={doctor.id} className="doctor-card">
                      <div className="doctor-image-container">
                        <img
                          src={doctor.photoUrl || "/placeholder.svg"}
                          alt={doctor.name}
                          className="doctor-photo"
                        />
                      </div>
                      <div className="doctor-info">
                        <h3 className="doctor-name">{doctor.name}</h3>
                        <p className="doctor-specialty">{doctor.specialty}</p>
                        <p className="doctor-subspecialty">
                          {doctor.subspecialty}
                        </p>
                        <p className="doctor-experience">
                          Experience: {doctor.experience} years
                        </p>
                        <p className="doctor-fee">
                          Consultation Fee: Rs.{doctor.consultationFee}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </section>
        </div>
      </main>

      <section className="why-choose">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Why Choose Our Doctors?</h2>
            <p className="section-description">
              Our medical team represents the highest standards of healthcare
              excellence
            </p>
          </div>

          <div className="features-grid">
            {[...Array(4)].map((_, i) => (
              <div className="feature-item" key={i}>
                <img
                  src="src/assets/t14.jpg"
                  alt="Feature"
                  className="feature-image"
                />
                <h3>Feature Title {i + 1}</h3>
                <p>Description for feature {i + 1} goes here.</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      
    </div>
  );
};

export default Doctors;
