function ToDoItem({ task }) {
  return ( <>
  <div id="App" className="tugas">
  <input type="checkbox" />
   <p> {task} </p>
   <div className="button-container">
<button class="edit" id="editTaskButton" type="button" aria-label="Edit Task"> Edit</button>
  <button class="delete" id="AddTaskButton" type="button" aria-label="Add Task">Delete
  </button>
   </div>

</div> </> );
}
export default ToDoItem;