import React, { useState, useEffect } from 'react'
import './Appointment.css'
import heroVideo from '../assets/n1.mp4'; // Adjust path if needed


const Appointment = () => {
const [currentStep, setCurrentStep] = useState(1)
const [doctors, setAllDoctors] = useState({hello: true});
const [loadingDoctors, setLoading] = useState(true);
const [errorDoctors, setError] = useState(null);
const [formData, setFormData] = useState({


    // Personal Information
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    dateOfBirth: '',
    gender: '',    

    // Appointment Details
    appointmentType: '',
    department: '',
    doctor: '',
    preferredDate: '',
    preferredTime: '',
    reason: '',
    specialRequests: ''
  })

  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const departments = [
    { id: 'cardiology', name: 'Cardiology', icon: '❤️' },
    { id: 'neurology', name: 'Neurology', icon: '🧠' },
    { id: 'orthopedics', name: 'Orthopedics', icon: '🦴' },
    { id: 'pediatrics', name: 'Pediatrics', icon: '👶' },
    { id: 'dermatology', name: 'Dermatology', icon: '🩺' },
    { id: 'ophthalmology', name: 'Ophthalmology', icon: '👁️' },
    { id: 'psychiatry', name: 'Psychiatry', icon: '🧘' },
    { id: 'emergency', name: 'Emergency Medicine', icon: '🚑' },
    { id: 'internal', name: 'Internal Medicine', icon: '🏥' }
  ]

  // const doctors = {
  //   cardiology: [
  //     { id: 'dr-mitchell', name: 'Dr. Sarah Mitchell', availability: 'Mon, Wed, Fri', fee: '$200' },
  //     { id: 'dr-johnson', name: 'Dr. Michael Johnson', availability: 'Tue, Thu, Sat', fee: '$180' }
  //   ],
  //   neurology: [
  //     { id: 'dr-rodriguez', name: 'Dr. Jsetsetames Rodriguez', availability: 'Tue, Thu, Sat', fee: '$180' },
  //     { id: 'dr-wilson', name: 'Dr. Amanda Wilson', availability: 'Mon, Wed, Fri', fee: '$190' }
  //   ],
  //   orthopedics: [
  //     { id: 'dr-thompson', name: 'Dr. Michael Thompson', availability: 'Mon, Wed, Fri', fee: '$220' },
  //     { id: 'dr-davis', name: 'Dr. Jennifer Davis', availability: 'Tue, Thu', fee: '$200' }
  //   ],
  //   pediatrics: [
  //     { id: 'dr-chen', name: 'Dr. Emily Chen', availability: 'Mon, Tue, Thu', fee: '$150' },
  //     { id: 'dr-brown', name: 'Dr. Lisa Brown', availability: 'Wed, Fri, Sat', fee: '$160' }
  //   ],
  //   dermatology: [
  //     { id: 'dr-park', name: 'Dr. Lisa Park', availability: 'Tue, Wed, Fri', fee: '$160' },
  //     { id: 'dr-garcia', name: 'Dr. Carlos Garcia', availability: 'Mon, Thu', fee: '$170' }
  //   ],
  //   ophthalmology: [
  //     { id: 'dr-wilson-eye', name: 'Dr. Robert Wilson', availability: 'Mon, Thu, Fri', fee: '$190' },
  //     { id: 'dr-lee', name: 'Dr. Susan Lee', availability: 'Tue, Wed', fee: '$180' }
  //   ],
  //   psychiatry: [
  //     { id: 'dr-foster', name: 'Dr. Amanda Foster', availability: 'Tue, Wed, Thu', fee: '$170' },
  //     { id: 'dr-kumar', name: 'Dr. Raj Kumar', availability: 'Mon, Fri', fee: '$160' }
  //   ],
  //   emergency: [
  //     { id: 'dr-kumar-emergency', name: 'Dr. David Kumar', availability: '24/7 Emergency', fee: '$250' }
  //   ],
  //   internal: [
  //     { id: 'dr-adams', name: 'Dr. Jennifer Adams', availability: 'Mon, Tue, Wed, Thu', fee: '$140' },
  //     { id: 'dr-white', name: 'Dr. Robert White', availability: 'Wed, Thu, Fri', fee: '$150' }
  //   ]
  // }

  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
    '02:00 PM', '02:30 PM', '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM'
  ]

  const appointmentTypes = [
    { id: 'consultation', name: 'General Consultation', icon: '👨‍⚕️' },
    { id: 'followup', name: 'Follow-up Visit', icon: '📋' },
    { id: 'checkup', name: 'Routine Check-up', icon: '🩺' },
    { id: 'emergency', name: 'Emergency Consultation', icon: '🚨' },
    { id: 'specialist', name: 'Specialist Consultation', icon: '🔬' }
  ]


  useEffect(() => {
  const fetchDoctors = async () => {
    try {
      const res = await fetch("http://localhost:8080/doctor");
      if (!res.ok) throw new Error("Failed to fetch doctors");
      const data = await res.json();
      setAllDoctors(data.reduce((acc, doc) => {
    if (!(doc.specialty in acc)) {
      acc[doc.specialty.toLowerCase()] = []
    }
    acc[doc.specialty.toLowerCase()].push(doc)
    return acc
  }, {}));
    } catch (err) {
      console.log(err)
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };
  fetchDoctors();
   }, []);










  const handleInputChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateStep = (step) => {
    const newErrors = {}

    if (step === 1) {
      if (!formData.firstName.trim()) newErrors.firstName = 'First name is required'
      if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required'
      if (!formData.email.trim()) newErrors.email = 'Email is required'
      else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid'
      if (!formData.phone.trim()) newErrors.phone = 'Phone number is required'
      if (!formData.dateOfBirth) newErrors.dateOfBirth = 'Date of birth is required'
      if (!formData.gender) newErrors.gender = 'Gender is required'
    }

    if (step === 2) {
      if (!formData.appointmentType) newErrors.appointmentType = 'Appointment type is required'
      if (!formData.department) newErrors.department = 'Department is required'
      if (!formData.doctor) newErrors.doctor = 'Doctor selection is required'
      if (!formData.preferredDate) newErrors.preferredDate = 'Preferred date is required'
      if (!formData.preferredTime) newErrors.preferredTime = 'Preferred time is required'
      if (!formData.reason.trim()) newErrors.reason = 'Reason for visit is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1)
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => prev - 1)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validateStep(currentStep)) return

    setIsSubmitting(true)
    
    // Simulate API call
    setTimeout(() => {
      alert('Appointment booked successfully! You will receive a confirmation email shortly.')
      setIsSubmitting(false)
      // Reset form or redirect
      setCurrentStep(1)
      setFormData({
        firstName: '', lastName: '', email: '', phone: '', dateOfBirth: '', gender: '',
       appointmentType: '', department: '', doctor: '', preferredDate: '', preferredTime: '', reason: '',
      })
    }, 2000)
  }

  const getMinDate = () => {
    const today = new Date()
    today.setDate(today.getDate() + 1) // Tomorrow
    return today.toISOString().split('T')[0]
  }

  const getMaxDate = () => {
    const maxDate = new Date()
    maxDate.setDate(maxDate.getDate() + 90) // 3 months from now
    return maxDate.toISOString().split('T')[0]
  }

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
        Schedule your visit with our expert medical professionals. We're here to provide you with 
        the best healthcare services at your convenience.
      </p>
    </div>
  </div>
