import React, { useState } from "react";
import "./Home.css";
import Navbar from "../components/Navbar";


const Home = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const [selectedDepartment, setSelectedDepartment] = useState(
    "Aurumcare Departments"
  );
  const [departmentDetails, setDepartmentDetails] = useState(
    "At Aurumcare, our departments are designed to provide world-class medical services backed by cutting-edge technology and expert professionals. Each department is equipped with state-of-the-art facilities, ensuring precision, comfort, and excellence in patient care. We are committed to offering personalized treatments, fostering a compassionate environment, and delivering healthcare solutions that meet global standards. Whether it’s preventive care, diagnostics, or complex treatments, our departments strive to set benchmarks in quality and innovation for a healthier tomorrow"
  );
  const [backgroundImage, setBackgroundImage] = useState(
    "src/assets/pic16.jpg"
  );

  const departmentsInfo = {
    "Dental Sciences": {
      description: `The Dental Sciences department offers comprehensive care in oral health, including preventive and restorative treatments. Our team of experienced dental professionals ensures your oral health is in the best hands, combining modern technology with personalized care.
      
      Key sections include Preventive Dentistry for routine check-ups, cleanings, and fluoride treatments, as well as Restorative Dentistry, which includes cavity fillings, crowns, and bridges. Orthodontics focuses on braces and aligners for teeth straightening, while Cosmetic Dentistry covers teeth whitening, veneers, and smile makeovers.
      
      For more advanced needs, Oral Surgery handles wisdom tooth extractions, dental implants, and other surgical procedures to restore oral functionality and aesthetics.`,
      image: "src/assets/dep19.jpg",
    },
    "Renal Medicine": {
      description: `Our Renal Medicine department specializes in kidney care, dialysis, and transplantation services. The team provides tailored treatments supported by advanced diagnostic techniques to meet individual patient needs.
      
      The department includes Chronic Kidney Disease (CKD) Management for regular monitoring and Dialysis Services offering both hemodialysis and peritoneal dialysis. Renal Transplantation provides pre- and post-transplant care to ensure the best outcomes, supported by Hypertension Clinics that manage kidney-related high blood pressure.
      
      In addition, the Nephrology Diagnostics unit performs kidney biopsies, ultrasounds, and lab tests, providing a strong foundation for effective treatment plans.`,
      image: "src/assets/dep17.jpg",
    },
    "Orthopedics and Joint Replacement": {
      description: `The Orthopedics and Joint Replacement department provides specialized care for bone and joint disorders, including surgical interventions and comprehensive rehabilitation. Patients benefit from state-of-the-art facilities and skilled expertise for improved mobility and quality of life.
      
      Key services include Joint Replacement surgeries, such as total hip, knee, and shoulder replacements. Sports Medicine focuses on injuries like ligament tears, while Spine Care offers both surgical and non-surgical solutions for spinal disorders. Arthroscopy procedures use minimally invasive techniques for joint care.
      
      Pediatric Orthopedics addresses congenital and developmental bone conditions in children, ensuring tailored care for the youngest patients.`,
      image: "src/assets/dep4.jpg",
    },
    "Paediatrics and Neonatology": {
      description: `Our Paediatrics and Neonatology department provides specialized care for children, from birth through adolescence. With a focus on nurturing growth and development, we combine compassion with medical excellence to meet every child's needs.
      
      The department includes General Pediatrics for vaccinations, routine check-ups, and growth monitoring. The Neonatal Intensive Care Unit (NICU) provides life-saving care for premature and critically ill newborns. Pediatric Cardiology focuses on heart conditions in children, while Developmental Clinics support early diagnosis and management of developmental delays.
      
      For common and chronic childhood illnesses, expert teams provide comprehensive treatment plans to ensure overall well-being and recovery.`,
      image: "src/assets/dep7.jpg",
    },
    Surgery: {
      description: `Our Surgery department is equipped to handle a wide range of surgical procedures, from minor surgeries to complex operations. Our experienced surgeons ensure that every procedure is carried out with precision and care, using the latest techniques.
      
      The department specializes in General Surgery, including appendectomies, hernia repairs, and gastrointestinal surgeries. Laparoscopic Surgery is offered for minimally invasive procedures, ensuring quicker recovery times. Oncologic Surgery provides expertise in managing cancer through surgical interventions.
      
      For emergencies, the Trauma Surgery unit performs life-saving procedures for accident and injury cases, while Reconstructive Surgery focuses on restoring functionality and appearance.`,
      image: "src/assets/dep8.jpg",
    },
    Cardiology: {
      description: `The Cardiology department offers comprehensive services for heart conditions, combining advanced diagnostics, cutting-edge treatments, and expert surgical interventions. Our focus is on improving heart health and preventing complications.
      
      Non-Invasive Cardiology provides ECG, echocardiography, and stress tests for early detection of heart issues. Interventional Cardiology includes procedures like angioplasty and stent placements. Electrophysiology focuses on diagnosing and treating arrhythmias, while Cardiac Surgery covers bypass surgery, valve replacements, and congenital heart defect repairs.
      
      For chronic heart conditions, Heart Failure Clinics offer long-term management plans to enhance quality of life and prevent hospitalizations.`,
      image: "src/assets/dep10.jpg",
    },
    "Respiratory Medicine": {
      description: `We specialize in the diagnosis and treatment of respiratory diseases, offering advanced care for conditions like asthma, COPD, and sleep disorders. The Respiratory Medicine department ensures better breathing and overall lung health.
      
      Key services include Pulmonary Function Testing, such as spirometry and other diagnostics, and Asthma Clinics for personalized management plans. Sleep Medicine addresses disorders like sleep apnea, while Bronchoscopy is available for diagnostic and therapeutic procedures.
      
      For chronic conditions like COPD, comprehensive management programs ensure effective treatment and support for improved quality of life.`,
      image: "src/assets/dep11.jpg",
    },
    Urology: {
      description: `The Urology department provides specialized care for urinary tract issues and male reproductive health. With state-of-the-art technology and skilled expertise, we ensure accurate diagnosis and effective treatment.
      
      Services include Kidney Stone Management with lithotripsy and surgical removal, as well as Prostate Care for benign and malignant conditions. Pediatric Urology focuses on congenital and acquired urinary tract issues in children, while Andrology offers solutions for male fertility and reproductive health.
      
      For cancer care, the Uro-Oncology unit provides expert management of cancers affecting the urinary tract and male reproductive organs.`,
      image: "src/assets/dep12.jpg",
    },
    "Internal Medicine": {
      description: `Our Internal Medicine department provides comprehensive care for diseases affecting internal organs. With a focus on holistic treatment, the department combines expertise with personalized attention to patient needs.
      
      Chronic Disease Management covers diabetes, hypertension, and thyroid disorders, while Infectious Diseases specialists diagnose and treat bacterial, viral, and parasitic infections. Preventive Medicine emphasizes health check-ups and vaccinations, ensuring early detection and prevention.
      
      Additional services include Geriatric Care for elderly patients and Rheumatology for autoimmune and joint disorders, offering a broad range of medical care under one roof.`,
      image: "src/assets/dep13.jpg",
    },
    "Gynecology & Obstetrics": {
      description: `The Gynecology & Obstetrics department provides a wide range of services for women's health, from prenatal care to advanced gynecological surgery. With a patient-first approach, we ensure the best outcomes at every stage of life.
      
      Prenatal Care includes routine check-ups, ultrasounds, and high-risk pregnancy management. Gynecological Surgery covers procedures like hysterectomies and laparoscopic surgeries. Fertility Clinics offer assisted reproductive technologies and counseling for families seeking conception support.
      
      Additionally, Menopause Clinics help manage symptoms and ensure long-term health, while Cancer Screening programs focus on early detection through Pap smears and mammograms.`,
      image: "src/assets/dep20.jpg",
    },
    "Wellness Center": {
      description: `Our Wellness Center promotes holistic health, offering services aimed at improving overall well-being and preventing illness. The center provides a range of programs to enhance physical and mental health.
      
      Health and Wellness Programs include yoga, meditation, and stress management techniques. Preventive Health Packages feature regular health screenings and diagnostic services, while Diet and Nutrition Counseling provides personalized plans for healthy living.
      
      Physical Therapy focuses on rehabilitation and pain management, and Lifestyle Clinics offer support for smoking cessation, weight management, and other lifestyle improvements.`,
      image: "src/assets/dep18.jpg",
    },
  };

  const features = [
    {
      title: "24/7 Medical Care",
      description:
        "Round-the-clock emergency services and medical care available whenever you need it. Our dedicated team is always ready to help with immediate response.",
      image:
        "https://media.istockphoto.com/id/2170467850/photo/smiling-senior-woman-with-caregiver-making-heart-shape.jpg?s=612x612&w=0&k=20&c=3_Meuxw7Bqoe2yfn3cT83Lz4zQShofhykxCzIBP8OAQ=",
    },
    {
      title: "Expert Doctors",
      description:
        "Our team of highly qualified and experienced doctors are specialists in their fields, ensuring you receive the best possible care with personalized treatment plans.",
      image:
        "https://media.istockphoto.com/id/1256105847/photo/group-of-medical-staff-smiling-at-the-hospital.jpg?s=612x612&w=0&k=20&c=Wd1NJPHDqmjJkQ9rU7Sa6xEu6m1TNGdEa0vLk9salGw=",
    },
    {
      title: "Easy Online Booking",
      description:
        "Book your appointments online with ease. Choose your preferred doctor, time slot, and manage your healthcare schedule conveniently from anywhere.",
      image:
        "https://media.istockphoto.com/id/1316409961/photo/man-books-his-vacation-online-with-his-smartphone.jpg?s=612x612&w=0&k=20&c=Rxsiw5PPEfF0tt95U_SbZCpz72Qy4vkjlrv9mQs9o9Q=",
    },
    {
      title: "Secure Health Records",
      description:
        "Your health data is encrypted and safely stored, ensuring only you and your doctor can access it.",
      image:
        "https://media.istockphoto.com/id/2194835685/photo/medic-expert-provides-the-files-with-medical-records-to-female-patient.jpg?s=612x612&w=0&k=20&c=Z7LkPM0eTv0UO9Hxcji3CyffnPlfnVOUL3_5fJp2WDI=",
    },
  ];

  const services = [
    {
      title: "Emergency Care",
      description: "24/7 emergency medical services with rapid response team",
      image:
        "https://media.istockphoto.com/id/2203831498/photo/teamwork-in-healthcare-diverse-medical-professionals-providing-patient-care.jpg?s=612x612&w=0&k=20&c=5SRdW3-G3P7HhnAY8Yz_WMZjz30p9wLURbHiUC2hMGU=",
      color: "service-emergency",
    },
    {
      title: "Cardiology",
      description:
        "Advanced heart care with state-of-the-art cardiac facilities",
      image:
        "https://media.istockphoto.com/id/1359314170/photo/heart-attack-and-heart-disease-3d-illustration.jpg?s=612x612&w=0&k=20&c=K5Y-yzsfs7a7CyuAw-B222EMkT04iRmiEWzhIqF0U9E=",
      color: "service-cardiology",
    },
    {
      title: "Neurology",
      description: "Comprehensive brain and nervous system treatment",
      image:
        "https://media.istockphoto.com/id/2162367310/photo/neuron-system-disease.jpg?s=612x612&w=0&k=20&c=0YI_A6QxGvKqB41jX4P4rG2YjHRF_1EmMMLCzXs0uFk=",
      color: "service-neurology",
    },
    {
      title: "Orthopedics",
      description: "Bone, joint, and muscle care with modern techniques",
      image:
        "https://media.istockphoto.com/id/2166767181/photo/regenerative-medicine.jpg?s=612x612&w=0&k=20&c=5MvQsf46G_PBs56xGSecbuhsX-t6M-EANIeA4dLbcnU=",
      color: "service-orthopedics",
    },
    {
      title: "Ophthalmology",
      description: "Complete eye care services and vision correction",
      image:
        "https://media.istockphoto.com/id/1138789413/photo/open-your-eyes-to-whats-in-front-of-you.jpg?s=612x612&w=0&k=20&c=BSvwoZscB6ztHQFaPPJTIlDijETxwX5qlWYirURZYbU=",
      color: "service-ophthalmology",
    },
    {
      title: "Radiology",
      description: "Advanced imaging and diagnostic services",
      image:
        "https://media.istockphoto.com/id/1937349524/photo/ai-medical-bot-diagnosing-breast-cancer-mammogram.jpg?s=612x612&w=0&k=20&c=GV2qaXLpi8Psz_NUCSPh233OiPCIEOxJCDpuAU3uYtc=",
      color: "service-radiology",
    },
    {
      title: "Pediatrics",
      description:
        "Comprehensive healthcare for infants, children, and adolescents to ensure healthy growth.",
      image:
        "https://media.istockphoto.com/id/2154658720/photo/mother-measuring-the-body-temperature-of-her-baby-using-contactless-electronic-digital.jpg?s=612x612&w=0&k=20&c=_2Uh4kQkQf4tFtMcDN-zr1YlnQ8qrhuEHNzSR-6OF7A=",
      color: "service-pediatrics",
    },
    {
      title: "Dermatology",
      description:
        "Advanced skin care treatments, from acne solutions to cosmetic dermatology and skin surgery.",
      image:
        "https://media.istockphoto.com/id/1920066101/photo/photodynamic-therapy-cosmetic-face-mask-the-girl-is-wearing-a-mask-health-and-beauty.jpg?s=612x612&w=0&k=20&c=lxnqls7ayuUj3Ut2gG68j-Ar09PEKCLnwmVq7kfQUSc=",
      color: "service-dermatology",
    },
    {
      title: "Dentistry",
      description:
        "Complete oral healthcare including preventive care, cosmetic dentistry, and surgical procedures.",
      image:
        "https://media.istockphoto.com/id/1347616555/photo/healthy-teeth-teeth-treatment-3d-rendering.jpg?s=612x612&w=0&k=20&c=ujkYIiPAdOaq5zmmFJsj_c6OZSwMYYT2VH_FH6Zs9mU=",
      color: "service-dentistry",
    },
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Patient",
      content:
        "The care I received at MediCare was exceptional. The doctors were knowledgeable and the staff was incredibly supportive throughout my treatment.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=150&h=150&fit=crop&crop=face",
    },
    {
      name: "Michael Chen",
      role: "Patient",
      content:
        "From emergency care to follow-up appointments, everything was handled professionally. I'm grateful for the excellent medical care I received.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    },
    {
      name: "Emily Davis",
      role: "Patient",
      content:
        "The online booking system made scheduling so easy, and the doctors took time to explain everything clearly. Highly recommend MediCare Hospital.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face",
    },
  ];

  const newsItems = [
    {
      title: "New Cardiac Surgery Wing Opens",
      date: "December 15, 2024",
      excerpt:
        "State-of-the-art cardiac surgery facilities now available with advanced robotic surgery capabilities.",
      image:
        "https://media.istockphoto.com/id/2174278933/photo/healthcare-professionals-engaged-in-a-complex-surgical-operation.jpg?s=612x612&w=0&k=20&c=Y4EtJJjAXpsxFUW5aHsdRf0G1jugamOtaM_yrRiKP78=",
    },
    {
      title: "Free Health Screening Camp",
      date: "December 10, 2024",
      excerpt:
        "Join us for a comprehensive health screening camp this weekend. Early detection saves lives.",
      image:
        "https://media.istockphoto.com/id/1395923303/photo/healthcare-worker-giving-medical-help-to-young-female-refugee-and-little-boy.jpg?s=612x612&w=0&k=20&c=k4B6d1sbdeF9AR9FUF-eBTSr2WJcgxNcwZ1zkYdKKPY=",
    },
    {
      title: "Award for Excellence in Patient Care",
      date: "December 5, 2024",
      excerpt:
        "MediCare Hospital receives prestigious award for outstanding patient care and medical excellence.",
      image:
        "https://media.istockphoto.com/id/1499165966/photo/still-life-photography-old-things-of-stethoscope-trophy-and-books-against-art-dark-background.jpg?s=612x612&w=0&k=20&c=BOm9psEQLNukU0wVlbj1nunLp0w7xjQ8vZAwvJIUgMQ=",
    },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const renderStars = (rating) => {
    return "★".repeat(rating);
  };

  const showDepartmentDetails = (departmentName) => {
    if (departmentsInfo[departmentName]) {
      setSelectedDepartment(departmentName);
      setDepartmentDetails(departmentsInfo[departmentName].description);
      setBackgroundImage(departmentsInfo[departmentName].image);
    }
  };

  return (
    <div className="home-container">
      {/* Header */}
      <section className="newhero-section">
        <video
          className="newhero-video"
          autoPlay
          muted
          loop
          playsInline
          src="src/assets/b1.mp4"
          type="video/mp4"
        ></video>
        <div className="newhero-overlay">
          <div className="newhero-container">
            <div className="newhero-text">
              <h1 className="newhero-title">
                Providing <span className="highlight">Best</span> <br />
                Medical Care
              </h1>
              <p className="newhero-subtitle">
                Your health is our top priority. Our expert medical team ensures
                the highest standards of cleanliness and patient care every day.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="section features">
        <div className="container">
          {/* Header */}
          <div className="section-header">
            <div className="section-badge">Why Choose Us</div>
            <h2 className="section-title">Excellence in Healthcare</h2>
            <p className="section-description1">
              We provide comprehensive healthcare services with a commitment to
              excellence, compassion, and cutting-edge medical technology that
              puts patients first.
            </p>
          </div>

          {/* Features Grid */}
          <div className="features-grid">
            {features.map((feature, index) => (
              <div
                key={index}
                className="feature-card"
                style={{
                  backgroundImage: `url(${feature.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Overlay */}
                <div className="overlay">
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="section services">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Our Services</div>
            <h2 className="section-title">Comprehensive Medical Services</h2>
            <p className="section-description">
              From emergency care to specialized treatments, we offer a full
              range of medical services to meet all your healthcare needs.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <div
                key={index}
                className={`service-card ${service.color}`}
                style={{
                  backgroundImage: `url(${service.image})`,
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                {/* Overlay to make text readable */}
                <div
                  className="overlay"
                  style={{
                    background: "rgba(0,0,0,0.5)",
                    padding: "20px",
                    borderRadius: "12px",
                    color: "white", // 👈 force text to white
                  }}
                >
                  <h3 className="service-title" style={{ color: "white" }}>
                    {service.title}
                  </h3>
                  <p className="service-description" style={{ color: "white" }}>
                    {service.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="section testimonials">
        <div className="container">
          <div className="section-header">
            <div className="section-badge1">Patient Stories</div>
            <h2 className="section-title1">What Our Patients Say</h2>
            <p className="section-description">
              Real experiences from real patients who have received exceptional
              care at MediCare Hospital.
            </p>
          </div>
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-rating">
                  <span className="stars">
                    {renderStars(testimonial.rating)}
                  </span>
                </div>
                <p className="testimonial-content">"{testimonial.content}"</p>
                <div className="testimonial-author">
                  <img
                    src={testimonial.image || "https://via.placeholder.com/60"}
                    alt={testimonial.name}
                    className="testimonial-avatar"
                  />
                  <div>
                    <p className="testimonial-name">{testimonial.name}</p>
                    <p className="testimonial-role">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* News Section */}
      <section className="section news">
        <div className="container">
          <div className="section-header">
            <div className="section-badge">Latest News</div>
            <h2 className="section-title">Hospital News & Updates</h2>
            <p className="section-description">
              Stay informed about the latest developments, services, and
              achievements at MediCare Hospital.
            </p>
          </div>
          <div className="news-grid">
            {newsItems.map((item, index) => (
              <div key={index} className="news-card">
                <div className="news-image">
                  <img
                    src={item.image || "https://via.placeholder.com/400x250"}
                    alt={item.title}
                  />
                </div>
                <div className="news-content">
                  <p className="news-date">{item.date}</p>
                  <h3 className="news-title">{item.title}</h3>
                  <p className="news-excerpt">{item.excerpt}</p>
                  <a href="#" className="news-link">
                    Read More <span className="arrow">→</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="section about-section" id="about">
        <div className="container">
          <div className="about-content">
            <div className="about-text">
              <h2 className="section-title">About MediCare Plus</h2>
              <p className="about-description">
                With over 25 years of excellence in healthcare, MediCare Plus
                has been at the forefront of medical innovation and patient
                care. Our state-of-the-art facility combines advanced technology
                with compassionate care to provide the best possible outcomes
                for our patients.
              </p>
              <div className="about-features">
                <div className="about-feature">
                  <span className="feature-check">✓</span>
                  <span>ISO 9001:2015 Certified</span>
                </div>
                <div className="about-feature">
                  <span className="feature-check">✓</span>
                  <span>NABH Accredited Hospital</span>
                </div>
                <div className="about-feature">
                  <span className="feature-check">✓</span>
                  <span>24/7 Emergency Services</span>
                </div>
                <div className="about-feature">
                  <span className="feature-check">✓</span>
                  <span>Advanced Medical Technology</span>
                </div>
              </div>
              <button className="btn-primary about-btn">
                Learn More About Us
              </button>
            </div>
            <div className="about-video">
              <video className="video-player" autoPlay muted loop controls>
                <source src="/src/assets/hi.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Departments section */}
      <div
        className="departments-section"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      >
        <div className="container">
          <div className="departments-list">
            <h2>OUR DEPARTMENTS</h2>
            <ul>
              {Object.keys(departmentsInfo).map((department) => (
                <li
                  key={department}
                  onClick={() => showDepartmentDetails(department)}
                  className={selectedDepartment === department ? "active" : ""}
                >
                  {department}
                </li>
              ))}
            </ul>
          </div>
          {/* Right side department details */}
          <div className="department-details">
            <h2>{selectedDepartment}</h2>
            <p>{departmentDetails}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
