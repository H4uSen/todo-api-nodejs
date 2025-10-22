import { Router } from "express";
import {getAllTodos} from "../Controllers/todo.controller.js";

const router = Router();


router.get("/todos",getAllTodos); 

// router.get('/todos', (req, res) => {
//     res.status(200).json(todos);
// });

// router.post("/todos", (req, res) => {
//     const { title } = req.body
//     if (!title) {
//         return res.status(400).json({ error: "Title is required" });
//     }
//     const newTodo = new Todo(title);
//     todos.push(newTodo); 
//     res.status(201).json(newTodo);
// });

// router.put("/todos/:id", (req, res) => {
//         const id = parseInt(req.params.id);
//         if (isNaN(id)) return res.status(400).json({ error: "Invalid ID format" });

//     if(req.body == undefined) return res.status(400).json({ error: "Invalid request body" });
//     if (!id) return res.status(400).json({ error: "ID is required" });
    
//     const { title, completed } = req.body;
//     const todoIndex = todos.findIndex(todo => todo.id == id);
//     if (todoIndex === -1) {
//         return res.status(404).json({ error: "Todo not found" });
//     }
//     todos[todoIndex].title = title !== undefined ? title : todos[todoIndex].title;
//     todos[todoIndex].completed = completed !== undefined ? completed : todos[todoIndex].completed;

//     res.status(200).json(todos[todoIndex]);
// });

// router.delete("/todos/:id", (req, res) => {
//     const { id } = req.params;
//     if (isNaN(id)) return res.status(400).json({ error: "Invalid ID format" });
//     if (!id) return res.status(400).json({ error: "ID is required" });

//     const todoIndex = todos.findIndex(todo => todo.id == id);
//     if (todoIndex === -1) {
//         return res.status(404).json({ error: "Todo not found" });
//     }
//     todos.splice(todoIndex, 1);
//     res.status(200).json({ message: "Todo deleted successfully" });
// });





export default router;