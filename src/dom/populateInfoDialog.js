import { formatDate } from "../date.js";



export function showTaskDialog(taskInfo){
    const showTask = document.getElementById("showTask")
    showTask.show();
    const closeBtn = document.getElementById("closetaskModal")
    closeBtn.addEventListener('click',closeTaskInfoDialog)
    populateTaskBox(taskInfo.title)
    popoulatePrioirtyBox(taskInfo.priority)

    popoulateDatebox(taskInfo.duedate)

}



export function closeTaskInfoDialog(){
    showTask.close()
}


function populateTaskBox(taskName){
    const taskBox = document.getElementById("taskTitle");
    taskBox.value = taskName;
}

function popoulatePrioirtyBox(givenPrioirty){
    const priorityBox = document.getElementById("taskPrioirty");
    priorityBox.value = givenPrioirty
}

function popoulateDatebox(givenRawDate){
    const datebox = document.getElementById("duedate_read");
    datebox.value = formatDate(givenRawDate);
    
}