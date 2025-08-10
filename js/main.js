let input_task = document.getElementById("input_task");
let add_task_btn = document.getElementById("add_task_btn");
let no_task = document.getElementById("no_task");
let all_task = document.getElementById("all_task");
let deleteAllBtn = document.getElementById("deleteAllBtn");
let count = document.getElementById("count");
let validation = document.getElementById("validationMass")
let rem = document.getElementById("rem")
let check = document.getElementById("check")
let uncheck = document.getElementById("uncheck")
// check no task
let checkNotask = () => {
    let countNum = all_task.childElementCount
    if (all_task.childElementCount > 0) {
        no_task.classList.add("none")
        deleteAllBtn.classList.remove("none")
        count.classList.remove("none")
        count.innerHTML = `
        Total Tasks : ${countNum}
        `
        check.classList.remove("none")
        uncheck.classList.remove("none")
        let checkedTask = document.getElementsByClassName("checked")
        check.innerHTML = `Check Task: ${checkedTask.length}`
        uncheck.innerHTML = ` UnCheck Task: ${all_task.childElementCount - checkedTask.length}`

    } else {
        no_task.classList.remove("none")
        deleteAllBtn.classList.add("none")
        count.classList.add("none")
        check.classList.add("none")
        uncheck.classList.add("none")
    }

}
// add task function
let add_task = () => {



    checkNotask();
    let randomNum1 = Math.round(Math.random() * 100);
    let randomNum2 = Math.round(Math.random() * 100);
    let randomNum3 = Math.round(Math.random() * 100);
    // receive input value 
    let input_value = input_task.value;
    if (input_value.trim() == "") {
        validation.classList.remove("none")
        validation.innerHTML = `
        Cant Add Empty Task  `
    } else {
        all_task.innerHTML += `
    <div style='background : rgb(${randomNum2},${randomNum1},${randomNum3})' class="alert task">
      ${all_task.childElementCount + 1}:  ${input_value}
    <button class="btn btn-danger float-end delet">REmove</button>
    </div>
    `

        input_task.value = ""
        validation.classList.add("none")
    }
};
// Add task btn
add_task_btn.addEventListener("click", add_task);
// remove alert
document.addEventListener("click", function (event) {

    if (event.target.classList.contains("delet"))
        event.target.parentElement.remove()

    checkNotask();
})
// add checked
document.addEventListener("click", function (event) {

    if (event.target.classList.contains("task")) {
        event.target.classList.toggle("checked")

    }
    checkNotask();
})
// window alert
deleteAllBtn.addEventListener("click", function () {
    if (window.confirm("Are you suee?")) {
        all_task.innerHTML = "";
        checkNotask();
    }

})