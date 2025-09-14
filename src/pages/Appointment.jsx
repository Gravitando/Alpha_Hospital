import React, { useState, useEffect } from "react";
import "./Appointment.css";
import heroVideo from "../assets/n1.mp4";

const Appointment = () => {

  const [currentStep, setCurrentStep] = useState(1);
  const [doctors, setAllDoctors] = useState({});
  const [loadingDoctors, setLoading] = useState(true);
  const [errorDoctors, setError] = useState(null);
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    gender: "",
    appointmentType: "",
    department: "",
    doctor: "",
    preferredDate: "",
    preferredTime: "",
    reason: "",
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  //array & Static Data
  const departments = [
    { id: "cardiology", name: "Cardiology", icon: "❤️" },
    { id: "neurology", name: "Neurology", icon: "🧠" },
    { id: "orthopedics", name: "Orthopedics", icon: "🦴" },
    { id: "pediatrics", name: "Pediatrics", icon: "👶" },
    { id: "dermatology", name: "Dermatology", icon: "🩺" },
    { id: "ophthalmology", name: "Ophthalmology", icon: "👁️" },
    { id: "psychiatry", name: "Psychiatry", icon: "🧘" },
    { id: "emergency", name: "Emergency Medicine", icon: "🚑" },
    { id: "internal", name: "Internal Medicine", icon: "🏥" },
  ];
  const timeSlots = [
    "09:00 AM",
    "09:30 AM",
    "10:00 AM",
    "10:30 AM",
    "11:00 AM",
    "11:30 AM",
    "02:00 PM",
    "02:30 PM",
    "03:00 PM",
    "03:30 PM",
    "04:00 PM",
    "04:30 PM",
  ];
  const appointmentTypes = [
    { id: "consultation", name: "General Consultation", icon: "👨‍⚕️" },
    { id: "followup", name: "Follow-up Visit", icon: "📋" },
    { id: "checkup", name: "Routine Check-up", icon: "🩺" },
    { id: "emergency", name: "Emergency Consultation", icon: "🚨" },
    { id: "specialist", name: "Specialist Consultation", icon: "🔬" },
  ];

  // Fetching Doctors
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await fetch("http://localhost:8080/doctor");
        if (!res.ok) throw new Error("Failed to fetch doctors");
        const data = await res.json();
        setAllDoctors(
          data.reduce((acc, doc) => {
            if (!(doc.specialty in acc)) {
              acc[doc.specialty.toLowerCase()] = [];
            }
            acc[doc.specialty.toLowerCase()].push(doc);
            return acc;
          }, {})
        );
      } catch (err) {
        console.log(err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  
  //Form Logic & Handlers//
  //Input Change Handler
  const handleInputChange = (e) => {
    const { name, value } = e.target;
      // const {name}=e.target.name;    // another way of destructuring
      // const {value}=e.target.value;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: "",
      }));
    }
  };


  // Validation
  const validateStep = (step) => {
    const newErrors = {};
    if (step === 1) {
      if (!formData.firstName.trim())
        newErrors.firstName = "First name is required";
      if (!formData.lastName.trim())
        newErrors.lastName = "Last name is required";
      if (!formData.email.trim()) newErrors.email = "Email is required";
      else if (!/\S+@\S+\.\S+/.test(formData.email))
        newErrors.email = "Email is invalid";
      if (!formData.phone.trim()) newErrors.phone = "Phone number is required";
      if (!formData.dateOfBirth)
        newErrors.dateOfBirth = "Date of birth is required";
      if (!formData.gender) newErrors.gender = "Gender is required";
    }
    if (step === 2) {
      if (!formData.appointmentType)
        newErrors.appointmentType = "Appointment type is required";
      if (!formData.department) newErrors.department = "Department is required";
      if (!formData.doctor) newErrors.doctor = "Doctor selection is required";
      if (!formData.preferredDate)
        newErrors.preferredDate = "Preferred date is required";
      if (!formData.preferredTime)
        newErrors.preferredTime = "Preferred time is required";
      if (!formData.reason.trim())
        newErrors.reason = "Reason for visit is required";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };


    //Navigation
  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
    }
  };
  const prevStep = () => {
    setCurrentStep((prev) => prev - 1);
  };



  // Form Submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateStep(currentStep)) return;
    setIsSubmitting(true);

    try {
      const payload = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phone: formData.phone,
        dateOfBirth: formData.dateOfBirth,
        gender: formData.gender,
        appointmentType: formData.appointmentType,
        department: formData.department,
        doctorId: formData.doctor,
        preferredDate: formData.preferredDate,
        preferredTime: formData.preferredTime,
        reason: formData.reason,
      };

      const response = await fetch("http://localhost:8080/api/appointments", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        alert(
          "Appointment booked successfully! You will receive a confirmation email shortly."
        );
        setCurrentStep(1);
        setFormData({
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          dateOfBirth: "",
          gender: "",
          appointmentType: "",
          department: "",
          doctor: "",
          preferredDate: "",
          preferredTime: "",
          reason: "",
        });
      } else {
        const errorData = await response.json();
        alert(`Booking failed: ${errorData.message || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("An error occurred. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };


    //Helper Functions  
  const getMinDate = () => {
    const today = new Date();
    today.setDate(today.getDate() + 1);
    return today.toISOString().split("T")[0];
  };
  const getMaxDate = () => {
    const maxDate = new Date();
    maxDate.setDate(maxDate.getDate() + 90);
    return maxDate.toISOString().split("T")[0];
  };


    //JSX (UI)
    //user actually sees
  return (
    <div className="appointment-container">
      {/* Hero Section */}
      <section className="appointment-hero">
        <video className="hero-video" autoPlay muted loop playsInline>
          <source src={heroVideo} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="hero-overlay"></div>
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">Book Your Appointment</h1>
            <p className="hero-description">
              Schedule your visit with our expert medical professionals. We're
              here to provide you with the best healthcare services at your
              convenience.
            </p>
          </div>
        </div>
      </section>


      {/* Progress Indicator */}
      <section className="progress-section">
        <div className="container">
          <div className="progress-indicator">
            <div
              className={`progress-step ${currentStep >= 1 ? "active" : ""} ${
                currentStep > 1 ? "completed" : ""
              }`}
            >
              <div className="step-number">1</div>
              <div className="step-label">Personal Info</div>
            </div>
            <div className="progress-line"></div>
            <div
              className={`progress-step ${currentStep >= 2 ? "active" : ""} ${
                currentStep > 2 ? "completed" : ""
              }`}
            >
              <div className="step-number">2</div>
              <div className="step-label">Appointment Details</div>
            </div>
            <div className="progress-line"></div>
            <div
              className={`progress-step ${currentStep >= 3 ? "active" : ""} ${
                currentStep > 3 ? "completed" : ""
              }`}
            >
              <div className="step-number">3</div>
              <div className="step-label">Review & Confirm</div>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Form */}
      <section className="form-section">
        <div className="container">
          <div className="form-container">
            <form onSubmit={handleSubmit} className="appointment-form">

              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div className="form-step">
                  <div className="step-header">
                    <h2 className="step-title">Personal Information</h2>
                    <p className="step-description">
                      Please provide your personal details for the appointment
                    </p>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={`form-input ${
                          errors.firstName ? "error" : ""
                        }`}
                        placeholder="Enter your first name"
                      />
                      {errors.firstName && (
                        <span className="error-message">
                          {errors.firstName}
                        </span>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName} 
                        onChange={handleInputChange}
                        className={`form-input ${
                          errors.lastName ? "error" : ""
                        }`}
                        placeholder="Enter your last name"
                      />
                      {errors.lastName && (
                        <span className="error-message">{errors.lastName}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`form-input ${errors.email ? "error" : ""}`}
                        placeholder="Enter your email address"
                      />
                      {errors.email && (
                        <span className="error-message">{errors.email}</span>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`form-input ${errors.phone ? "error" : ""}`}
                        placeholder="Enter your phone number"
                      />
                      {errors.phone && (
                        <span className="error-message">{errors.phone}</span>
                      )}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Date of Birth *</label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        className={`form-input ${
                          errors.dateOfBirth ? "error" : ""
                        }`}
                      />
                      {errors.dateOfBirth && (
                        <span className="error-message">
                          {errors.dateOfBirth}
                        </span>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Gender *</label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        className={`form-input ${errors.gender ? "error" : ""}`}
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                        <option value="prefer-not-to-say">
                          Prefer not to say
                        </option>
                      </select>
                      {errors.gender && (
                        <span className="error-message">{errors.gender}</span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 2: Appointment Details */}
              {currentStep === 2 && (
                <div className="form-step">
                  <div className="step-header">
                    <h2 className="step-title">Appointment Details</h2>
                    <p className="step-description">
                      Select your preferred appointment type, doctor, and
                      schedule
                    </p>
                  </div>

                  <div className="form-grid">
                    <div className="form-group full-width">
                      <label className="form-label">Appointment Type *</label>
                      <div className="appointment-types">
                        {appointmentTypes.map((type) => (
                          <div
                            key={type.id}
                            className={`appointment-type-card ${
                              formData.appointmentType === type.id
                                ? "selected"
                                : ""
                            }`}
                            onClick={() =>
                              handleInputChange({
                                target: {
                                  name: "appointmentType",
                                  value: type.id,
                                },
                              })
                            }
                          >
                            <div className="type-icon">{type.icon}</div>
                            <div className="type-name">{type.name}</div>
                          </div>
                        ))}
                      </div>
                      {errors.appointmentType && (
                        <span className="error-message">
                          {errors.appointmentType}
                        </span>
                      )}
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label">Department *</label>
                      <div className="departments-grid">
                        {departments.map((dept) => (
                          <div
                            key={dept.id}
                            className={`department-card ${
                              formData.department === dept.id ? "selected" : ""
                            }`}
                            onClick={() => {
                              handleInputChange({
                                target: { name: "department", value: dept.id },
                              });
                              handleInputChange({
                                target: { name: "doctor", value: "" },
                              });
                            }}
                          >
                            <div className="dept-icon">{dept.icon}</div>
                            <div className="dept-name">{dept.name}</div>
                          </div>
                        ))}
                      </div>
                      {errors.department && (
                        <span className="error-message">
                          {errors.department}
                        </span>
                      )}
                    </div>

                    {formData.department && (
                      <div className="form-group full-width">
                        <label className="form-label">Select Doctor *</label>
                        <div className="doctors-list">
                          {doctors[formData.department]?.map((doctor) => (
                            <div
                              key={doctor.id}
                              className={`doctor-option ${
                                formData.doctor === doctor.id ? "selected" : ""
                              }`}
                              onClick={() =>
                                handleInputChange({
                                  target: { name: "doctor", value: doctor.id },
                                })
                              }
                            >
                              <div className="doctor-info">
                                <div className="doctor-name">{doctor.name}</div>
                                <div className="doctor-availability">
                                  Available: {doctor.availability}
                                </div>
                              </div>
                              <div className="doctor-fee">{doctor.fee}</div>
                            </div>
                          ))}
                        </div>
                        {errors.doctor && (
                          <span className="error-message">{errors.doctor}</span>
                        )}
                      </div>
                    )}

                    <div className="form-group">
                      <label className="form-label">Preferred Date *</label>
                      <input
                        type="date"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleInputChange}
                        className={`form-input ${
                          errors.preferredDate ? "error" : ""
                        }`}
                        min={getMinDate()}
                        max={getMaxDate()}
                      />
                      {errors.preferredDate && (
                        <span className="error-message">
                          {errors.preferredDate}
                        </span>
                      )}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Preferred Time *</label>
                      <select
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                        className={`form-input ${
                          errors.preferredTime ? "error" : ""
                        }`}
                      >
                        <option value="">Select Time</option>
                        {timeSlots.map((time) => (
                          <option key={time} value={time}>
                            {time}
                          </option>
                        ))}
                      </select>
                      {errors.preferredTime && (
                        <span className="error-message">
                          {errors.preferredTime}
                        </span>
                      )}
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label">Reason for Visit *</label>
                      <textarea
                        name="reason"
                        value={formData.reason}
                        onChange={handleInputChange}
                        className={`form-input ${errors.reason ? "error" : ""}`}
                        placeholder="Please describe the reason for your visit"
                        rows="3"
                      />
                      {errors.reason && (
                        <span className="error-message">{errors.reason}</span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* Step 3: Review & Confirm */}
              {currentStep === 3 && (
                <div className="form-step">
                  <div className="step-header">
                    <h2 className="step-title">
                      Review & Additional Information
                    </h2>
                    <p className="step-description">
                      Review your appointment details and provide additional
                      medical information
                    </p>
                  </div>

                  {/* Appointment Summary */}
                  <div className="appointment-summary">
                    <h3 className="summary-title">Appointment Summary</h3>
                    <div className="summary-grid">
                      <div className="summary-item">
                        <span className="summary-label">Patient:</span>
                        <span className="summary-value">
                          {formData.firstName} {formData.lastName}
                        </span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Email:</span>
                        <span className="summary-value">{formData.email}</span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Phone:</span>
                        <span className="summary-value">{formData.phone}</span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Department:</span>
                        <span className="summary-value">
                          {
                            departments.find(
                              (d) => d.id === formData.department
                            )?.name
                          }
                        </span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Doctor:</span>
                        <span className="summary-value">
                          {
                            doctors[formData.department]?.find(
                              (d) => d.id === formData.doctor
                            )?.name
                          }
                        </span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Date & Time:</span>
                        <span className="summary-value">
                          {formData.preferredDate} at {formData.preferredTime}
                        </span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Appointment Type:</span>
                        <span className="summary-value">
                          {
                            appointmentTypes.find(
                              (t) => t.id === formData.appointmentType
                            )?.name
                          }
                        </span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Consultation Fee:</span>
                        <span className="summary-value">
                          {
                            doctors[formData.department]?.find(
                              (d) => d.id === formData.doctor
                            )?.fee
                          }
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Additional Medical Information */}
                  <div className="form-grid"></div>
                  <div className="terms-section">
                    <div className="terms-checkbox">
                      <input type="checkbox" id="terms" required />
                      <label htmlFor="terms">
                        I agree to the{" "}
                        <a href="#" className="terms-link">
                          Terms and Conditions
                        </a>{" "}
                        and
                        <a href="#" className="terms-link">
                          {" "}
                          Privacy Policy
                        </a>
                      </label>
                    </div>
                    <div className="terms-checkbox">
                      <input type="checkbox" id="consent" required />
                      <label htmlFor="consent">
                        I consent to the collection and use of my personal and
                        medical information for appointment scheduling and
                        healthcare purposes
                      </label>
                    </div>
                  </div>
                </div>
              )}


              {/* Form Navigation */}
              <div className="form-navigation">
                {currentStep > 1 && (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="btn btn-secondary"
                  >
                    ← Previous
                  </button>
                )}
                <div className="nav-spacer"></div>
                {currentStep < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="btn btn-primary"
                  >
                    Next →
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Booking..." : "Book Appointment 📅"}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Appointment;
