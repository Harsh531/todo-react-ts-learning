import { type FormEvent } from "react"
import { MdOutlineAdd } from "react-icons/md";


type TodoInputProps = {
    handleAddTodo: (title: string) => void
}

export default function TodoInput({ handleAddTodo }: TodoInputProps) {

    const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const title = formData.get("title") as string;
        if (!title.trim()) return;

        handleAddTodo(title);
        e.currentTarget.reset()
    }

    return (
        <div className="flex items-center justify-center w-full">
            <form className="flex items-center gap-2" onSubmit={handleSubmit}>
                <input
                    type="search"
                    placeholder="Add item"
                    name="title"
                    className="border border-gray-500 focus:border-blue-50 px-4 py-2 rounded-sm w-full"
                />
                <button type="submit" className="outline-1 p-2 rounded-sm">
                    <MdOutlineAdd />
                </button>
            </form>
        </div>
    )
}