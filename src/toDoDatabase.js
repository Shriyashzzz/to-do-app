import { createTodoObject ,createProject } from "./todoObject.js";
import { myProjects } from "./defaultdata.js";



export function addTodoArray(giventitle, givenduedate, givenpriority, givenProject ){
    for(let project of myProjects){
        if(project.projectName == givenProject){
            project.myTodos.push(createTodoObject(giventitle, givenduedate, givenpriority))
            return;
        }
    }
    let newTodo = createTodoObject(giventitle, givenduedate, givenpriority)
    let newProject = createProject(givenProject, [])
    newProject.myTodos.push(newTodo);
    myProjects.push(newProject)
    console.log(myProjects)
     
}



export function getTodoArray(givenprojectName){
    for(let project of myProjects){
        if (project.projectName == givenprojectName){
            console.log(`getarray`,project.myTodos)
            return project.myTodos;
        }
    }
}


export function deleteTodoArray(givenId){

    for(let project of myProjects){
        for(let i = 0 ; i < project.myTodos.length; i++){
            if(project.myTodos[i].id === givenId){
                console.log(`deleting ${project.myTodos[i].title}`)
                project.myTodos.splice(i,1);

            }

        }

    }
}

