let todos = [];
function addTodo(task) { todos.push({ task, done: false }); }
function toggle(index) { todos[index].done = !todos[index].done; }
function listTodos() { console.table(todos); }
addTodo("Learn JS"); addTodo("Build project"); listTodos();
