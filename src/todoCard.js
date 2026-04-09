import { deleteTodoArray } from "./toDoDatabase.js";
let main = document.querySelector(".main") //main right side wrapper
let todoListWrapper = document.querySelector(".todoListWrapper") // wrapper for all todo to items

//deals with each card ui look
export function makeTodoCard(todoItem){
    //making containers //elements
    let todoCard = document.createElement("div")
    let itemHead = document.createElement("p");
    let deleteButton = document.createElement("button");
    deleteLogic(deleteButton) // deals with the logic of delete button
    // adding class names for styling
    todoCard.classList.add("todoCard")
    itemHead.classList.add("itemHead")
    todoCard.dataset.id = todoItem.id;
    //apending
    itemHead.textContent = todoItem.title;
    todoCard.append(itemHead,deleteButton)
    populateCardMain(todoCard)
}



function populateCardMain(todoCard){
    todoListWrapper.append(todoCard)
}


function deleteLogic(deleteButton){
    deleteButton.textContent = "Delete"
    deleteButton.addEventListener('click', function(e) {
        const cardId = e.target.parentElement.dataset.id
        e.target.parentElement.remove()
        deleteTodoArray(cardId);
    });
}


