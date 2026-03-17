let tasks = [
    "Quét nhà",
    "Giặt quần áo",
    "Rửa bát"
];
let taskInput = document.getElementById("taskInput");
let addBtn = document.getElementById("addBtn");
let taskList = document.getElementById("taskList");
function renderTasks() {
    taskList.innerHTML = "";
    tasks.forEach(function(task){
        let li = document.createElement("li");
        li.textContent = task;
        taskList.appendChild(li);
    });
}
function addTask(){
    let taskName = taskInput.value.trim();

    if(taskName === ""){
        alert("Vui lòng nhập tên công việc!");
        return;
    }
    tasks.push(taskName);
    renderTasks();
    taskInput.value = "";
}
addBtn.addEventListener("click", addTask);

renderTasks();