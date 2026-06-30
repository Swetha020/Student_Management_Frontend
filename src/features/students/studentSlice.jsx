import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchStudents = createAsyncThunk(
  "students/fetchStudents",
  async () => {
    const response = await axios.get("https://student-management-backend-ruby.vercel.app/students");
    console.log(response.data);
    return response.data;
  },
);

export const addStudentAsync = createAsyncThunk(
  "students/addStudent",
  async (newStudent) => {
    console.log("Added");

    const response = await axios.post(
      "https://student-management-backend-ruby.vercel.app/students",
      newStudent,
    );
    console.log("Added");
    return response.data;
  },
);

export const updateStudentAsync = createAsyncThunk(
  "students/updateStudent",
  async (student) => {
    const response = await axios.post(
      `https://student-management-backend-ruby.vercel.app/students/${student._id}`,
      student,
    );
    return response.data;
  },
);

export const deleteStudentAsync = createAsyncThunk(
  "students/deleteStudent",
  async (studentId) => {
    const response = await axios.delete(
      `https://student-management-backend-ruby.vercel.app/students/${studentId}`,
    );
    return response.data.student;
  },
);

export const studentSlice = createSlice({
  name: "students",
  initialState: {
    students: [],
    status: "idle",
    error: null,
    filter: "All",
    sortBy: "name",
  },
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload;
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addCase(fetchStudents.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(fetchStudents.fulfilled, (state, action) => {
      state.status = "success";
      state.students = action.payload;
    });
    builder.addCase(fetchStudents.rejected, (state, action) => {
      state.status = "error";
      state.error = action.error.message;
    });
    builder.addCase(addStudentAsync.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(addStudentAsync.fulfilled, (state, action) => {
      state.status = "success";
      state.students.push(action.payload);
    });
    builder.addCase(addStudentAsync.rejected, (state, action) => {
      state.status = "error";
      state.error = action.error.message;
    });
    builder.addCase(updateStudentAsync.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(updateStudentAsync.fulfilled, (state, action) => {
      state.status = "success";
      const studentIndex = state.students.findIndex(
        (student) => student._id === action.payload._id,
      );
      if (studentIndex !== -1) {
        state.students[studentIndex] = action.payload;
      }
    });
    builder.addCase(updateStudentAsync.rejected, (state, action) => {
      state.status = "error";
      state.error = action.error.message;
    });
    builder.addCase(deleteStudentAsync.pending, (state) => {
      state.status = "loading";
    });
    builder.addCase(deleteStudentAsync.fulfilled, (state, action) => {
      state.status = "success";
      state.students = state.students.filter(
        (student) => student._id !== action.payload._id,
      );
    });
    builder.addCase(deleteStudentAsync.rejected, (state, action) => {
      state.status = "error";
      state.error = action.error.message;
    });
  },
});

export const { setFilter, setSortBy } = studentSlice.actions;

export default studentSlice.reducer;
