import { useReducer, useState } from "react";
import StudentForm from "./StudentForm.jsx";
import StudentTable from "./StudentTable.jsx";

const studentReducer = (state, action) => {
  switch (action.type) {
    case "ADD_STUDENT":
      return [...state, action.payload];
    case "UPDATE_STUDENT":
      return state.map((student) =>
        student.id === action.payload.id ? action.payload : student,
      );
    case "DELETE_STUDENT":
      return state.filter((student) => student.id !== action.payload);
    default:
      return state;
  }
};

function StudentManagement({ theme, onToggleTheme }) {
  const [studentForm, setStudentForm] = useState({ name: "", age: "", major: "" });
  const [students, dispatch] = useReducer(studentReducer, []);
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [majorFilter, setMajorFilter] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const handleFieldChange = (event) => {
    const { name, value } = event.target;
    setErrorMessage("");
    setStudentForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearchChange = (event) => {
    setSearchTerm(event.target.value);
  };

  const handleMajorFilterChange = (event) => {
    setMajorFilter(event.target.value);
  };

  const resetForm = () => {
    setStudentForm({ name: "", age: "", major: "" });
    setEditingId(null);
    setErrorMessage("");
  };

  const saveStudent = (event) => {
    event?.preventDefault();
    const trimmedName = studentForm.name.trim();
    const trimmedAge = studentForm.age.trim();
    const trimmedMajor = studentForm.major.trim();

    if (!trimmedName || !trimmedAge || !trimmedMajor) {
      setErrorMessage("Please fill in all fields before saving.");
      return;
    }

    const ageNumber = Number(trimmedAge);
    if (!Number.isInteger(ageNumber) || ageNumber <= 0) {
      setErrorMessage("Please enter a valid age as a positive whole number.");
      return;
    }

    const payload = {
      name: trimmedName,
      age: String(ageNumber),
      major: trimmedMajor,
    };

    if (editingId) {
      dispatch({
        type: "UPDATE_STUDENT",
        payload: { id: editingId, ...payload },
      });
    } else {
      const randomNumber = Math.floor(100 + Math.random() * 900);
      // ĐÃ ĐỔI TIỀN TỐ ID TẠI ĐÂY:
      dispatch({
        type: "ADD_STUDENT",
        payload: { id: `HOLA_${randomNumber}`, ...payload },
      });
    }

    resetForm();
  };

  const handleEdit = (student) => {
    setStudentForm({ name: student.name, age: student.age, major: student.major });
    setEditingId(student.id);
  };

  const handleDelete = (id) => {
    dispatch({ type: "DELETE_STUDENT", payload: id });
    if (editingId === id) {
      resetForm();
    }
  };

  const filteredStudents = students.filter((student) => {
    const matchesName = student.name.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesMajor = majorFilter 
      ? student.major.toUpperCase() === majorFilter.toUpperCase() 
      : true;
      
    return matchesName && matchesMajor;
  });

  const uniqueMajors = Array.from(
    new Set(students.map((student) => student.major.toUpperCase()))
  ).sort();

  return (
    <>
      <header className="app-header">
        <div className="header-content">
          <h1>Student Management</h1>
          <button type="button" className="theme-toggle" onClick={onToggleTheme}>
            Switch to {theme === "light" ? "dark" : "light"} mode
          </button>
        </div>
      </header>

      <StudentForm
        studentForm={studentForm}
        editingId={editingId}
        onFieldChange={handleFieldChange}
        onSave={saveStudent}
        onCancel={resetForm}
        errorMessage={errorMessage}
      />

      <div className="search-box" style={{ marginTop: '20px', marginBottom: '20px' }}>
        <div className="search-row" style={{ display: 'flex', gap: '20px', width: '100%' }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
            Search by name
            <input
              type="text"
              value={searchTerm}
              onChange={handleSearchChange}
              placeholder="Search students"
              style={{ padding: '10px', width: '100%', boxSizing: 'border-box' }}
            />
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
            Filter by major
            <select 
              value={majorFilter} 
              onChange={handleMajorFilterChange}
              style={{ padding: '10px', width: '100%', boxSizing: 'border-box' }}
            >
              <option value="">All majors</option>
              {uniqueMajors.map((major) => (
                <option key={major} value={major}>
                  {major}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      {filteredStudents.length > 0 ? (
        <StudentTable students={filteredStudents} onEdit={handleEdit} onDelete={handleDelete} />
      ) : (
        <p>No matching students found.</p>
      )}

      <div className="student-summary">
        <p>
          Showing {filteredStudents.length} student{filteredStudents.length === 1 ? "" : "s"}
          {searchTerm || majorFilter ? ` filtered from ${students.length} total` : ""}.
        </p>
      </div>

      <div className="student-total">
        <p>Total students: {students.length}</p>
      </div>
    </>
  );
}

export default StudentManagement;