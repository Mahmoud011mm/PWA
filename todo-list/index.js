// creating a container to the application
var container = document.createElement("div");
container.setAttribute("class", "container");
document.body.append(container); // adding the container to the document's body

// creating a container for the input and add button for the tasks
var addTaskContainer = document.createElement("div");
addTaskContainer.setAttribute("class", "add-task");
container.append(addTaskContainer); // adding the addTaskContainer section to the app-container

// creating a task input for adding tasks
var addInput = document.createElement("input");
addInput.setAttribute("type", "text");
addInput.setAttribute("placeholder", "Enter Task Name");
addInput.setAttribute("class", "add-input");
addTaskContainer.append(addInput);

// creating a button for adding the task return in the input-field
var addBtn = document.createElement("button");
addBtn.setAttribute("class", "add-btn");
addBtn.textContent = "Add";
addTaskContainer.append(addBtn);

// creating the table containg the tasks
var taskTable = document.createElement("table");
taskTable.setAttribute("class", "tasks");
container.append(taskTable);
// adding table's header
taskTable.innerHTML +=  "<tr><th>Done</th><th>Task</th><th>Delete</th></tr>"


// creating a task
function createTask(taskStr) {
    // creating the row container for the task
    var newTaskRow = document.createElement("tr");
    taskTable.append(newTaskRow);

    // creating the task checkbox
    var newTaskCheck = document.createElement("input");
    newTaskCheck.setAttribute("type", "checkbox");
    newTaskCheck.setAttribute("class", "done-task");
    var td = document.createElement("td");
    td.append(newTaskCheck);
    newTaskRow.append(td);

    // creating the task description
    var newTaskDescription = document.createElement("span");
    newTaskDescription.setAttribute("class", "task-description");
    newTaskDescription.textContent = taskStr;
    var td = document.createElement("td");
    td.append(newTaskDescription);
    newTaskRow.append(td);
    
    // creating the delete task button
    var deleteButton = document.createElement("button");
    deleteButton.setAttribute("class", "delete-btn");
    deleteButton.textContent = "🗑️";
    var td = document.createElement("td");
    td.append(deleteButton);
    newTaskRow.append(td);

    // check task event listner
    newTaskCheck.addEventListener('click', function(){
        console.log("checked");
        newTaskDescription.classList.toggle("task-checked");
    });

    // delete event listner
    deleteButton.addEventListener('click', function() {
        if (confirm("Are you sure you want to delete task ?"))
            newTaskRow.remove();
    });
}

// tracking input event listner
var input = "";
addInput.addEventListener('keyup', function(event) {
    addInput.value = event.target.value;
});

// adding button event listener
addBtn.addEventListener('click', function() {
    createTask(addInput.value);
    alert("Task '" + addInput.value + "' is added successfully!");
    addInput.value = "";
});


// createTask("test");
// createTask("test");
// createTask("test");
// createTask("test");
// createTask("test");
// createTask("test");