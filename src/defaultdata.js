import { createTodoObject, createProject } from "./todoObject.js"

//entry point of myProjects array




export let myProjects = loadInitialProjects()






function loadInitialProjects(){
    const stored = localStorage.getItem("localStorageMyProject");
    if(stored){
        return JSON.parse(stored)
    }else{
        return [ createProject("General", [
                    createTodoObject("Buy Milk", "2026-04-09", "Low"),
                    createTodoObject("Call Mom", "2026-04-12", "High")]),
                createProject("School", [
                    createTodoObject("Finish math assignment", "2026-04-13", "High"),
                    createTodoObject("Study for biology exam", "2026-04-18", "High")
                ]),
                createProject("Work", [
                    createTodoObject("Send weekly report", "2026-04-11", "Medium"),
                    createTodoObject("Reply to client emails", "2026-04-10", "High")
                ]),
                createProject("Fun", [
                    createTodoObject("Plan game night", "2026-04-15", "Low"),
                    createTodoObject("Watch new Marvel movie", "2026-04-14", "Low")
                ]),
                createProject("Leisure",[
                    createTodoObject("Read for 30 minutes", "2026-04-11", "Low"),
                    createTodoObject("Go for evening walk", "2026-04-12", "Low")
                ])
        ]
    }
}

window.addEventListener("beforeunload", () => {
    localStorage.setItem("localStorageMyProject", JSON.stringify(myProjects));
});
