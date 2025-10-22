export class Todo {
    constructor(title, completed = false) {
        this.id;
        this.title = title;
        this.completed = completed;
        this.dateCreated = new Date();
    }
}