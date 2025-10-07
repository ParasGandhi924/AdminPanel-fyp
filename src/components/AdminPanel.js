import React from "react";
import '../styles/AdminPanel.css'

function AdminPanel({ onShowAuth, onShowExam, onShowStudent }) {
  return (
    <div className="admin-panel">
      <h1>Admin Panel</h1>
      <div className="button-stack">
        <button className="panel-btn" onClick={onShowAuth}>
          Authenticate
        </button>
        <button className="panel-btn" onClick={onShowStudent}>
          Student Data
        </button>
        <button className="panel-btn" onClick={onShowExam}>
          Exam Data
        </button>
      </div>

      {/* Spoof Attempts Table */}
      <div className="spoof-table">
        <h2>Spoof Attempts</h2>
        <table>
          <thead>
            <tr>
              <th>Sr. No</th>
              <th>Exam Name</th>
              <th>Photo</th>
              <th>Timestamp</th>
            </tr>
          </thead>
          <tbody>
            {/* Example record */}
            <tr>
              <td>1</td>
              <td>Mid-Term Test</td>
              <td>
                <img
                  src="https://dummyimage.com/60x60/000/fff"
                  alt="Spoof Photo"
                />
              </td>
              <td>2025-09-12 14:35</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminPanel;
