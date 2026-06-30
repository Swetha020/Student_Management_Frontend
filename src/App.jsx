import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import "./App.css";
import StudentView from "./features/students/StudentView";
import { StudentForm } from "./features/students/StudentForm";
import { StudentDetail } from "./features/students/StudentDetail";
import { ClassView } from "./features/classes/ClassView";
import { SchoolView } from "./features/schools/SchoolView";
import { ToastContainer, Zoom } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <>
      <Router>
        <div>
          <nav className="navbar navbar-expand-lg bg-body-tertiary p-3">
            <div class="container-fluid">
              <a class="navbar-brand pe-4 fs-4" href="#">
                Student Management System
              </a>
              <button
                class="navbar-toggler"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarNav"
                aria-controls="navbarNav"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span class="navbar-toggler-icon"></span>
              </button>
              <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav">
                  <li class="nav-item px-4 mx-2 border rounded">
                    <Link className="nav-link" to="/">
                      Students
                    </Link>
                  </li>
                  <li class="nav-item px-4 mx-2 border rounded">
                    <Link className="nav-link" to="/classes">
                      Classes
                    </Link>
                  </li>
                  <li class="nav-item px-4 mx-2 border rounded">
                    <Link className="nav-link" to="/schools">
                      School
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </div>
        <div className="app-body">
          <Routes>
            <Route path="/" element={<StudentView />} />
            <Route path="/student-form" element={<StudentForm />} />
            <Route path="/student-form/:studentId" element={<StudentForm />} />
            <Route path="/student/:studentId" element={<StudentDetail />} />
            <Route path="/classes" element={<ClassView />} />
            <Route path="/schools" element={<SchoolView />} />
          </Routes>
        </div>
        <ToastContainer
          position="top-center"
          autoClose={3000}
          hideProgressBar={false}
          newestOnTop
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Zoom}
        />
      </Router>
    </>
  );
}

export default App;
