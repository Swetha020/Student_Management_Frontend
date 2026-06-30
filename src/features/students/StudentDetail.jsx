import { useSelector, useDispatch } from "react-redux";
import { Link, useParams, useNavigate } from "react-router-dom";
import { deleteStudentAsync } from "./studentSlice";
import { toast } from "react-toastify";

export const StudentDetail = () => {
  const { studentId } = useParams();
  const { students, status, error } = useSelector((state) => state.students);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const student = students.find((student) => student._id === studentId);
  // console.log(student);

  const handleDelete = (studentId) => {
    dispatch(deleteStudentAsync(studentId)).then((response) => {
      // console.log(response);
      toast.success("Student Data Deleted");

      if (response.type === "students/deleteStudent/fulfilled") {
        navigate("/");
      }
    });
  };

  if (!student) {
    return <p>Student not found...</p>;
  }

  return (
    <div>
      <h1 className="mb-3">Student Detail</h1>
      <div className="card shadow">
        <div className="card-body my-2">
          <h2 className="mb-2">{student.name}</h2>
          <hr />
          <p>
            <strong>Age:</strong> {student.age}
          </p>
          <p>
            <strong>Grade:</strong> {student.grade}
          </p>
          <p>
            <strong>Attendance:</strong> {student.attendance ?? "-"}
          </p>
          <p>
            <strong>Marks:</strong> {student.marks ?? "-"}
          </p>
          <div className="d-flex gap-2 mt-3">
            <Link to={`/student-form/${student._id}`} className="app-btn">
              Edit Details
            </Link>
            <button
              onClick={() => handleDelete(student._id)}
              className="btn btn-danger"
            >
              Delete
            </button>
          </div>
        </div>{" "}
      </div>{" "}
    </div>
  );
};
