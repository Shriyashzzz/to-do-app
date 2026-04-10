
import addIcon from '../icons/plus-circle.svg'

const asideNav = document.querySelector(".asideNav")

export function popoulateAside(){
    let ul = document.createElement("ul");
    ul.append(createNavButton(addIcon,"Add Task", "addTask"));

    asideNav.append(ul);
}

function createNavButton(givenIcon, labelText, givenClassName) {
    const navItemLi = document.createElement("li");
    navItemLi.classList.add("navItem",givenClassName  )
    const svgIcon = document.createElement("img");
    svgIcon.src = givenIcon;
    svgIcon.classList.add("icons");
    const label = document.createElement("p");
    label.textContent = labelText;
    navItemLi.append(svgIcon, label);
    return navItemLi;
}



