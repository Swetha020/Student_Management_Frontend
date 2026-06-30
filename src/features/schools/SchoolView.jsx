import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { updateSchoolStats, setTopStudent } from "./schoolSlice";
export const SchoolView = () => {
  const { students, status, error } = useSelector((state) => state.students);
  const dispatch = useDispatch();

  useEffect(() => {
    if (students.length === 0) return;
    const totalStudents = students.length;
    const averageAttendance =
      students.reduce((acc, curr) => acc + curr.attendance, 0) / totalStudents;
    const averageMarks =
      students.reduce((acc, curr) => acc + curr.marks, 0) / totalStudents;
    const topStudent = students.reduce((acc, curr) =>
      curr.marks > acc.marks ? curr : acc,
    );

    dispatch(
      updateSchoolStats({
        totalStudents,
        averageAttendance,
        averageMarks,
      }),
    );

    dispatch(setTopStudent(topStudent));
  }, [students, dispatch]);

  const { schoolStatistics, topStudent } = useSelector(
    (state) => state.schools,
  );

  return (
    <>
      <h1 className="mb-3">School View</h1>
      <div className="card shadow mb-3">
        <div className="card-body py-3">
          <div className="row g-3">
            <div className="col-md-6 col-12">
              <div className="p-2 border rounded">
                <strong>Total Students</strong>
                <div>{schoolStatistics.totalStudents}</div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-2 border rounded">
                <strong>Average Attendance</strong>
                <div>{schoolStatistics.averageAttendance.toFixed(2)}</div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-2 border rounded">
                <strong>Average Marks</strong>
                <div>{schoolStatistics.averageMarks.toFixed(2)}</div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="p-2 border rounded">
                <strong>Top Student</strong>
                <div>{topStudent?.name}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
