

const domProjectLabel = document.querySelector(".projectHeader")


export function changeHeaderLabel(givenLabel){
    if( givenLabel== "General"){
        domProjectLabel.textContent = "Inbox";   
    }else{
        domProjectLabel.textContent = givenLabel;
    }
}