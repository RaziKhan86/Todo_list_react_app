import { useState, useEffect } from 'react'
import Navbar from './Components/Navbar'
import { v4 as uuidv4 } from 'uuid';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";

uuidv4();

function App() {

  const [todo, setTodo] = useState("")
  const [todos, setTodos] = useState([])
  const [showFinished, setshowFinished] = useState(false);

  const toggleFinished = (e) => {
    setshowFinished(!showFinished)
  }

  useEffect(() => {
    let todoString = localStorage.getItem("todos");
    if (todoString) {
      let todos = JSON.parse(localStorage.getItem("todos"))
      setTodos(todos)
    }
  }, [])

  const saveToLS = (params) => {
    localStorage.setItem("todos", JSON.stringify(todos))
  }

  const HandleAdd = () => {

    setTodos([...todos, { id: uuidv4(), todo, isCompleted: false }])
    setTodo("")
    saveToLS()
  }

  const HandleEdit = (e, id) => {
    let t = todos.filter(i => i.id === id)
    setTodo(t[0].todo);

    let newTodos = todos.filter(item => {
      return item.id != id
    });
    setTodos(newTodos);
    saveToLS()
  }

  const HandleDelete = (e, id) => {
    let newTodos = todos.filter(item => {
      return item.id != id
    });
    setTodos(newTodos);
    saveToLS()
  }

  const HandleChange = (e) => {
    setTodo(e.target.value)

  }
  const HandleCheckbox = (e) => {
    let id = e.target.name;
    let index = todos.findIndex(item => {
      return item.id === id;
    })

    let newTodos = [...todos];
    newTodos[index].isCompleted = !newTodos[index].isCompleted;
    setTodos(newTodos);
    saveToLS();
  }


  return (
    <>
      <Navbar />

      <div className="mx-2 md:container md:mx-auto my-5 rounder-xl p-5 bg-violet-100 min-h-{90vh} md:w-[40%]">
        <h1 className="font-bold text-center text-2xl">iTask - Manage your todos at one place</h1>
        {/* Add Todo */}
        <div className="addTodo my-5 flex flex-col gap-4">
          <h2 className='text-2xl font-bold'>Add a Todo</h2>

          <div className="flex">
            <input onChange={HandleChange} value={todo} type="text" className='w-full rounded-full px-5 py-1' />
            <button disabled={todo.length <= 3} className='bg-violet-800 mx-2 hover:bg-violet-950 p-2 py-1 disable:bg-violet-400 text-sm font-bold text-white rounded-full ' onClick={HandleAdd}>Save</button>
          </div>

        </div>

        {/* Your Todo */}
        <input className='my-5' id='show' onChange={toggleFinished} type="checkbox" checked={showFinished} /> 
        <label className='mx-1' htmlFor="show"></label>Show Finished
        <div className='h-[1px] bg-black opacity-15 w-3px-auto'></div>
        <h2 className='text-2xl font-bold'>Your Todos</h2>
        <div className="todos">

          {todos.length === 0 && <div className='m-5'>No Todos to display</div>}
          {todos.map(item => {

            return (showFinished || !item.isCompleted) && <div key={item.id} className='todo flex  my-3 justify-between'>
              <div className='flex gap-5'>
                <input name={item.id} onChange={HandleCheckbox} type="checkbox" checked={item.isCompleted} id='' />
                <div className={item.isCompleted ? "line-through" : ""}>{item.todo}</div>
              </div>
              <div className="buttons flex h-full">
                <button className='bg-violet-800  hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1' onClick={(e) => HandleEdit(e, item.id)}><FaEdit /></button>
                <button className='bg-violet-800  hover:bg-violet-950 p-2 py-1 text-sm font-bold text-white rounded-md mx-1' onClick={(e) => { HandleDelete(e, item.id) }}><MdDelete /></button>
              </div>
            </div>
          })}
        </div>

      </div>
    </>
  )
}

export default App
