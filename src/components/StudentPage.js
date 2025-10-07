import React, { useState, useEffect } from "react";
import '../styles/StudentPage.css'


// Dummy student data
const studentsData = [
  { roll: 101, name: "Akash", exam: "Maths", status: "Passed" },
  { roll: 102, name: "Priya", exam: "Science", status: "Failed" },
  { roll: 103, name: "Ravi", exam: "English", status: "Passed" },
  { roll: 104, name: "Neha", exam: "Maths", status: "Passed" },
  { roll: 105, name: "Amit", exam: "Science", status: "Failed" },
  { roll: 106, name: "Sneha", exam: "English", status: "Passed" },
  { roll: 107, name: "Karan", exam: "Maths", status: "Passed" },
  { roll: 108, name: "Anjali", exam: "Science", status: "Failed" },
  { roll: 109, name: "Vikas", exam: "English", status: "Passed" },
  { roll: 110, name: "Meera", exam: "Maths", status: "Passed" },
  { roll: 111, name: "Rohit", exam: "Science", status: "Passed" },
  { roll: 112, name: "Simran", exam: "English", status: "Failed" },
];

function StudentPage({ onBack }) {
  const [students, setStudents] = useState([...studentsData]);
  const [currentPage, setCurrentPage] = useState(1);
  const [query, setQuery] = useState("");

  const rowsPerPage = 5;

  // Filter data based on search query
  const filtered = studentsData.filter(
    s =>
      s.name.toLowerCase().includes(query.toLowerCase()) ||
      s.roll.toString().includes(query)
  );

  const pageCount = Math.ceil(filtered.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentData = filtered.slice(startIndex, startIndex + rowsPerPage);

  useEffect(() => {
    setCurrentPage(1);
  }, [query]);

  return (
    <div className="container">
      <h2>Student Information</h2>

      <input
        type="text"
        id="searchBar"
        placeholder="Search by name or roll no..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      <table>
        <thead>
          <tr>
            <th>Roll No.</th>
            <th>Name</th>
            <th>Exam</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {currentData.map(student => (
            <tr key={student.roll}>
              <td>{student.roll}</td>
              <td>{student.name}</td>
              <td>{student.exam}</td>
              <td>{student.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination */}
      <div className="pagination">
        <button
          onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
          disabled={currentPage === 1}
        >
          ⬅
        </button>

        {Array.from({ length: pageCount }, (_, i) => (
          <button
            key={i}
            className={currentPage === i + 1 ? "active" : ""}
            onClick={() => setCurrentPage(i + 1)}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage(prev => Math.min(prev + 1, pageCount))}
          disabled={currentPage === pageCount}
        >
          ➡
        </button>
      </div>

      <button id="backBtn" className="btn" onClick={onBack}>
        Back to Admin Panel
      </button>
    </div>
  );
}

export default StudentPage;
