const todoList = [];


let todoListHTML= '';
for ( let i =0 ; 1<todoList.length ; i++){
  const todo = todoList[i]
  const html = `<p>${todo}</p>`
  todoListHTML += html;
}

document.querySelector('.js-todo-list')
.innerHTML = todoListHTML
function addTodo (){
 const inputElement = document.querySelector('.js-input');
 const name = inputElement.value;
todoList.push(name)
console.log(todoList)


inputElement.value=''
}