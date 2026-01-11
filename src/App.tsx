import './App.css'
import TodoContainer from './components/todo/todo-container'

function App() {


  return (
    <div className=' h-screen w-full flex flex-col gap-2  items-center justify-center bg-gray-900 overflow-hidden'>
      <div className='container flex flex-col gap-8 p-4 items-center justify-center text-white flex-1 overflow-hidden'>

        <h1 className="bg-linear-to-r from-blue-600 via-green-500 to-indigo-400 mt-36
           bg-clip-text text-transparent inline-block font-extrabold text-6xl">
          Todo App - TS
        </h1>

        <div className='flex grow overflow-y-auto  '>
          <TodoContainer />
        </div>
      </div>
    </div>
  )
}

export default App
