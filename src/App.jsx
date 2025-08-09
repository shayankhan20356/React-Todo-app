import { Header } from "./Components/Header";
import { Tabs } from "./Components/Tabs";
import { Todoinput } from "./Components/TodoInput";
import { TodoList } from "./Components/TodoList";
import {useState,useEffect} from 'react'
function App() {
  
  // const todos = [
  //   { input: 'Hello Add your first todo', complete: true },
  //   { input: 'Go to the Market...', complete: false },
  //   { input: 'Study', complete: false },
  //   { input: 'Play a sport', complete: true }
  // ]
const [todos,setTodos]=useState([{ input: 'Hello Add your first todo', complete: true }])

const [selectedTab,setselectedTab]= useState('OPEN')

function handleAddTodo(newTodo){
const newTodoList =[...todos,{input:newTodo, complete: false}]
setTodos(newTodoList)
handleSaveData(newTodoList)
}
function handleCompleteTodo(index){
  const newTodoList = [...todos];
  const todoToUpdate = { ...newTodoList[index], completed: true };  // or 'completed: true'
  newTodoList[index] = todoToUpdate;
  setTodos(newTodoList)
  handleSaveData(newTodoList)
}



function handleDeleteTodo(index){
      let newTodoList=todos.filter((Val,valIndex)=>{
        return valIndex !==index
      })
      setTodos(newTodoList)
      handleSaveData(newTodoList)

}

function handleSaveData(currTodos){
  localStorage.setItem('todo-app',JSON.stringify({todos:currTodos}))
}
useEffect(()=>{
  if(!localStorage || !localStorage.getItem('todo-app')){return}
 
  
   let db=JSON.parse(localStorage.getItem("todo-app"))
   setTodos(db.todos)
},[])
  return (
    <>
     <Header todos={todos} />
      <Tabs selectedTab={selectedTab} setselectedTab={setselectedTab} todos={todos} />
      <TodoList handleCompleteTodo={handleCompleteTodo} handleDeleteTodo={handleDeleteTodo} selectedTab={selectedTab}todos={todos} />
      <Todoinput handleAddTodo={handleAddTodo} />
    </>
  );
}

export default App;
