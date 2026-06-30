import { createSlice } from "@reduxjs/toolkit";

export const schoolSlice = createSlice({
  name: "schools",
  initialState: {
    schoolStatistics: {
      totalStudents: 0,
      averageAttendance: 0,
      averageMarks: 0,
    },
    topStudent: null,
  },
  reducers: {
    updateSchoolStats: (state, action) => {
      state.schoolStatistics = action.payload;
    },
    setTopStudent: (state, action) => {
      state.topStudent = action.payload;
    },
  },
});

export const { updateSchoolStats, setTopStudent } = schoolSlice.actions;

export default schoolSlice.reducer;
