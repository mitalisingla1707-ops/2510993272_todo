const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

let todos = JSON.parse(localStorage.getItem("todos")) || [];

renderTodo();

addBtn.addEventListener("click", addTodo);

function addTodo(){

    const task = taskInput.value.trim();

    if(task === ""){
        alert("Enter a task");
        return;
    }

    todos.push({
        text: task,
        completed: false
    });

    saveData();
    renderTodo();

    taskInput.value="";
}

function renderTodo(){

    taskList.innerHTML="";

    todos.forEach((todo,index)=>{

        const li=document.createElement("li");

        if(todo.completed){
            li.classList.add("completed");
        }

        li.innerHTML=`
        <div>
            <input type="checkbox" ${todo.completed ? "checked" : ""}>
            <span>${todo.text}</span>
        </div>

        <div class="actions">
            <button class="edit">Edit</button>
            <button class="delete">Delete</button>
        </div>
        `;

        const checkbox=li.querySelector("input");

        checkbox.addEventListener("change",()=>{

            todos[index].completed=checkbox.checked;
            saveData();
            renderTodo();

        });

        const editBtn=li.querySelector(".edit");

        editBtn.addEventListener("click",()=>{

            const updated=prompt("Edit Task",todo.text);

            if(updated!==null && updated.trim()!==""){

                todos[index].text=updated.trim();

                saveData();
                renderTodo();

            }

        });

        const deleteBtn=li.querySelector(".delete");

        deleteBtn.addEventListener("click",()=>{

            todos.splice(index,1);

            saveData();
            renderTodo();

        });

        taskList.appendChild(li);

    });

}

function saveData(){

    localStorage.setItem("todos",JSON.stringify(todos));

}