
import { useState } from "react"
import TodoInput from "./todo-input"
import type { Todo, TodoViewMode } from "../../types/types";
import TodoItem from "./todo-item";
import { CiGrid41 } from "react-icons/ci";
import { CiCircleList } from "react-icons/ci";



function TodoContainer() {
    const [viewMode, setViewMode] = useState<TodoViewMode>("grid");
    const [todoStatusFilter, setTodoStatusFilter] = useState<boolean | null>(null);

    const [todoList, setTodoList] = useState<Todo[]>([{
        id: new Date().toISOString(),
        title: 'Sample Todo',
        completed: false,
    }]);

    const handleAddTodo = (title: string) => {
        console.log("Adding todo:", title);
        // return;

        const newTodo: Todo = {
            id: new Date().toISOString(),
            title,
            completed: false,
        };

        if (todoList.some(todo => todo.title === title)) {
            alert("Todo with this title already exists!");
            return
        }

        setTodoList([...todoList, newTodo]);
    }

    const handleUpdateTodo = (id: string, updatedTodo: Todo) => {
        const foundIndex = todoList.findIndex((todo) => todo.id === id);
        if (foundIndex === -1) return;

        const list = [...todoList];
        list[foundIndex] = updatedTodo
        setTodoList(list);

        console.log("Updated todo:", updatedTodo);
    }

    const handleDeleteTodo = (id: string) => {
        const filteredList = todoList.filter((todo) => todo.id !== id);
        setTodoList(filteredList);
    }


    return (
        <div className="h-full w-full flex flex-col items-center justify-center gap-4 px-4">
            <TodoInput handleAddTodo={handleAddTodo} />

            {/* view mode */}
            {/* <div className="flex items-center justify-center gap-4 w-full">
                <span className={`p-2 rounded-sm cursor-pointer hover:outline-1 ${viewMode === "grid" ? "bg-blue-500 text-white" : ""}`} title="Grid view">
                    <CiGrid41 className="text-md " />
                </span>
                <span className={`p-2 rounded-sm cursor-pointer hover:outline-1 ${viewMode === "list" ? "bg-blue-500 text-white" : ""}`} title="List view">
                    <CiCircleList className="text-md " />
                </span>
            </div> */}

            {/* status filter */}
            <div className="flex items-center justify-center gap-2 w-full">
                {[
                    { label: "All", value: null },
                    { label: "Completed", value: true },
                    { label: "Pending", value: false },
                ].map(({ label, value }) => (
                    <button key={label} className={`px-2 py-1 rounded-full  ${todoStatusFilter === value ? "bg-blue-500 text-white" : "bg-gray-200 text-gray-700"}`} onClick={() => setTodoStatusFilter(value)}>
                        {label}
                    </button>
                ))}
            </div>

            {/* main container */}
            <div className="flex flex-col gap-1 flex-1 overflow-y-auto w-full overflow-hidden">
                {todoList.length === 0 ? (
                    <p className="text-center text-gray-500">No todos yet. Add some!</p>
                ) : todoList?.filter((todo) => todoStatusFilter === null || todo.completed === todoStatusFilter).length === 0 ? (
                    <p className="text-center text-gray-500">No todos match the {( todoStatusFilter === true ? "completed" : "pending" ).toUpperCase()} category.</p>
                ) :
                    todoList?.filter((todo) => todoStatusFilter === null || todo.completed === todoStatusFilter).map((todo) => {
                        return (
                            <div className="flex items-center w-full gap-2  ">
                                <TodoItem key={todo.id} todo={todo} updateTodo={handleUpdateTodo} deleteTodo={handleDeleteTodo} />
                            </div>
                        )
                    })
                }
            </div>
        </div>
    )
}

export default TodoContainer