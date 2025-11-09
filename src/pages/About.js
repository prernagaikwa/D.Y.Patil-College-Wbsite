import React from "react";

export default function About() {
  const sectionStyle = {
    maxWidth: "900px",
    margin: "0 auto",
    padding: "40px 20px",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    lineHeight: 1.8,
    color: "#0b2c55",
  };

  const headingStyle = {
    fontSize: "2rem",
    fontWeight: "800",
    color: "#0059b3",
    borderBottom: "3px solid #4da6ff",
    paddingBottom: "10px",
    marginBottom: "20px",
  };

  const subheadingStyle = {
    fontSize: "1.4rem",
    fontWeight: "700",
    color: "#004080",
    marginTop: "25px",
  };

  const paragraphStyle = {
    fontSize: "1.05rem",
    textAlign: "justify",
  };

  return (
    <div style={sectionStyle}>
      <h1 style={headingStyle}>About D. Y. Patil College of Engineering, Kolhapur</h1>

      <p style={paragraphStyle}>
        D. Y. Patil College of Engineering, Kolhapur, is one of the leading
        engineering institutes under the D. Y. Patil Group, known for academic
        excellence and state-of-the-art infrastructure. Established with a vision
        to create globally competent engineers, the college offers a wide range
        of undergraduate and postgraduate programs in various disciplines of
        engineering and technology.
      </p>

      <h2 style={subheadingStyle}>🎯 Vision</h2>
      <p style={paragraphStyle}>
        To be a center of excellence in engineering education, research, and
        innovation, producing globally competitive professionals with strong
        ethical values and a commitment to sustainable development.
      </p>

      <h2 style={subheadingStyle}>🚀 Mission</h2>
      <ul style={paragraphStyle}>
        <li>To provide high-quality technical education with a strong foundation in science and engineering.</li>
        <li>To promote innovation, creativity, and research among students and faculty.</li>
        <li>To instill leadership qualities, ethics, and lifelong learning abilities.</li>
        <li>To strengthen industry-institute collaboration and encourage practical learning.</li>
      </ul>

      <h2 style={subheadingStyle}>🏫 Infrastructure</h2>
      <p style={paragraphStyle}>
        The college campus is equipped with modern classrooms, advanced laboratories,
        digital libraries, Wi-Fi connectivity, and research centers. The lush green
        environment provides an ideal atmosphere for academic and extracurricular activities.
      </p>

      <h2 style={subheadingStyle}>💡 Departments</h2>
      <ul style={paragraphStyle}>
        <li>Civil Engineering</li>
        <li>Mechanical Engineering</li>
        <li>Computer Science and Engineering</li>
        <li>Artificial Intelligence and Data Science</li>
        <li>Electronics and Telecommunication Engineering</li>
        <li>Chemical Engineering</li>
      </ul>

      <h2 style={subheadingStyle}>🏅 Academic Excellence</h2>
      <p style={paragraphStyle}>
        The college has consistently achieved excellent academic results and
        placement records. It maintains strong ties with leading industries and
        research organizations, providing students with exposure to real-world
        engineering practices and technologies.
      </p>

      <h2 style={subheadingStyle}>🎓 Placement and Training</h2>
      <p style={paragraphStyle}>
        The Training and Placement Cell plays a vital role in guiding students
        toward successful careers. Renowned companies from various sectors visit
        the campus for recruitment every year, offering attractive packages to
        deserving candidates.
      </p>

      <h2 style={subheadingStyle}>🌍 Social and Cultural Activities</h2>
      <p style={paragraphStyle}>
        The college actively encourages participation in cultural events, sports,
        and community development programs. Annual fests, technical events, and
        social initiatives ensure holistic development of students.
      </p>

      <p style={{ ...paragraphStyle, marginTop: "30px", fontWeight: "600", color: "#004d80" }}>
        📌 D. Y. Patil College of Engineering, Kolhapur, continues its legacy of
        nurturing young minds, empowering them with technical knowledge, and
        shaping them into responsible global citizens.
      </p>
    </div>
  );
}

