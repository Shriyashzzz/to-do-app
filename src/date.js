import { format, compareAsc } from "date-fns";


export function formatDate(givenDate){
    
    let splitDate = format(new Date(givenDate),'d-MMMM-E-yyyy').split("-");

    let __daysuffix = nthNumber(splitDate[0])
    splitDate[0]+=__daysuffix
    let concatDate = splitDate.join(" ")
    return concatDate;

}


//  ['2026', '04', '09'] raw string format


const nthNumber = (number) => {
    if (number > 3 && number < 21) return "th";
    switch (number % 10) {
        case 1:
        return "st";
        case 2:
        return "nd";
        case 3:
        return "rd";
        default:
        return "th";
    }
};


