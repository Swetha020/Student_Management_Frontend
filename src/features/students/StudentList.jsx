import { Link } from "react-router-dom";
export const StudentList = ({ students = [] }) => {
  return (
    <div>
      <h2>Student List</h2>
      <ul className="list-group student-list my-3">
        {students.map((student) => (
          <li key={student._id} className="list-group-item student-item p-3">
            <Link to={`/student/${student._id}`} className="student-link">
              {student.name} (Age:{student.age})
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};
