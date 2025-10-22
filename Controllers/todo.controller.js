import TodoServices from "../Services/todo.service.js";

export async function getAllTodos(req, res) {
    try {
        const todos = await TodoServices.getAllTodos();
        res.status(200).json(todos);
    } catch (error) {
        console.error("Error fetching todos:", error);
        res.status(500).json({ error: "Internal Server Error" });
    }
}