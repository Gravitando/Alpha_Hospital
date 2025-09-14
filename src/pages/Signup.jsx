import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Signup.css";

const Signup = () => {
  const navigate = useNavigate();
  const videoRef = useRef(null);

  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [message, setMessage] = useState("");
  // Adjust video playback speed on component mount
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.7; // Adjust this value (e.g., 1.0 is normal speed)
    }
  }, []);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Submit form data to backend
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:8080/users/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setMessage("Signup successful! You can now log in.");
        setFormData({ username: "", email: "", password: "" }); // reset form
      } else {
        const errorText = await response.text();
        setMessage("Signup failed: " + errorText);
      }
    } catch (error) {
      setMessage("Signup failed: " + error.message);
    }
  };

  return (
    <div className="signup">
      {/* Video Background */}
      <video
        className="signup-video"
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        src="src/assets/signup2.mp4"
        type="video/mp4"
      ></video>

      <h2>Signup</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="username"
          placeholder="Username"
          value={formData.username}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Sign Up</button>
      </form>

      {message && <p>{message}</p>}
      <button onClick={() => navigate("/login")}>Go to Login</button>
    </div>
  );
};

export default Signup;
