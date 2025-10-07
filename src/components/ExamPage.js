import React from "react";
import "../styles/ExamPage.css"

function ExamPage({ onBack }) {
  // Example exam data
  const exams = [
    { name: "Exam 1 2025", status: "ongoing", students: 5000, spoofs: 3 },
    { name: "Exam 2 2025", status: "completed", students: 4800, spoofs: 1 },
    { name: "Exam 3 2025", status: "upcoming", students: 2900, spoofs: 9 },
    { name: "Exam 4 2025", status: "upcoming", students: 7400, spoofs: 0 },
    { name: "Exam 5 2025", status: "upcoming", students: 3500, spoofs: 6 },
    { name: "Exam 6 2025", status: "upcoming", students: 4500, spoofs: 6 },
  ];

  return (
    <div className="exam-data">
      <h1>Exam Dashboard</h1>
      <div className="card-container">
        {exams.map((exam, index) => (
          <div className="card" key={index}>
            <div className="exam-name">{exam.name}</div>
            <div className={`status ${exam.status}`}>{exam.status}</div>
            <div className="info">Total Students: <b>{exam.students}</b></div>
            <div className="info">Spoofs: <b>{exam.spoofs}</b></div>
            <button className="btn">Know More</button>
          </div>
        ))}
      </div>
      <button id="backExamBtn" className="btn" onClick={onBack}>Back to Admin Panel</button>
    </div>
  );
}

export default ExamPage;
