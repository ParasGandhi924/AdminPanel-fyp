
import React, { useState } from "react";
import LoginPage from "./components/LoginPage";
import AdminPanel from "./components/AdminPanel";
import AuthPage from "./components/AuthPage";
import ExamPage from "./components/ExamPage";
import StudentPage from "./components/StudentPage";


function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("admin"); // admin, auth, exam, student


  // Not logged in → show login page
  
  if (!isLoggedIn) {
    return <LoginPage onLogin={() => setIsLoggedIn(true)} />;
  }

  // Logged in → show pages based on activePage
  if (activePage === "admin") {
    return (
      <AdminPanel
        onShowAuth={() => setActivePage("auth")}
        onShowExam={() => setActivePage("exam")}
        onShowStudent={() => setActivePage("student")}
      />

      
    );
  }

  if (activePage === "auth") {
    return <AuthPage onBack={() => setActivePage("admin")} />;
  }

  if (activePage === "exam") {
    return <ExamPage onBack={() => setActivePage("admin")} />;
  }

  if (activePage === "student") {
    return <StudentPage onBack={() => setActivePage("admin")} />;
  }

  // Fallback (should not occur)
  return <h1>Page not found</h1>;

}

export default App;
