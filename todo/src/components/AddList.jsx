import React from "react";

function AddList({ inputValue,
  isEditing,
  editValue,
  onEditChange,
  onSave,
  onCancel,
  onDelete,
  onEdit}) 
  {


 if (isEditing) {
    return (
      <div className="ListDiv">
        <ul>
          <li>
            <input 
              type="text" 
              value={editValue} 
              onChange={onEditChange}
              autoFocus
            />
            <button onClick={onSave}>Save</button>
            <button onClick={onCancel}>Cancel</button>
          </li>
        </ul>
      </div>
    )
  }

  return (
    <div className="ListDiv">
      <ul>
        <li>
          {inputValue} <span  onClick={onEdit} className="edit">Edit</span>
          <span className="del" onClick={onDelete}>&times;</span>
        </li>
      </ul>
    </div>
  );
}

export default AddList;
