
import { addTodoArray } from "../toDoDatabase.js";
import { domInjectsArray } from "./populatemain.js";
import { changeHeaderLabel } from "./changeLabel.js";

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
    submitBtn.addEventListener('click', (e) =>{ 
            e.preventDefault();
            let givenTask = document.getElementById("userTask");
            let projectType = document.getElementById("projectType");
            let taskDue = document.getElementById("dueDate")

            let priority = document.getElementById("priorityType")
            addTodoArray(givenTask.value,taskDue.value,priority.value,projectType.value)
            modal.close()
            domInjectsArray(projectType.value)
            changeHeaderLabel(projectType.value);
    } )

    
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



//add project button



