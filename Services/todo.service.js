import todos from "../Database/Local/todos.json" assert { type: "json" };
import todoModel from "../Models/todo.model.js";

todo = new todoModel();


export class Todo {
    static async getAllTodos() {
        return todos;
    }
}