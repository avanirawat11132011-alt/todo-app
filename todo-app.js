// Simple Todo App
class TodoApp {
  constructor() {
    this.todos = [];
    this.id = 0;
  }

  addTodo(title) {
    const todo = {
      id: this.id++,
      title: title,
      completed: false,
      createdAt: new Date()
    };
    this.todos.push(todo);
    return todo;
  }

  completeTodo(id) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) {
      todo.completed = true;
    }
    return todo;
  }

  removeTodo(id) {
    this.todos = this.todos.filter(t => t.id !== id);
  }

  getTodos() {
    return this.todos;
  }

  getCompletedCount() {
    return this.todos.filter(t => t.completed).length;
  }
}

// Usage example
const app = new TodoApp();
app.addTodo("Learn JavaScript");
app.addTodo("Build a project");
app.addTodo("Deploy to production");

console.log(app.getTodos());
app.completeTodo(0);
console.log(`Completed: ${app.getCompletedCount()}`);