</section>
     

      {/* Progress Indicator */}
      <section className="progress-section">
        <div className="container">
          <div className="progress-indicator">
            <div className={`progress-step ${currentStep >= 1 ? 'active' : ''} ${currentStep > 1 ? 'completed' : ''}`}>
              <div className="step-number">1</div>
              <div className="step-label">Personal Info</div>
            </div>
            <div className="progress-line"></div>
            <div className={`progress-step ${currentStep >= 2 ? 'active' : ''} ${currentStep > 2 ? 'completed' : ''}`}>
              <div className="step-number">2</div>
              <div className="step-label">Appointment Details</div>
            </div>
            <div className="progress-line"></div>
            <div className={`progress-step ${currentStep >= 3 ? 'active' : ''} ${currentStep > 3 ? 'completed' : ''}`}>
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
                    <p className="step-description">Please provide your personal details for the appointment</p>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">First Name *</label>
                      <input
                        type="text"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleInputChange}
                        className={`form-input ${errors.firstName ? 'error' : ''}`}
                        placeholder="Enter your first name"
                      />
                      {errors.firstName && <span className="error-message">{errors.firstName}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Last Name *</label>
                      <input
                        type="text"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleInputChange}
                        className={`form-input ${errors.lastName ? 'error' : ''}`}
                        placeholder="Enter your last name"
                      />
                      {errors.lastName && <span className="error-message">{errors.lastName}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`form-input ${errors.email ? 'error' : ''}`}
                        placeholder="Enter your email address"
                      />
                      {errors.email && <span className="error-message">{errors.email}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Phone Number *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`form-input ${errors.phone ? 'error' : ''}`}
                        placeholder="Enter your phone number"
                      />
                      {errors.phone && <span className="error-message">{errors.phone}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Date of Birth *</label>
                      <input
                        type="date"
                        name="dateOfBirth"
                        value={formData.dateOfBirth}
                        onChange={handleInputChange}
                        className={`form-input ${errors.dateOfBirth ? 'error' : ''}`}
                      />
                      {errors.dateOfBirth && <span className="error-message">{errors.dateOfBirth}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Gender *</label>
                      <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleInputChange}
                        className={`form-input ${errors.gender ? 'error' : ''}`}
                      >
                        <option value="">Select Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                        <option value="other">Other</option>
                        <option value="prefer-not-to-say">Prefer not to say</option>
                      </select>
                      {errors.gender && <span className="error-message">{errors.gender}</span>}
                    </div>

                    {/* <div className="form-group full-width">
                      <label className="form-label">Address</label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="Enter your full address"
                        rows="3"
                      />
                    </div> */}

                    {/* <div className="form-group">
                      <label className="form-label">Emergency Contact Name</label>
                      <input
                        type="text"
                        name="emergencyContact"
                        value={formData.emergencyContact}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="Emergency contact name"
                      />
                    </div> */}

                    {/* <div className="form-group">
                      <label className="form-label">Emergency Contact Phone</label>
                      <input
                        type="tel"
                        name="emergencyPhone"
                        value={formData.emergencyPhone}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="Emergency contact phone"
                      />
                    </div> */}
                  </div>
                </div>
              )}

              {/* Step 2: Appointment Details */}
              {currentStep === 2 && (
                <div className="form-step">
                  <div className="step-header">
                    <h2 className="step-title">Appointment Details</h2>
                    <p className="step-description">Select your preferred appointment type, doctor, and schedule</p>
                  </div>

                  <div className="form-grid">
                    <div className="form-group full-width">
                      <label className="form-label">Appointment Type *</label>
                      <div className="appointment-types">
                        {appointmentTypes.map(type => (
                          <div
                            key={type.id}
                            className={`appointment-type-card ${formData.appointmentType === type.id ? 'selected' : ''}`}
                            onClick={() => handleInputChange({ target: { name: 'appointmentType', value: type.id } })}
                          >
                            <div className="type-icon">{type.icon}</div>
                            <div className="type-name">{type.name}</div>
                          </div>
                        ))}
                      </div>
                      {errors.appointmentType && <span className="error-message">{errors.appointmentType}</span>}
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label">Department *</label>
                      <div className="departments-grid">
                        {departments.map(dept => (
                          <div
                            key={dept.id}
                            className={`department-card ${formData.department === dept.id ? 'selected' : ''}`}
                            onClick={() => {
                              handleInputChange({ target: { name: 'department', value: dept.id } })
                              handleInputChange({ target: { name: 'doctor', value: '' } }) // Reset doctor selection
                            }}
                          >
                            <div className="dept-icon">{dept.icon}</div>
                            <div className="dept-name">{dept.name}</div>
                          </div>
                        ))}
                      </div>
                      {errors.department && <span className="error-message">{errors.department}</span>}
                    </div>

                    {formData.department && (
                      <div className="form-group full-width">
                        <label className="form-label">Select Doctor *</label>
                        <div className="doctors-list">
                          {doctors[formData.department]?.map(doctor => (
                            <div
                              key={doctor.id}
                              className={`doctor-option ${formData.doctor === doctor.id ? 'selected' : ''}`}
                              onClick={() => handleInputChange({ target: { name: 'doctor', value: doctor.id } })}
                            >
                              <div className="doctor-info">
                                <div className="doctor-name">{doctor.name}</div>
                                <div className="doctor-availability">Available: {doctor.availability}</div>
                              </div>
                              <div className="doctor-fee">{doctor.fee}</div>
                            </div>
                          ))}
                        </div>
                        {errors.doctor && <span className="error-message">{errors.doctor}</span>}
                      </div>
                    )}

                    <div className="form-group">
                      <label className="form-label">Preferred Date *</label>
                      <input
                        type="date"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleInputChange}
                        className={`form-input ${errors.preferredDate ? 'error' : ''}`}
                        min={getMinDate()}
                        max={getMaxDate()}
                      />
                      {errors.preferredDate && <span className="error-message">{errors.preferredDate}</span>}
                    </div>

                    <div className="form-group">
                      <label className="form-label">Preferred Time *</label>
                      <select
                        name="preferredTime"
                        value={formData.preferredTime}
                        onChange={handleInputChange}
                        className={`form-input ${errors.preferredTime ? 'error' : ''}`}
                      >
                        <option value="">Select Time</option>
                        {timeSlots.map(time => (
                          <option key={time} value={time}>{time}</option>
                        ))}
                      </select>
                      {errors.preferredTime && <span className="error-message">{errors.preferredTime}</span>}
                    </div>

                    <div className="form-group full-width">
                      <label className="form-label">Reason for Visit *</label>
                      <textarea
                        name="reason"
                        value={formData.reason}
                        onChange={handleInputChange}
                        className={`form-input ${errors.reason ? 'error' : ''}`}
                        placeholder="Please describe the reason for your visit"
                        rows="3"
                      />
                      {errors.reason && <span className="error-message">{errors.reason}</span>}
                    </div>

                    {/* <div className="form-group full-width">
                      <label className="form-label">Current Symptoms</label>
                      <textarea
                        name="symptoms"
                        value={formData.symptoms}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="Describe any current symptoms you're experiencing"
                        rows="3"
                      />
                    </div> */}

                    {/* <div className="form-group">
                      <label className="form-label">Previous Visit</label>
                      <select
                        name="previousVisit"
                        value={formData.previousVisit}
                        onChange={handleInputChange}
                        className="form-input"
                      >
                        <option value="">Select</option>
                        <option value="yes">Yes, I've visited before</option>
                        <option value="no">No, this is my first visit</option>
                      </select>
                    </div> */}

                    {/* <div className="form-group">
                      <label className="form-label">Insurance Provider</label>
                      <input
                        type="text"
                        name="insurance"
                        value={formData.insurance}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="Enter your insurance provider"
                      />
                    </div> */}

                    {/* <div className="form-group">
                      <label className="form-label">Insurance ID</label>
                      <input
                        type="text"
                        name="insuranceId"
                        value={formData.insuranceId}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="Enter your insurance ID"
                      />
                    </div> */}
                  </div>
                </div>
              )}

              {/* Step 3: Review & Additional Information */}
              {currentStep === 3 && (
                <div className="form-step">
                  <div className="step-header">
                    <h2 className="step-title">Review & Additional Information</h2>
                    <p className="step-description">Review your appointment details and provide additional medical information</p>
                  </div>

                  {/* Appointment Summary */}
                  <div className="appointment-summary">
                    <h3 className="summary-title">Appointment Summary</h3>
                    <div className="summary-grid">
                      <div className="summary-item">
                        <span className="summary-label">Patient:</span>
                        <span className="summary-value">{formData.firstName} {formData.lastName}</span>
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
                        <span className="summary-value">{departments.find(d => d.id === formData.department)?.name}</span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Doctor:</span>
                        <span className="summary-value">
                          {doctors[formData.department]?.find(d => d.id === formData.doctor)?.name}
                        </span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Date & Time:</span>
                        <span className="summary-value">{formData.preferredDate} at {formData.preferredTime}</span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Appointment Type:</span>
                        <span className="summary-value">
                          {appointmentTypes.find(t => t.id === formData.appointmentType)?.name}
                        </span>
                      </div>
                      <div className="summary-item">
                        <span className="summary-label">Consultation Fee:</span>
                        <span className="summary-value">
                          {doctors[formData.department]?.find(d => d.id === formData.doctor)?.fee}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Additional Medical Information */}
                  
                  <div className="form-grid">
                    {/* <div className="form-group full-width">
                      <label className="form-label">Current Medications</label>
                      <textarea
                        name="medications"
                        value={formData.medications}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="List any medications you're currently taking"
                        rows="3"
                      />
                    </div> */}

                    {/* <div className="form-group full-width">
                      <label className="form-label">Allergies</label>
                      <textarea
                        name="allergies"
                        value={formData.allergies}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="List any known allergies (medications, food, environmental)"
                        rows="3"
                      />
                    </div> */}

                    {/* <div className="form-group full-width">
                      <label className="form-label">Medical History</label>
                      <textarea
                        name="medicalHistory"
                        value={formData.medicalHistory}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="Brief medical history (previous surgeries, chronic conditions, etc.)"
                        rows="4"
                      />
                    </div> */}

                    {/* <div className="form-group full-width">
                      <label className="form-label">Special Requests</label>
                      <textarea
                        name="specialRequests"
                        value={formData.specialRequests}
                        onChange={handleInputChange}
                        className="form-input"
                        placeholder="Any special accommodations or requests"
                        rows="3"
                      />
                    </div> */}
                  </div>

                  <div className="terms-section">
                    <div className="terms-checkbox">
                      <input type="checkbox" id="terms" required />
                      <label htmlFor="terms">
                        I agree to the <a href="#" className="terms-link">Terms and Conditions</a> and 
                        <a href="#" className="terms-link"> Privacy Policy</a>
                      </label>
                    </div>
                    <div className="terms-checkbox">
                      <input type="checkbox" id="consent" required />
                      <label htmlFor="consent">
                        I consent to the collection and use of my personal and medical information for appointment scheduling and healthcare purposes
                      </label>
                    </div>
                  </div>
                </div>
              )}

              {/* Form Navigation */}
              <div className="form-navigation">
                {currentStep > 1 && (
                  <button type="button" onClick={prevStep} className="btn btn-secondary">
                    ← Previous
                  </button>
                )}
                
                <div className="nav-spacer"></div>
                
                {currentStep < 3 ? (
                  <button type="button" onClick={nextStep} className="btn btn-primary">
                    Next →
                  </button>
                ) : (
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Booking...' : 'Book Appointment 📅'}
                  </button>
                )}
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Emergency Contact
      <section className="emergency-section">
        <div className="container">
          <div className="emergency-card">
            <div className="emergency-icon">🚨</div>
            <div className="emergency-content">
              <h3 className="emergency-title">Need Immediate Medical Attention?</h3>
              <p className="emergency-description">
                For medical emergencies, please call our emergency hotline or visit our emergency department directly.
              </p>
            </div>
            <div className="emergency-actions">
              <button className="btn btn-emergency">Call Emergency: (555) 911-HELP</button>
            </div>
          </div>
        </div>
      </section> */}

      {/* Footer */}
      
    </div>
  )
}

export default Appointment