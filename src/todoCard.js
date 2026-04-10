import { deleteTodoArray } from "./toDoDatabase.js";
// wrapper for all todo to items
import deletesvg from './icons/delete-circle.svg'

export let todoCardContainer = document.querySelector(".todoCardContainer"); 

//deals with each card ui look
export function makeTodoCard(todoItem){
    //making containers //elements

    let todoCard = document.createElement("div")
    let itemHead = document.createElement("p");
    let deleteButton = document.createElement("button");
    deleteLogic(deleteButton) // deals with the logic of delete button
  
    let deleteIcon = document.createElement("img")
    deleteIcon.src = deletesvg;
    deleteButton.append(deleteIcon)

    // adding class names for styling
    deleteIcon.classList.add("icons", "imgsvg")
    todoCard.classList.add("todoCard")
    itemHead.classList.add("itemHead")
    todoCard.dataset.id = todoItem.id;
    //apending
    itemHead.textContent = todoItem.title;
    todoCard.append(itemHead,deleteButton)
    populateCardMain(todoCard)
}







function populateCardMain(todoCard){
    todoCardContainer.append(todoCard)
}


function deleteLogic(deleteButton){

    deleteButton.addEventListener('click', function(e) {
        const cardId = e.target.parentElement.dataset.id
        e.target.parentElement.remove()
        deleteTodoArray(cardId);
    });
}


