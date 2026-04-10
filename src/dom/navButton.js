
import { addTodoArray } from "../toDoDatabase.js";
import { domInjectsArray } from "./populatemain.js";
import { changeHeaderLabel } from "./changeLabel.js";
import { closeAddProjectDialog } from "./addUserProject.js";
export const addTaskModal = document.getElementById("addTaskModal");
addTaskModal.classList.add("addTaskToggler")
const closeModal = document.getElementById("closeModal");

export function addTaskClickHandler(){
    const addTaskLi = document.querySelector(".addTask")
    addTaskLi.addEventListener("click", () => {
        closeAddProjectDialog()
        addTaskModal.show();
    });


    closeModal.addEventListener("click", () => {
        closeAddTaskDialog()
    });
}
    
        

    let submitBtn = document.querySelector(".submitTaskFromBtn")
    submitBtn.addEventListener('click', (e) =>{ 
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
    addTaskModal.close();
}




const bottomNav = document.querySelector(".asideBottomNav");
bottomNav.addEventListener('click', function(e){
    if(e.target.closest('p').textContent !=null ){
       changeHeaderLabel( e.target.closest('p').textContent);
        console.log(`clicked on ${e.target.closest('p').textContent}`)
        domInjectsArray(e.target.closest('p').textContent)
        
    }else{
        return
    }
    
})







