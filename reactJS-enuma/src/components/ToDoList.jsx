import ToDoItem from './ToDoItem.jsx'

function ToDoList({ tasks = [] }) {
  return (
    <>
      {tasks.length > 0 ? (
        tasks.map((task, index) => (
          <ToDoItem key={task.id ?? index} task={task} />
        ))
      ) : (
        <p className="empty-message">No tasks yet</p>
      )}
    </>
  );
}

export default ToDoList;