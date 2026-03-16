const form = document.querySelector("#form");
const list = document.querySelector("#list");
const textBox = document.querySelector("#textBox")
const tasks = []
let workList = localStorage.getItem("db")
workList = JSON.parse(workList);
function removeItem(evt) {
    evt.preventDefault();

    let line = (evt.target).parentElement

    let lineText = line.querySelector("span").innerText

    let newList = workList.filter((element, index) => {
        return element != lineText
    })
    console.log(newList)
    workList = newList
    localStorage.setItem("db", JSON.stringify(workList))

    line.remove()
}
localStorage.clear()


window.onload = (evt) => {



    if (workList) {
        for (const work of workList) {
            let newCheckBox = document.createElement("input");

            newCheckBox.type = "checkbox";
            let newLine = document.createElement("li");

            newLine.append(newCheckBox);
            let text = document.createElement("span")
            text.innerText = work
            newLine.append(" ", text)

            //removeBtn
            let removeBtn = document.createElement("button");
            removeBtn.innerHTML = "remove";


            newLine.append(removeBtn)
            list.append(newLine)
        }
    } else {
        workList = []
    }
    const buttons = list.querySelectorAll("li button");
    buttons.forEach((element, index) =>
        element.onclick = removeItem)

}
form.onsubmit = (evt) => {
    evt.preventDefault();

    let newTask = textBox.value;

    let newLine = document.createElement("li");

    workList.push(newTask)
    localStorage.setItem("db", JSON.stringify(workList));
    //checkbox
    let newCheckBox = document.createElement("input");
    newCheckBox.type = "checkbox";
    newLine.append(newCheckBox);
    //text
    let text = document.createElement("span")
    text.innerText = newTask
    newLine.append(" ", text)
    //removeBtn
    let removeBtn = document.createElement("button");
    removeBtn.innerText = "remove";
    removeBtn.onclick = removeItem
    newLine.append(removeBtn)

    list.append(newLine)
    textBox.value = ""
}


// console.log(tasks)

// let btn = document.querySelectorAll("#listTwo li button");
// btn.forEach((click, index) => {
//     click.onclick = (event) => {
//         event.preventDefault()
//         let x = event.target
//         let y = x.parentElement;
//         y.remove()
//     }
// })