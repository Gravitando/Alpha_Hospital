import React, { useState } from 'react'
import './About.css'
import heroVideo from "../assets/b7.mp4";



const About = () => {
  const [activeTab, setActiveTab] = useState('mission')

  const milestones = [
    { year: "1999", event: "MediCare Hospital Founded", description: "Started with a vision to provide quality healthcare to the community" },
    { year: "2003", event: "First Major Expansion", description: "Added 100 more beds and specialized departments" },
    { year: "2007", event: "JCI Accreditation Received", description: "Achieved international standards for patient care and safety" },
    { year: "2012", event: "Cardiac Surgery Center Opens", description: "State-of-the-art cardiac care facility with advanced technology" },
    { year: "2016", event: "50,000th Patient Milestone", description: "Celebrated treating our 50,000th patient with excellence" },
    { year: "2019", event: "Digital Health Initiative", description: "Launched telemedicine and digital health services" },
    { year: "2022", event: "Research Center Established", description: "Opened dedicated medical research and clinical trials facility" },
    { year: "2024", event: "AI Integration Program", description: "Implemented AI-powered diagnostics and treatment planning" },
  ]

  const leadership = [
    {
      name: "Dr. Robert Anderson",
      role: "Chief Executive Officer",
      specialization: "Healthcare Administration",
      experience: "25+ years",
      image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=300&h=300&fit=crop&crop=face",
      description: "Visionary leader with extensive experience in healthcare management and strategic planning. Led the hospital's transformation into a leading medical institution.",
      education: "MBA Healthcare Management, Harvard Business School",
      achievements: ["Healthcare Leadership Award 2023", "Digital Innovation Pioneer", "Community Service Excellence"]
    },
    {
      name: "Dr. Sarah Mitchell",
      role: "Chief Medical Officer",
      specialization: "Cardiology",
      experience: "20+ years",
      image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=300&h=300&fit=crop&crop=face",
      description: "Leading cardiovascular surgeon with expertise in minimally invasive procedures. Oversees all medical operations and quality standards.",
      education: "MD from Harvard Medical School, Fellowship at Mayo Clinic",
      achievements: ["Best Cardiologist 2023", "Published 50+ Research Papers", "Medical Excellence Award"]
    },
    {
      name: "Dr. James Rodriguez",
      role: "Director of Emergency Medicine",
      specialization: "Emergency Medicine",
      experience: "15+ years",
      image: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=300&h=300&fit=crop&crop=face",
      description: "Expert in trauma care and emergency medical services. Leads our 24/7 emergency department with exceptional patient outcomes.",
      education: "MD from Johns Hopkins University, Emergency Medicine Residency",
      achievements: ["Trauma Care Excellence", "Emergency Response Innovation", "Life Saving Awards"]
    },
    {
      name: "Dr. Emily Chen",
      role: "Head of Pediatrics",
      specialization: "Pediatric Medicine",
      experience: "18+ years",
      image: "https://images.unsplash.com/photo-1594824475317-29bb4b8b2b99?w=300&h=300&fit=crop&crop=face",
      description: "Renowned pediatrician specializing in children's health and development. Known for her compassionate approach with young patients.",
      education: "MD from Stanford Medical School, Pediatric Fellowship",
      achievements: ["Pediatric Excellence Award", "Children's Health Advocate", "Research Innovation"]
    },
    {
      name: "Michael Thompson",
      role: "Chief Financial Officer",
      specialization: "Healthcare Finance",
      experience: "22+ years",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
      description: "Financial strategist ensuring sustainable growth while maintaining affordable healthcare access for all patients.",
      education: "CPA, MBA Finance from Wharton School",
      achievements: ["Financial Excellence Award", "Cost Management Innovation", "Healthcare Affordability Champion"]
    },
    {
      name: "Lisa Park",
      role: "Director of Nursing",
      specialization: "Nursing Administration",
      experience: "16+ years",
      image: "https://images.unsplash.com/photo-1527613426441-4da17471b66d?w=300&h=300&fit=crop&crop=face",
      description: "Dedicated nursing leader ensuring the highest standards of patient care and nursing excellence throughout the hospital.",
      education: "MSN Nursing Administration, BSN from Johns Hopkins",
      achievements: ["Nursing Excellence Award", "Patient Care Innovation", "Staff Development Leader"]
    }
  ]

  const values = [
    {
      title: "Compassionate Care",
      description: "We treat every patient with empathy, respect, and dignity, ensuring comfort and support throughout their healing journey.",
      icon: "❤️",
      color: "value-compassion"
    },
    {
      title: "Medical Excellence",
      description: "We maintain the highest standards of medical practice through continuous learning, innovation, and evidence-based care.",
      icon: "🏆",
      color: "value-excellence"
    },
    {
      title: "Patient Safety",
      description: "Safety is our top priority, with rigorous protocols, quality measures, and continuous monitoring to protect our patients.",
      icon: "🛡️",
      color: "value-safety"
    },
    {
      title: "Integrity",
      description: "We operate with transparency, honesty, and ethical practices in all our interactions with patients, families, and colleagues.",
      icon: "✨",
      color: "value-integrity"
    },
    {
      title: "Innovation",
      description: "We embrace cutting-edge technology and innovative approaches to improve patient outcomes and healthcare delivery.",
      icon: "🔬",
      color: "value-innovation"
    },
    {
      title: "Community Focus",
      description: "We are committed to serving our community's health needs and improving the overall wellbeing of those we serve.",
      icon: "🤝",
      color: "value-community"
    }
  ]

  const achievements = [
    { title: "JCI Accredited Hospital", description: "International standards for patient care and safety", icon: "🏅" },
    { title: "Top 100 Hospitals in Region", description: "Recognized for excellence in healthcare delivery", icon: "🏆" },
    { title: "Patient Safety Excellence Award", description: "Outstanding commitment to patient safety protocols", icon: "🛡️" },
    { title: "Best Cardiac Care Center 2023", description: "Leading cardiovascular treatment facility", icon: "❤️" },
    { title: "Green Hospital Certification", description: "Environmentally sustainable healthcare practices", icon: "🌱" },
    { title: "Digital Health Innovation Award", description: "Pioneer in healthcare technology integration", icon: "💻" },
    { title: "Community Service Excellence", description: "Outstanding contribution to community health", icon: "🤝" },
    { title: "Medical Research Recognition", description: "Advancing medical knowledge through research", icon: "🔬" }
  ]

  const facilities = [
    {
      name: "Emergency Department",
      description: "24/7 emergency care with advanced trauma facilities",
      features: ["24/7 Operation", "Trauma Center Level II", "Advanced Life Support", "Helicopter Landing Pad"],
      icon: "🚑"
    },
    {
      name: "Cardiac Surgery Center",
      description: "State-of-the-art cardiac care and surgery facilities",
      features: ["Robotic Surgery", "Catheterization Lab", "Cardiac ICU", "Rehabilitation Center"],
      icon: "❤️"
    },
    {
      name: "Diagnostic Imaging",
      description: "Advanced imaging technology for accurate diagnosis",
      features: ["MRI & CT Scanners", "Digital X-Ray", "Ultrasound", "Nuclear Medicine"],
      icon: "📱"
    },
    {
      name: "Surgical Suites",
      description: "Modern operating rooms with latest technology",
      features: ["12 Operating Rooms", "Minimally Invasive Surgery", "Robotic Surgery", "Hybrid OR"],
      icon: "🏥"
    },
    {
      name: "Laboratory Services",
      description: "Comprehensive diagnostic and pathology services",
      features: ["24/7 Lab Services", "Molecular Diagnostics", "Pathology", "Blood Bank"],
      icon: "🔬"
    },
    {
      name: "Rehabilitation Center",
      description: "Complete rehabilitation and physical therapy services",
      features: ["Physical Therapy", "Occupational Therapy", "Speech Therapy", "Cardiac Rehab"],
      icon: "💪"
    }
  ]

  const stats = [
    { number: "25+", label: "Years of Service", icon: "📅" },
    { number: "500+", label: "Beds Available", icon: "🛏️" },
    { number: "200+", label: "Medical Staff", icon: "👨‍⚕️" },
    { number: "50,000+", label: "Patients Treated", icon: "👥" },
    { number: "15", label: "Departments", icon: "🏢" },
    { number: "24/7", label: "Emergency Care", icon: "🚨" }
  ]

  return (
    <div className="about-container">     

      
     {/* Hero Section */}
<section className="about-hero">
  {/* Background Video */}
<video 
  className="hero-video" 
  autoPlay 
  muted 
  loop 
  playsInline
  src={heroVideo}
  type="video/mp4"
/>


  {/* Overlay to darken video for better text contrast */}
  <div className="hero-overlay"></div>

  <div className="container">
    <div className="hero-content">
      <h1 className="hero-title">
        Caring for Your Health
        <span className="hero-title-accent"> Since 1999</span>
      </h1>
      <p className="hero-description">
        For over 25 years, MediCare Hospital has been a beacon of hope and healing in our community. 
        We combine cutting-edge medical technology with compassionate care to provide exceptional 
        healthcare services to patients and their families.
      </p>
      
    </div>
  </div>
</section>




      

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-number">{stat.number}</div>
                <div className="stat-label">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission, Vision, Values Tabs */}
      <section className="mission-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Foundation</h2>
            <p className="section-description">
              The principles and values that guide everything we do
            </p>
          </div>

          <div className="tabs-container">
            <div className="tabs-nav">
              <button 
                className={`tab-btn ${activeTab === 'mission' ? 'active' : ''}`}
                onClick={() => setActiveTab('mission')}
              >
                🎯 Our Mission
              </button>
              <button 
                className={`tab-btn ${activeTab === 'vision' ? 'active' : ''}`}
                onClick={() => setActiveTab('vision')}
              >
                👁️ Our Vision
              </button>
              <button 
                className={`tab-btn ${activeTab === 'values' ? 'active' : ''}`}
                onClick={() => setActiveTab('values')}
              >
                ⭐ Our Values
              </button>
            </div>

            <div className="tabs-content">
              {activeTab === 'mission' && (
                <div className="tab-panel">
                  <div className="tab-icon">🎯</div>
                  <h3>Our Mission</h3>
                  <p>
                    To provide exceptional, compassionate healthcare services that improve the quality of life 
                    for our patients and community through innovative medical practices, advanced technology, 
                    and dedicated care. We strive to be the healthcare provider of choice by delivering 
                    personalized, evidence-based medical care with dignity and respect.
                  </p>
                </div>
              )}

              {activeTab === 'vision' && (
                <div className="tab-panel">
                  <div className="tab-icon">👁️</div>
                  <h3>Our Vision</h3>
                  <p>
                    To be the leading healthcare provider in the region, recognized for excellence in patient care, 
                    medical innovation, and community health improvement. We envision a future where every person 
                    has access to world-class healthcare services, and where our hospital serves as a model for 
                    healthcare excellence, compassion, and innovation.
                  </p>
                </div>
              )}

              {activeTab === 'values' && (
                <div className="tab-panel">
                  <div className="values-grid">
                    {values.map((value, index) => (
                      <div key={index} className={`value-card ${value.color}`}>
                        <div className="value-icon">{value.icon}</div>
                        <h4>{value.title}</h4>
                        <p>{value.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="timeline-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Journey</h2>
            <p className="section-description">
              25+ years of excellence in healthcare - key milestones in our history
            </p>
          </div>

          <div className="timeline">
            {milestones.map((milestone, index) => (
              <div key={index} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3 className="timeline-event">{milestone.event}</h3>
                  <p className="timeline-description">{milestone.description}</p>
                </div>
                <div className="timeline-dot"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="leadership-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Leadership Team</h2>
            <p className="section-description">
              Meet our experienced leaders who guide our mission of healthcare excellence
            </p>
          </div>

          <div className="leadership-grid">
            {leadership.map((leader, index) => (
              <div key={index} className="leader-card">
                <div className="leader-image">
                  <img src={leader.image || "/placeholder.svg"} alt={leader.name} />
                </div>
                <div className="leader-info">
                  <h3 className="leader-name">{leader.name}</h3>
                  <div className="leader-role">{leader.role}</div>
                  <div className="leader-specialty">{leader.specialization}</div>
                  <div className="leader-experience">{leader.experience}</div>
                  <p className="leader-description">{leader.description}</p>
                  <div className="leader-education">
                    <strong>Education:</strong> {leader.education}
                  </div>
                  <div className="leader-achievements">
                    <strong>Key Achievements:</strong>
                    <ul>
                      {leader.achievements.map((achievement, idx) => (
                        <li key={idx}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="facilities-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Our Facilities</h2>
            <p className="section-description">
              State-of-the-art medical facilities equipped with the latest technology
            </p>
          </div>

          <div className="facilities-grid">
            {facilities.map((facility, index) => (
              <div key={index} className="facility-card">
                <div className="facility-icon">{facility.icon}</div>
                <h3 className="facility-name">{facility.name}</h3>
                <p className="facility-description">{facility.description}</p>
                <div className="facility-features">
                  <h4>Key Features:</h4>
                  <ul>
                    {facility.features.map((feature, idx) => (
                      <li key={idx}>✓ {feature}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements Section */}
      <section className="achievements-section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Recognition & Awards</h2>
            <p className="section-description">
              We're proud of the recognition we've received for our commitment to excellence
            </p>
          </div>

          <div className="achievements-grid">
            {achievements.map((achievement, index) => (
              <div key={index} className="achievement-card">
                <div className="achievement-icon">{achievement.icon}</div>
                <h3 className="achievement-title">{achievement.title}</h3>
                <p className="achievement-description">{achievement.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

     

      
    </div>
  )
}

export default About