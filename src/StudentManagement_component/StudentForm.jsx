function StudentForm({ studentForm, editingId, onFieldChange, onSave, onCancel, errorMessage }) {
  return (
    <form className="student-form" onSubmit={onSave} noValidate>
      <div className="form-header">
        <h2>{editingId ? "Edit student" : "Add student"}</h2>
        {/* Đã bế nút bấm ở đây đi chỗ khác rồi nhé */}
      </div>
      
      {/* Thêm alignItems: 'flex-end' để các thành phần canh ngang đáy với nhau */}
      <div className="student-inputs" style={{ display: 'flex', gap: '20px', width: '100%', alignItems: 'flex-end' }}>
        <label style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          Name
          <input
            type="text"
            name="name"
            value={studentForm.name}
            onChange={onFieldChange}
            placeholder="Student name"
            autoComplete="off"
            style={{ padding: '10px', width: '100%', boxSizing: 'border-box' }}
          />
        </label>
        
        <label style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          Age
          <input
            type="number"
            name="age"
            value={studentForm.age}
            onChange={onFieldChange}
            placeholder="Age"
            min="1"
            step="1"
            autoComplete="off"
            style={{ padding: '10px', width: '100%', boxSizing: 'border-box' }}
          />
        </label>
        
        <label style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
          Major
          <input
            type="text"
            name="major"
            value={studentForm.major}
            onChange={onFieldChange}
            placeholder="Major"
            autoComplete="off"
            style={{ padding: '10px', width: '100%', boxSizing: 'border-box' }}
          />
        </label>

        {/* Nút bấm được dời xuống đây để nằm chung hàng ngang */}
        <button type="submit" className="add-student" style={{ padding: '10px 20px', height: 'fit-content', whiteSpace: 'nowrap' }}>
          {editingId ? "Update student" : "Add student"}
        </button>
      </div>
      
      {errorMessage && <p className="form-error" style={{ marginTop: '10px' }}>{errorMessage}</p>}
      
      <div className="student-actions">
        {editingId && (
          <button type="button" className="cancel-student" onClick={onCancel} style={{ marginTop: '10px' }}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default StudentForm;