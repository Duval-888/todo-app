const todoList = [
  {
    name: "make dinner",
    dueDate: "2025-10-28",
  },
  {
    name: "watch youtubes",
    dueDate: "2025-10-28",
  },
];

renderTodoList();
function renderTodoList() {
  let todoListHTML = "";

  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];
    const { name, dueDate } = todoObject;
    const html = `
    <div>${name}</div>
    <div>${dueDate} </div>
    <button onclick='todoList.splice(${i},1);
    renderTodoList();
    '>Delete</button>
    `;
    todoListHTML += html;
  }

  document.querySelector(".js-todo-text").innerHTML = todoListHTML;
}
function addTodo() {
  const inputElement = document.querySelector(".todo-text");
  const name = inputElement.value;

  const dateInputElement = document.querySelector(".js-todo-date");
  const dueDate = dateInputElement.value;

  inputElement.value = "";
  dateInputElement.value = "";

  todoList.push({ name, dueDate });
  renderTodoList();
}
