import { TodoCard } from "./TodoCard";

export function TodoList(props) {
  const { todos, selectedTab } = props;

  let filteredTodoList = [];

  if (selectedTab === "ALL") {
    filteredTodoList = todos;
  } else if (selectedTab === "COMPLETED") {
    filteredTodoList = todos.filter(val => val.completed);
  } else if (selectedTab === "OPEN") {
    filteredTodoList = todos.filter(val => !val.completed);
  }

  return (
    <>
      {filteredTodoList.map((todo, todoIndex) => (
        <TodoCard
          key={todoIndex}
          todoIndex={todoIndex}
          {...props}
          todo={todo}
        />
      ))}
    </>
  );
}
