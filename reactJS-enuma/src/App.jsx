
import reactLogo from './assets/react.svg'
import ToDoList from './components/ToDoList.jsx'
import ToDoForm from './components/ToDoForm.jsx'
import useTask from './Hook/useTask.jsx'
import './App.css'

function App() {
  const { tasks, addTask } = useTask();

  return (
    <>
      <section id="center">
      
        <div>
          <h1>Krisna Bagus Riyatno</h1>
          <p>
            Student of <code>Software Engineering</code> Start Learning about ReactJs <code>HMR</code>
          </p>
        </div>
      
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
        
          </svg>
          <h2>Portfolio web </h2>
          <p>Profil, Skill, Background, Projects</p>
          <ul>
            <li>
              <input id="search-input"
                type="text"
                placeholder="Search "
                aria-label="Search the docs"
              />
            </li>
            <li>
              <button id="search-button" type="button" aria-label="Search the docs">
    <a href="https://youtube.com/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Watch the tutorial
              </a>
              </button>
          
         
            </li>
          </ul>
        </div>



<ToDoForm onAddTask={addTask} />

<ToDoList tasks={tasks} />




    
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
