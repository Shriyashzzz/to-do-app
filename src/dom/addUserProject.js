import { closeAddTaskDialog } from "./navButton.js";
import userProjectIcon from "../icons/userproject.svg"
import { populatePorjectName } from "./popoulateProjectName.js";
import { myProjects } from "../defaultdata.js";
import { createProject } from "../todoObject.js";
const todoListWrapper = document.querySelector(".todoListWrapper");
const modal = document.getElementById("addProjectModal");
const closeModal = document.getElementById("closeprojectModal");
const submitBtn = document.querySelector(".submitProjectBtn")
export function initiateAddProjectLogic(){

    const addProjectBtn = document.querySelector(".projectAdd");
 
    addProjectBtn.addEventListener('click',()=>{
        closeAddTaskDialog()
        todoListWrapper.style.opacity = "0.1"
        modal.show()

    })

    closeModal.addEventListener('click', closeAddProjectDialog);

    submitBtn.addEventListener('click',getProjectName)

      
}   


export function closeAddProjectDialog(){
    todoListWrapper.style.opacity = "1"
    modal.close()
    
}

function getProjectName(){
    closeAddProjectDialog();
    const projectName = document.querySelector("#projectName").value;
    populatePorjectName(userProjectIcon, projectName)
    myProjects.push(createProject(projectName))
    injectIntoTaskForm(projectName)
}

function injectIntoTaskForm(givenPorjectName){
    const projectList = document.getElementById("projectType");
    const option = document.createElement('option');
    option.value = givenPorjectName;
    option.innerHTML = givenPorjectName;
    projectList.append(option);

}

