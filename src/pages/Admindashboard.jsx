import React, { useEffect, useState } from "react";
import axios from "axios";
import "./AdminDashboard.css";

const AdminDashboard = () => {
  const [doctors, setDoctors] = useState([]);
  const [doctorForm, setDoctorForm] = useState({
    name: "",
    specialty: "",
    subspecialty: "",
    experience: "",
    consultationFee: "",
    photoUrl: ""
  });

  const [editingDoctorId, setEditingDoctorId] = useState(null);
  // Fetch all doctors
  const fetchDoctors = async () => {
    try {
      const res = await axios.get("http://localhost:8080/doctor");
      setDoctors(res.data);
    } catch (err) {
      console.error("Error fetching doctors:", err);
    }
  };
    //Load Doctors on Page Mount
  useEffect(() => {
    fetchDoctors();
  }, []);

  // Handle add/update doctor
  const handleDoctorSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingDoctorId) {
        await axios.put(`http://localhost:8080/doctor/${editingDoctorId}`, doctorForm);
      } else {
        await axios.post("http://localhost:8080/doctor", doctorForm);
      }
          // Reset form to empty strings (never null)
      setDoctorForm({
        name: "",
        specialty: "",
        subspecialty: "",
        experience: "",
        consultationFee: "",
        photoUrl: ""
      });
      setEditingDoctorId(null);
      fetchDoctors();
    } catch (err) {
      console.error(err);
    }
  };

  // Handle delete doctor
  const handleDeleteDoctor = async (id) => {
    if (!window.confirm("Are you sure?")) return;
    try {
      await axios.delete(`http://localhost:8080/doctor/${id}`);
      fetchDoctors();
    } catch (err) {
      console.error(err);
    }
  };

  // Edit doctor
  const handleEditDoctor = (doctor) => {
    setEditingDoctorId(doctor.id);
    // Ensure all fields are strings to avoid uncontrolled warning
    setDoctorForm({
      name: doctor.name || "",
      specialty: doctor.specialty || "",
      subspecialty: doctor.subspecialty || "",
      experience: doctor.experience || "",
      consultationFee: doctor.consultationFee || "",
      photoUrl: doctor.photoUrl || ""
    });
  };

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>

    {/*UI- Add & Edit Doctor Form */}
      <section>
        <h2>{editingDoctorId ? "Update Doctor" : "Add New Doctor"}</h2>
        <form onSubmit={handleDoctorSubmit} className="course-form">
          <input
            type="text"
            placeholder="Name"
            value={doctorForm.name}
            onChange={e => setDoctorForm({ ...doctorForm, name: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Specialty"
            value={doctorForm.specialty}
            onChange={e => setDoctorForm({ ...doctorForm, specialty: e.target.value })}
            required
          />
          <input
            type="text"
            placeholder="Subspecialty"
            value={doctorForm.subspecialty}
            onChange={e => setDoctorForm({ ...doctorForm, subspecialty: e.target.value })}
          />
          <input
            type="text"
            placeholder="Experience"
            value={doctorForm.experience}
            onChange={e => setDoctorForm({ ...doctorForm, experience: e.target.value })}
          />
          <input
            type="number"
            placeholder="Consultation Fee"
            value={doctorForm.consultationFee}
            onChange={e => setDoctorForm({ ...doctorForm, consultationFee: e.target.value })}
          />
          <input
            type="text"
            placeholder="Photo URL"
            value={doctorForm.photoUrl}
            onChange={e => setDoctorForm({ ...doctorForm, photoUrl: e.target.value })}
          />
          <button type="submit">{editingDoctorId ? "Update Doctor" : "Add Doctor"}</button>
          {editingDoctorId && (
            <button
              type="button"
              onClick={() => {
                setEditingDoctorId(null);
                setDoctorForm({
                  name: "",
                  specialty: "",
                  subspecialty: "",
                  experience: "",
                  consultationFee: "",
                  photoUrl: ""
                });
              }}
            >
              Cancel Update
            </button>
          )}
        </form>
      </section>

      {/*UI- Doctor List */}
      <section>
        <table className="course-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Specialty</th>
              <th>Subspecialty</th>
              <th>Experience</th>
              <th>Fee</th>
              <th>Photo</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.length > 0 ? (
              doctors.map((d, index) => (
                <tr key={d.id || index}>
                  <td>{d.name}</td>
                  <td>{d.specialty}</td>
                  <td>{d.subspecialty}</td>
                  <td>{d.experience}</td>
                  <td>${d.consultationFee}</td>
                  <td>{d.photoUrl ? <img src={d.photoUrl} width="50" alt={d.name} /> : "No Photo"}</td>
                  <td>
                    <button onClick={() => handleEditDoctor(d)}>Edit</button>
                    <button onClick={() => handleDeleteDoctor(d.id)}>Delete</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7">No doctors found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default AdminDashboard;
