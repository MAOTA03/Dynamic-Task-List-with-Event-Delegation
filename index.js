const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

taskForm.addEventListener("submit", (event)=> {
    event.preventDefault();

    if(taskInput.value.trim() === "") {
        alert("Please add a task");
        return;
    }

    const li = document.createElement("li");

    const completeButton = document.createElement("button");
    completeButton.textContent = "Complete";

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    li.append(taskInput.value);
    li.append(completeButton);
    li.append(deleteButton);

    taskList.append(li);
    taskInput.value = "";

});

taskList.addEventListener("click", (event)=>{
        if(event.target.textContent === "Complete") {
            event.target.parentElement.classList.toggle("completed");
        }
        if (event.target.textContent === "Delete") {
            event.target.parentElement.remove();
        }
    });