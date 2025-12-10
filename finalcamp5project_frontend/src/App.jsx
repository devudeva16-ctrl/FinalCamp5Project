import { useEffect, useState } from "react";
import api from "./api";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    api
      .get("/tasks/")   
      .then((res) => {
        console.log(res.data);
        setTasks(res.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Task List</h1>

      {tasks.length === 0 ? (
        <p>No tasks found</p>
      ) : (
        tasks.map((t) => (
          <div key={t.id}>
            <h3>{t.title}</h3>
            <p>{t.description}</p>
          </div>
        ))
      )}
    </div>
  );
}

export default App;
