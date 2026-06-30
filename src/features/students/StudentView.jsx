import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchStudents } from "./studentSlice";
import { StudentList } from "./StudentList";
import { Link } from "react-router-dom";

export default function StudentView() {
  const dispatch = useDispatch();
  const { students, status, error } = useSelector((state) => state.students);

  useEffect(() => {
    dispatch(fetchStudents());
  }, []);
  return (
    <div>
      {status === "loading" && <p>Loading...</p>}{" "}
      {error && <p>Error: {error}</p>}
      <h1>Student View</h1>
      <div className="btn-holder">
        <Link to="/student-form" className="app-btn">
          Add Student
        </Link>
      </div>
      <div>
        <StudentList students={students} />
      </div>
    </div>
  );
}
