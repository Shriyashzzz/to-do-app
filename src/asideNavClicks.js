
import { addTodoArray } from "./toDoDatabase.js";


export function addTaskClickHandler(){
    const addTaskLi = document.querySelector(".addTask")
    const modal = document.getElementById("addTaskModal");
    const closeModal = document.getElementById("closeModal");
    addTaskLi.addEventListener("click", () => {
        modal.show();

    });

    closeModal.addEventListener("click", () => {
        modal.close();
    });
        

    let submitBtn = document.querySelector(".submitTaskFromBtn")
    submitBtn.addEventListener('click',(e) =>{ e.preventDefault(); addToArray() })

}


function addToArray(){
    let givenTask = document.getElementById("userTask")
    console.log(givenTask.value)
    addTodoArray(givenTask.value,"","","")
 
}








