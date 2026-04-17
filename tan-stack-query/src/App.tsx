import TaskList from "./components/TaskList";
import AddTask from "./components/AddTask";

export default function Todos() {
  return (
    <>
      <AddTask />
      <TaskList />
    </>
  );
}
