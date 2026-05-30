document.addEventListener("DOMContentLoaded", function () {

  const todoInputElem = document.getElementById("todo-input");
  const addTaskButtonElem = document.getElementById("add-btn");
  const todoListElem = document.getElementById("todo-list");

  let todoArray = JSON.parse(localStorage.getItem("todos")) || [];

  todoArray.forEach((item) => renderTask(item));

  addTaskButtonElem.addEventListener("click", function () {
  
    let todoText = todoInputElem.value.trim();

    if (todoText === "") return;

    const todoObj = {
      id: Date.now().toString(),
      todoTextValue: todoText,
      completed: false,
    };

    todoArray.push(todoObj);
    saveToLocal();
    renderTask(todoObj);
    todoInputElem.value = "";
  });

  function renderTask(task) {
    const todoLi = document.createElement("li");

    todoLi.dataset.id = task.id; 
    todoLi.classList.toggle("completed", task.completed);

    todoLi.innerHTML = `
        <span class="todo-text">${task.todoTextValue}</span>
        <button>Delete</button>
    `;
    todoListElem.appendChild(todoLi);

    todoLi.querySelector(".todo-text").addEventListener("click", function () {
      task.completed = !task.completed;
      todoLi.classList.toggle("completed", task.completed);
      saveToLocal();
    });

    todoLi.querySelector("button").addEventListener("click", function (e) {
      e.stopPropagation();
      todoArray = todoArray.filter((item) => item.id !== task.id);
      todoLi.remove();
      saveToLocal();
    });
  }

  function saveToLocal() {
    localStorage.setItem("todos", JSON.stringify(todoArray));
  }
});