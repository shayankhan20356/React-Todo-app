export function Header({ todos }) {
  const todosLength = todos.length;
  const isTasksPlural = todosLength !== 1;
  const taskOrTasks = isTasksPlural ? 'tasks' : 'task';

  return (
    <header>
      <h1 className="text-gradient">You Have {todosLength} Open {taskOrTasks}</h1>
    </header>
  );
}
