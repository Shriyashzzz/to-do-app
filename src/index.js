
import { domInjectsArray } from "./domInjectors/populatemain.js"
import './css/styles.css';
import { popoulateAside } from "./domInjectors/populateAsideTop.js";
import { addTaskClickHandler } from "./domInjectors/navButton.js";
import { popoulateBottomAside } from "./domInjectors/popoulateProjectName.js";

domInjectsArray();
popoulateAside();
addTaskClickHandler();
popoulateBottomAside()
