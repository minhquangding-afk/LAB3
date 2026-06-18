function StudentTable({ students, onEdit, onDelete }) {
  return (
    <section className="student-list">
      <h2>Student list</h2>
      <div className="student-table-wrapper">
        <table className="student-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Age</th>
              <th>Major</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.map((student) => (
              <tr key={student.id}>
                <td>{student.id}</td>
                <td>{student.name}</td>
                <td>{student.age}</td>
                <td>{student.major}</td>
                <td className="action-cell">
                  <button type="button" className="row-button" onClick={() => onEdit(student)}>
                    Edit
                  </button>
                  <button type="button" className="row-button delete" onClick={() => onDelete(student.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default StudentTable;