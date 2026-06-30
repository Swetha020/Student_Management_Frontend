import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { updateStudentAsync, addStudentAsync } from "./studentSlice";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";
import { toast } from "react-toastify";

export const StudentForm = () => {
  const dispatch = useDispatch();
  const navigation = useNavigate();

  const studentId = useParams().studentId;
  const isExistingStudent = studentId ? true : false;

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [grade, setGrade] = useState("");
  const [gender, setGender] = useState("");
  const [attendance, setAttendance] = useState("");
  const [marks, setMarks] = useState("");

  const { students, status, error } = useSelector((state) => state.students);
  const student = students.find((student) => student._id === studentId);

  useEffect(() => {
    if (isExistingStudent && student) {
      setName(student.name);
      setAge(student.age);
      setGrade(student.grade);
      setGender(student.gender);
      setAttendance(student.attendance || "");
      setMarks(student.marks || "");
    }
  }, [student, isExistingStudent]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (isExistingStudent) {
      const updatedStudent = {
        _id: studentId,
        name,
        age,
        grade,
        gender,
        attendance,
        marks,
      };
      dispatch(updateStudentAsync(updatedStudent));
      navigation("/");
      toast.success("Student Updated");
    } else {
      const newStudent = { name, age, grade, gender };
      dispatch(addStudentAsync(newStudent));
      navigation("/");
      toast.success("Student Added");
    }
  };

  return (
    <div className="card shadow p-4 form-card">
      <div className="card-body">
        <h2 className="mb-3">
          {isExistingStudent ? "Update Student" : "Add Student"}
        </h2>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="number"
              className="form-control"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
            />
          </div>
          <div className="mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Grade"
              value={grade}
              onChange={(e) => setGrade(e.target.value)}
              required
            />
          </div>
          <div className="mb-3 d-flex gap-3">
            <div className="form-check">
              <input
                type="radio"
                className="form-check-input"
                name="gender"
                checked={gender === "Male"}
                value="Male"
                onChange={(e) => setGender(e.target.value)}
                id="Male"
                required
              />

              <label htmlFor="Male" className="form-check-label">
                Male
              </label>
            </div>
            <div className="form-check">
              <input
                type="radio"
                className="form-check-input"
                name="gender"
                checked={gender === "Female"}
                value="Female"
                onChange={(e) => setGender(e.target.value)}
                id="Female"
                required
              />
              <label htmlFor="Female" className="form-check-label">
                Female
              </label>
            </div>{" "}
          </div>
          {isExistingStudent && (
            <div className="row mb-3">
              <div className="col">
                <input
                  type="text"
                  placeholder="Attendance"
                  className="form-control"
                  value={attendance}
                  onChange={(e) => setAttendance(e.target.value)}
                />
              </div>
              <div className="col">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Marks"
                  value={marks}
                  onChange={(e) => setMarks(e.target.value)}
                />
              </div>
            </div>
          )}
          <button type="submit" className="btn btn-success px-5">
            {isExistingStudent ? "Update" : "Add"}
          </button>
        </form>
      </div>
    </div>
  );
};
