const todoList = [{
  name: 'make dinner',
  date: '2022-12-22'
}, {
  name: 'wash dishes',
  date: '2022-12-22'
}];

displayToDoList();

function displayToDoList() {
  let todoListHTML = '';

  todoList.forEach((todoObject, index) => {
    const { name, date } = todoObject;
    const html = `
      <div>${name}</div>
      <div>${date}</div>
      <button class="delete-todo js-delete-button">Delete</button> 
    `;
    todoListHTML += html;
  });

  document.querySelector('.js-todo-list')
    .innerHTML = todoListHTML;

  document.querySelectorAll('.js-delete-button')
    .forEach((deleteButton, index) => {
      deleteButton.addEventListener('click', () => {
        todoList.splice(index, 1);
        displayToDoList();
      });
    });
}

document.querySelector('.js-add-button')
  .addEventListener('click', () => {
    addTodo();
  });

function addTodo() {
  const inputElement = document.querySelector('.js-name-input');
  const name = inputElement.value;

  const dateInputElement = document.querySelector('.js-date');
  const date = dateInputElement.value;

  todoList.push({
    //name: name,
    //date: date,
    name,
    date
  });

  inputElement.value = '';

  displayToDoList();

  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem('todoList', JSON.stringify(todoList));
}