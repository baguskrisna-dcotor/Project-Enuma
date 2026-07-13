import { useState } from 'react';

function ToDoForm({ onAddTask }) {
    const [task, setTask] = useState('');

    const submit = (e) => {
        e.preventDefault();
        const trimmedTask = task.trim();
        if (!trimmedTask || typeof onAddTask !== 'function') return;
        onAddTask(trimmedTask);
        setTask('');
    };

    return (
        <div id="App" className="form">
            <h1>To Do List</h1>
            <p> Add your tasks below and manage them easily!</p>
            <form onSubmit={submit}>
                <div className="input-container">
                    <input
                        className="input"
                        value={task}
                        onChange={(e) => setTask(e.target.value)}
                        type="text"
                        placeholder="Add Task"
                        aria-label="Add Task"
                    />
                    <button className="add" type="submit">Add</button>
                </div>
            </form>
        </div>
    );
}


export default ToDoForm;