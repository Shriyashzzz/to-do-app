
import { addTodoArray } from "../toDoDatabase.js";
import { domInjectsArray } from "./populatemain.js";
import { changeHeaderLabel } from "./changeLabel.js";
import { closeAddProjectDialog } from "./addUserProject.js";
const addTaskModal = document.getElementById("addTaskModal");
addTaskModal.classList.add("addTaskToggler")
const closeModal = document.getElementById("closeModal");
const todoListWrapper = document.querySelector(".todoListWrapper");
export function addTaskClickHandler(){
    const addTaskLi = document.querySelector(".addTask")
    addTaskLi.addEventListener("click", () => {
        closeAddProjectDialog()
        todoListWrapper.style.opacity = "0.05"

        addTaskModal.show();
    });


    closeModal.addEventListener("click", () => {
        closeAddTaskDialog()
        todoListWrapper.style.opacity = "1"

    });
}
    
        

let submitBtn = document.querySelector(".submitTaskFromBtn")
submitBtn.addEventListener('click', (e) =>{ 
        todoListWrapper.style.opacity = "1"

        e.preventDefault();
        let givenTask = document.getElementById("userTask");
        let projectType = document.getElementById("projectType");
        let taskDue = document.getElementById("dueDate")

        let priority = document.getElementById("priorityType")
        addTodoArray(givenTask.value,taskDue.value,priority.value,projectType.value)
        addTaskModal.close()
        domInjectsArray(projectType.value)
        changeHeaderLabel(projectType.value);
} )

    



export function closeAddTaskDialog(){
    todoListWrapper.style.opacity = "1"

    addTaskModal.close();

}




const bottomNav = document.querySelector(".asideBottomNav");
bottomNav.addEventListener('click', function(e){
    let projectName = document.querySelector(`[data-id="${(e.target.parentElement.dataset.id)}"]`).querySelector('.projectName').textContent;
    if(projectName !=null ){
       changeHeaderLabel( projectName);
        console.log(`clicked on ${projectName}`)
        domInjectsArray(projectName)
        
    }else{
        return
    }

    
})







