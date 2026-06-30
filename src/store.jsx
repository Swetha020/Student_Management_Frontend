import { configureStore } from "@reduxjs/toolkit";
import { studentSlice } from "./features/students/studentSlice";
import { schoolSlice } from "./features/schools/schoolSlice";

export default configureStore({
  reducer: { students: studentSlice.reducer, schools: schoolSlice.reducer },
});
