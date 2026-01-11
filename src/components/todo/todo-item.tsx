
import type { Todo } from '../../types/types'
import { MdDeleteOutline } from "react-icons/md";


type Props = {
    todo: Todo,
    updateTodo?: (id: string, updatedTodo: Todo) => void,
    deleteTodo?: (id: string) => void,
}

export default function TodoItem({ todo, updateTodo, deleteTodo }: Props) {
    const handleClick = () => {
        const updatedTodo: Todo = { ...todo, completed: !todo.completed };

        if (updateTodo) {
            updateTodo(todo.id, updatedTodo)
        }
    }

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (deleteTodo) {
            deleteTodo(todo.id);
        }
        console.log("Delete todo:", todo.id);
    }

    return (
        <div className={`flex items-center w-full gap-2 px-4 py-2 rounded-sm border border-gray-400 cursor-pointer ${todo.completed ? 'bg-green-600' : ''}`} onClick={handleClick}>
            <span>
                {todo.completed ? '✅' : '⬜'}
            </span>
            <p className={`flex-1 flex  text-lg font-semibold   ${todo.completed ? 'line-through  ' : ''}`} >{todo.title}</p>
            <span className='cursor-pointer text-red-500 text-lg bg-red-100 rounded-sm p-2' onClick={handleDelete}> <MdDeleteOutline /></span>
        </div>
    )
}