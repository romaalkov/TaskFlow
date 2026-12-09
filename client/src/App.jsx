import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import Stats from "./components/Stats.jsx";
import TaskCard from "./components/TaskCard.jsx";
import { tasks } from "./data/tasks.js";
export default function App() {
  return (
    <div className="appShell">
      <Sidebar />
      <main className="content">
        <Header />
        <Stats tasks={tasks} />
        <section className="panel">
          <h2>Ближайшие задачи</h2>
          <div className="taskList">
            {tasks.map((task) => (
              <TaskCard key={task.id} task={task} />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
