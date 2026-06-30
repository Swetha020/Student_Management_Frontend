import { useDispatch, useSelector } from "react-redux";
import { setFilter, setSortBy } from "../students/studentSlice";

export const ClassView = () => {
  const { students, status, error, filter, sortBy } = useSelector(
    (state) => state.students,
  );
  const dispatch = useDispatch();

  const filteredStudents = students.filter((student) => {
    if (filter === "Boys") {
      return student.gender === "Male";
    } else if (filter === "Girls") {
      return student.gender === "Female";
    } else {
      return true;
    }
  });

  console.log(filteredStudents);

  const handleFilter = (filter) => {
    dispatch(setFilter(filter));
  };

  const sortedStudents = [...filteredStudents].sort((stu1, stu2) => {
    switch (sortBy) {
      case "Name":
        return stu1.name.localeCompare(stu2.name);

      case "Marks":
        return stu2.marks - stu1.marks;

      case "Attendance":
        return stu2.attendance - stu1.attendance;

      default:
        return 0;
    }
  });

  const handleSort = (sortBy) => {
    dispatch(setSortBy(sortBy));
  };

  return (
    <>
      <h1 className="mb-3">Class View</h1>
      <div className="card shadow p-3">
        <div className="card-body">
          <div className="row mb-3">
            <div className="col-12 col-md-6">
              <label htmlFor="filterSelect" className="form-label">
                Filter By Gender:
              </label>
              <select
                name="filterSelect"
                className="form-select"
                value={filter}
                onChange={(e) => handleFilter(e.target.value)}
              >
                <option value="All">All</option>
                <option value="Boys">Boys</option>
                <option value="Girls">Girls</option>
              </select>
            </div>

            <div className="col">
              <label htmlFor="sortBySelect" className="form-label">
                {" "}
                Sort By:
              </label>{" "}
              <select
                name="sortBySelect"
                className="form-select"
                value={sortBy}
                onChange={(e) => handleSort(e.target.value)}
              >
                <option value="Name">Name</option>
                <option value="Marks">Marks</option>
                <option value="Attendance">Attendance</option>
              </select>
            </div>
          </div>
          <div>
            <ul className="list-group">
              {sortedStudents.map((student) => (
                <li
                  key={student._id}
                  className="list-group-item d-flex justify-content-between align-items-center py-3"
                >
                  <div className="d-flex flex-column">
                    <strong>{student.name}</strong>
                    <small className="text-muted">{student.gender}</small>
                  </div>

                  <div className="d-flex flex-column flex-md-row gap-2 text-md-end">
                    <span className="student-marks">
                      Marks: {student.marks ?? "N/A"}
                    </span>
                    <span className="student-attendance">
                      Attendance: {student.attendance ?? "N/A"}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  );
};
