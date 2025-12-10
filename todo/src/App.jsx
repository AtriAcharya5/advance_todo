import { useState } from 'react'
import AddList from './components/AddList'
import './App.css'

function App() {
  const [todolist, setTodoList] = useState([])
const [inputValue,setInputValue]=useState('')
 const [editingIndex, setEditingIndex] = useState(null)
  const [editValue, setEditValue] = useState('')




const handleSubmit=(event)=>{

event.preventDefault();
 
setTodoList([...todolist,inputValue])
setInputValue('')


}

 
  let handleChange=(event)=>{
setInputValue(event.target.value)

  }



//  const handleDelete = (index) => {
//     setTodoList(todolist.filter(inputValue => inputValue.index !== index));  //yo chai string hunxa so kaam gardaima
//     // console.log(id);
//   }

const handleDelete = (indexD) => {
    setTodoList(todolist.filter((_,index)=>index !== indexD)); //The callback receives two parameters: the current element (_, conventionally used when ignored) and the current index (i)

// It keeps all elements where the index (i) doesn't match the index we want to delete

// For example, if we're deleting index 2, it keeps items at indexes 0, 1, 3, 4, etc.
    // console.log(id);
  }
  const handleEdit = (index) => {
    setEditingIndex(index)
    setEditValue(todolist[index])
  }

  const handleEditChange = (event) => {
    setEditValue(event.target.value)
  }

  const handleSaveEdit = (index) => {
    const updatedList = [...todolist]
    updatedList[index] = editValue
    setTodoList(updatedList)
    setEditingIndex(null)
  }

  const handleCancelEdit = () => {
    setEditingIndex(null)
  }

  return (
    <>

    <div className="App">
 <h1>Todo List</h1>
 <form onSubmit={handleSubmit}>
  <input type='text' name='todoname' placeholder='Enter the Task' value={inputValue} onChange={handleChange}
  ></input>
 </form>
    </div>
     
     {todolist.map((inputValue,index)=>{
return(
  <AddList key={index} inputValue={inputValue} onDelete={()=>{handleDelete(index)}}
   isEditing={editingIndex === index}
          editValue={editValue}
          onEditChange={handleEditChange}
          onSave={() => handleSaveEdit(index)}
          onCancel={handleCancelEdit}
          onEdit={() => handleEdit(index)}

  />
)
     })}



    </>
  )
}

export default App
