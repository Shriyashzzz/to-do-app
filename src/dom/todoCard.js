import { deleteTodoArray, changeTaskState } from "../toDoDatabase.js";
import checkSvg from "../icons/check.svg"
import deletesvg from '../icons/delete-circle.svg'
import infoIcon from "../icons/infoicon.svg"

import { myProjects } from "../defaultdata.js";
export let todoCardContainer = document.querySelector(".todoCardContainer"); 

//deals with each card ui look
export function makeTodoCard(todoItem){
    //making containers //elements

    let todoCard = document.createElement("div")
    let itemHead = document.createElement("p");
    let deleteButton = document.createElement("button");
    
    deleteClicked(deleteButton) // deals with the logic of delete button
    //deleteIcon
    let deleteIcon = document.createElement("img")
    deleteIcon.src = deletesvg;
    deleteButton.append(deleteIcon)

    //check Icon
    let checkIcon = document.createElement("img")
    checkIcon.src = checkSvg;
    deleteButton.append(deleteIcon)


    //info icon
    let infoIcon = document.createElement("img")
    infoIcon.src = infoIcon;
    deleteButton.append(infoIcon) 

    // adding class names for styling
    deleteIcon.classList.add("icons", "imgsvg")
    checkIcon.classList.add("icons", "imgsvg", "changeTaskState")
    todoCard.classList.add("todoCard")
    itemHead.classList.add("itemHead")
    todoCard.dataset.id = todoItem.id;
    //apending
    
    finishTaskLogic(checkIcon);

    itemHead.textContent = todoItem.title;
    todoCard.append(checkIcon,itemHead,deleteButton)
    populateCardMain(todoCard)
}







function populateCardMain(todoCard){
    todoCardContainer.append(todoCard)
}


function deleteClicked(deleteButton){

    deleteButton.addEventListener('click', function(e) {
        const cardId = e.target.parentElement.parentElement.dataset.id
        e.target.parentElement.parentElement.remove()
        deleteTodoArray(cardId);
        console.log(myProjects)
    });
}






function finishTaskLogic(finsihTaskButton){
  
    finsihTaskButton.addEventListener('click', function(e) {
        const cardId = e.target.parentElement.dataset.id
        // e.target.parentElement.parentElement.remove()
        changeTaskState(cardId);
        console.log(myProjects[0].myTodos)
        let taskTitle = e.target.parentElement;
        taskTitle.classList.toggle("strike")
        e.target.classList.toggle("checkSvg")

    });
}
