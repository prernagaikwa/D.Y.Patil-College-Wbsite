import React from "react";
import { Link } from "react-router-dom";

export default function Courses() {
  const tableStyle = {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  };

  const thTdStyle = {
    border: "1px solid #ccc",
    padding: "12px",
    textAlign: "center",
    fontSize: "1rem",
  };

  const headerStyle = {
    backgroundColor: "#4da6ff",
    color: "white",
    fontWeight: "bold",
  };

  const linkStyle = {
    color: "#0059b3",
    textDecoration: "none",
    fontWeight: "bold",
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ color: "#0059b3", marginBottom: "20px" }}>
        Courses Offered
      </h1>

      <table style={tableStyle}>
        <thead>
          <tr>
            <th style={{ ...thTdStyle, ...headerStyle }}>Sr. No</th>
            <th style={{ ...thTdStyle, ...headerStyle }}>Name of Course</th>
            <th style={{ ...thTdStyle, ...headerStyle }}>Intake</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={thTdStyle}>1</td>
            <td style={thTdStyle}>
              <Link to="/courses/chemical-engineering" style={linkStyle}>
                Chemical Engineering
              </Link>
            </td>
            <td style={thTdStyle}>60</td>
          </tr>

          <tr>
            <td style={thTdStyle}>2</td>
            <td style={thTdStyle}>
              <Link to="/courses/civil-engineering" style={linkStyle}>
                Civil Engineering
              </Link>
            </td>
            <td style={thTdStyle}>40</td>
          </tr>

          <tr>
            <td style={thTdStyle}>3</td>
            <td style={thTdStyle}>
              <Link to="/courses/computer-science" style={linkStyle}>
                Computer Science and Engineering
              </Link>
            </td>
            <td style={thTdStyle}>80</td>
          </tr>

          <tr>
            <td style={thTdStyle}>4</td>
            <td style={thTdStyle}>
              <Link to="/courses/ai-ml" style={linkStyle}>
                Computer Science (Artificial Intelligence & Machine Learning)
              </Link>
            </td>
            <td style={thTdStyle}>120</td>
          </tr>

          <tr>
            <td style={thTdStyle}>5</td>
            <td style={thTdStyle}>
              <Link to="/courses/electronics" style={linkStyle}>
                Electronics and Telecommunication Engineering
              </Link>
            </td>
            <td style={thTdStyle}>60</td>
          </tr>

          <tr>
            <td style={thTdStyle}>6</td>
            <td style={thTdStyle}>
              <Link to="/courses/mechanical" style={linkStyle}>
                Mechanical Engineering
              </Link>
            </td>
            <td style={thTdStyle}>100</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
