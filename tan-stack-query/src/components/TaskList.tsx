import { useQuery } from "@tanstack/react-query";

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

export default function TaskList() {
  const {
    data: tasks,
    error,
    isPending,
  } = useQuery<Todo[]>({
    queryKey: ["todos"],
    queryFn: async () => {
      const response = await fetch("http://localhost:3000/todos");
      if (!response.ok) {
        throw new Error("Error");
      }
      return response.json();
    },
  });

  if (isPending) {
    return <p>isPending...</p>;
  }

  if (error) {
    return <p>Error</p>;
  }
  tasks;

  if (!tasks || tasks.length === 0) {
    return <h1>No tasks</h1>;
  }

  return (
    <div>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>{task.title}</li>
        ))}
      </ul>
    </div>
  );
}
