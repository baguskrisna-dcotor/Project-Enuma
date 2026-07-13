function ToDoItem({ task }) {
  const label = typeof task === 'object'
    ? task.description ?? task.task ?? task.title ?? ''
    : String(task);

  return (
    <div className="tugas">
      <input type="checkbox" />
      <p>{label}</p>
      <div className="button-container">
        <button className="edit" type="button" aria-label="Edit Task">
          Edit
        </button>
        <button className="delete" type="button" aria-label="Delete Task">
          Delete
        </button>
      </div>
    </div>
  );
}
export default ToDoItem;