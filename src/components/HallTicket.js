// import React, { useEffect, useState } from "react";
// import "../styles/HallTicket.css";

// function HallTicket() {
//   const [data, setData] = useState(null);

//   useEffect(() => {
//     // Simulated fetch (replace with real backend later)
//     const fetchedData = {
//       name: "Paras Gandhi",
//       fatherName: "Rajesh Gandhi",
//       mobile: "9876543210",
//       category: "Open",
//       address: "Pune, Maharashtra",
//       testDate: "15 Oct 2025",
//       testTime: "10:00 AM",
//       testCenter: "Zeal College, Pune",
//     };
//     setData(fetchedData);
//   }, []);

//   if (!data) return <p>Loading Hall Ticket...</p>;

//   return (
//     <div className="hallticket-container">
//       <h2>Hall Ticket</h2>
//       <div className="hallticket-card">
//         <p><strong>Name:</strong> {data.name}</p>
//         <p><strong>Father's Name:</strong> {data.fatherName}</p>
//         <p><strong>Mobile:</strong> {data.mobile}</p>
//         <p><strong>Category:</strong> {data.category}</p>
//         <p><strong>Address:</strong> {data.address}</p>
//         <p><strong>Test Date:</strong> {data.testDate}</p>
//         <p><strong>Test Time:</strong> {data.testTime}</p>
//         <p><strong>Test Center:</strong> {data.testCenter}</p>
//       </div>
//     </div>
//   );
// }

// export default HallTicket;

import React from "react";
// import "../styles/HallTicket.css";

const HallTicket = () => {
  const student = {
    name: "Akanksha Wadile",
    fathersName: "Kailas Wadile",
    mobileNumber: "1234567890",
    category: "NT-B",
    address: "xyz colony, Pune",
    photo: "akanksha photo.jpg",
    hallTicketNo: "abcd1234xyz",
    testDate: "08/10/2025",
    testDay: "Sunday",
    testTime: "10:00 AM - 1:00 PM",
    testCenter: "Blossom Public High School, Katraj, Pune, Maharashtra",
    centerPhone: "1231231231",
  };

  return (
    <div className="container">
      <div className="head">
        <h1 className="institudeName">Zeal College of Engineering</h1>
        <h2 className="hallTicket">Hall Ticket</h2>
        <h3 className="infoFurnish">(Information as furnished by the candidate)</h3>
        <hr />

        <div className="content">
          <div className="details">
            <p><strong>Name :</strong> {student.name}</p>
            <p><strong>Father name :</strong> {student.fathersName}</p>
            <p><strong>Mobile no :</strong> {student.mobileNumber}</p>
            <p><strong>Category :</strong> {student.category}</p>
            <p><strong>Address :</strong> {student.address}</p>
          </div>

          <div className="photo">
            <p id="hallticket">
              <strong>Hall Ticket No</strong><br />
              <strong id="hallticketNo">{student.hallTicketNo}</strong>
            </p>
            <img src={student.photo} alt="Student" width="100" height="120" />
          </div>
        </div>

        <div className="TwoBoxes">
          <div className="box">
            <h3 className="heading">Test Date & Time</h3>
            <p className="boxContent">{student.testDate}</p>
            <p className="boxContent">{student.testDay}</p>
            <p className="boxContent">{student.testTime}</p>
          </div>

          <div className="box">
            <h3 className="heading">Test Center</h3>
            <p className="boxContent">{student.testCenter}</p>
            <p className="boxContent">Phone No: {student.centerPhone}</p>
          </div>
        </div>

        <div className="footer">
          <p><strong>Signature of the Candidate</strong><br />(To be Signed in the presence of the Invigilator)</p>
          <img src="sign.png" alt="Signature" className="sign" />
          <div className="convener">
            <p>CONVENER</p>
            <img src="tick.png" alt="Tick Mark" />
          </div>
        </div>

        <div className="button-area">
          <button className="print-btn" onClick={() => window.print()}>Print</button>
          <button className="cancel-btn" onClick={() => window.history.back()}>Cancel</button>
        </div>
      </div>
    </div>
  );
};

export default HallTicket;

