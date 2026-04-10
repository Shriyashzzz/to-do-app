import { deleteTodoArray, changeTaskState, getTaskInfo } from "../toDoDatabase.js";
import checkSvg from "../icons/check.svg"
import deletesvg from '../icons/delete-circle.svg'
import infoIcon from "../icons/infoicon.svg"
import { myProjects } from "../defaultdata.js";
import { showTaskDialog } from "./populateInfoDialog.js";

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


    //info icon
    let infoBtn = document.createElement("img")
    infoBtn.src = infoIcon;

    // adding class names for styling
    deleteIcon.classList.add("icons", "imgsvg")
    checkIcon.classList.add("icons", "imgsvg", "changeTaskState")
    infoBtn.classList.add("icons", "imgsvg", "infoIcon")
    todoCard.classList.add("todoCard")
    itemHead.classList.add("itemHead")

    todoCard.dataset.id = todoItem.id;
    //apending
    
    itemHead.textContent = todoItem.title;
    todoCard.append(infoBtn,itemHead,deleteButton,checkIcon)
    finishTaskLogic(checkIcon);
    infoButtonCLicked(infoBtn);
    populateCardMain(todoCard);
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


function infoButtonCLicked(infoBtn){
    infoBtn.addEventListener('click', function(e){
        let cardId = e.target.parentElement.dataset.id;
        let taskInfo = getTaskInfo(cardId)
        showTaskDialog(taskInfo);

    })
}



