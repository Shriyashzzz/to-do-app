

const asideBottomNav = document.querySelector(".asideBottomNav")

export function popoulateBottomAside(){
    let ul = document.createElement("ul");
    ul.classList.add("navWrapper")
    ul.append(createNavButton("", "Inbox"))
    ul.append(createNavButton("", "School"))
    ul.append(createNavButton("", "Work"))
    ul.append(createNavButton("", "Fun"))
    ul.append(createNavButton("", "Leisure"))
    asideBottomNav.append(ul)
}

function createNavButton(givenIcon, labelText, givenClassName) {
    const navItemLi = document.createElement("li");
    if(givenClassName){
        navItemLi.classList.add(givenClassName);
    }
    navItemLi.classList.add("navItem");
    const svgIcon = document.createElement("img");
    svgIcon.src = givenIcon;
    svgIcon.classList.add("icons");
    const label = document.createElement("p");
    label.textContent = labelText;
    navItemLi.append(svgIcon, label);
    return navItemLi;
}



// need another function to pupulate the innherhtml too if you decide to let user add more projects



