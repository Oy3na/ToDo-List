const todoList = JSON.parse(localStorage.getItem('todoList')) || [{ name: 'make dinner',
  date: '2022-12-22'
}, {
  name: 'wash dishes',
  date: '2022-12-22'
}];

displayTodoList();


function displayTodoList() {
  let todoListHTML = '';

  for (let i = 0; i < todoList.length; i++) {
    const todoObject = todoList[i];

    //const name = todoObject.name;
    //const date = todoObject.date;
    const {name, date } = todoObject;
    const html = `
    <div>${name}</div> 
    <div>${date}</div>
    <button onclick="
      todoList.splice(${i}, 1);
      displayTodoList();
    " class="delete-todo">Delete</button>
  `; // generating html using JS
    todoListHTML += html;
  }

  document.querySelector('.js-todo-list').innerHTML = todoListHTML
}



function addTodo () {
  const inputElement =  document.querySelector('.js-name-input');
  const name = inputElement.value; // Save the input value to JS

  const dateInputElement = document.querySelector('.js-date'); //puts the date selector into JS
  const date = dateInputElement.value;
  
  todoList.push({
    //name: name,
    //date: date
    name, //shorthand for propreties with same name and value
    date
  });

  inputElement.value = '';
  displayTodoList();

  saveToStorage();
}

function saveToStorage() {
  localStorage.setItem('todoList', JSON.stringify(todoList));
}