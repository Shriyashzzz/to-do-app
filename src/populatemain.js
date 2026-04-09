import { getTodoArray } from "./toDoDatabase.js";

let main = document.querySelector(".main") //main right side wrapper
let todoListWrapper = document.createElement("div") // wrapper for all todo to items
main.append(todoListWrapper)



export function populateDomMain(){
    let arrayTodo = getTodoArray();
    arrayTodo.forEach((todoItem)=>{
        populateCardMain(makeTodoCard(todoItem))

    });
}



function makeTodoCard(todoItem){
    //making containers //elements
    let todoCard = document.createElement("div")
    let itemHead = document.createElement("p");
    // adding class names for styling
    todoCard.classList.add("todoCard")
    itemHead.classList.add("itemHead")
    //apending
    itemHead.textContent = todoItem.title;
    todoCard.append(itemHead)
    return todoCard;
}



function populateCardMain(todoCard){
    todoListWrapper.append(todoCard)
}
