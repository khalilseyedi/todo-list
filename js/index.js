const addBtn = document.querySelector('#btn');
const input = document.querySelector('#input');
const todoList = document.querySelector('.todoList');
const footerList = document.querySelector('.footer-list');
const title = document.querySelector('.title');
let total = document.querySelector('.total');
let active = document.querySelector('.active');
const completed = document.querySelector('.completed');

let tasks = [];
// اضافه کردن تسک
addBtn.addEventListener('click', (e) => {
    const task = input.value;
    if (!task) return;
    if (editIndex === null){
        tasks.push({text: task, completed: false});
    }else {
        tasks[editIndex].text = task;
        editIndex = null;
    }
    input.value = '';

    todoList.innerHTML = '';
    tasks.forEach((task, index) => {
        renderTask(task, index);
    })
    updateTask()
});
// پاک کردن
let editIndex = null;
todoList.addEventListener('click', (e) => {
    const trash = e.target.closest('.trash');
    const edit = e.target.closest('.edit');

    const todo = e.target.closest('.todo');
    if (!todo) return

    const dataIndex = Number(todo.dataset.index);
    // delete
    if (trash) {
        tasks.splice(dataIndex, 1);

        todoList.innerHTML = ""
        tasks.forEach((task, index) => {
            renderTask(task, index);
        })
        updateTask()
        return;
    }
    // edit
    if (edit){
        input.value = tasks[dataIndex].text;
        editIndex = dataIndex;
        return;
    }
});
// چک باکس
todoList.addEventListener('change', (e) => {
    if (e.target.classList.contains('checkBox')) {
        const todo = e.target.closest('.todo');
        const index = Number(todo.dataset.index);

        tasks[index].completed = e.target.checked;

        updateTask()
        todoList.innerHTML = ""
        tasks.forEach((task, i) => renderTask(task, i));
    }
})

// نمایش تسک
function renderTask(task, index) {
    let todoContent = `
        <div class="todo" data-index='${index}'>
            <div class="due">
                <input type="checkbox" class="checkBox" ${task.completed ? "checked" : ""}>
                <p class="${task.completed ? "done" : ""}">${task.text}</p>
            </div>
            <div class="group-change">
                <i class="fa-regular fa-pen-to-square edit"></i>
                <i class="fa-solid fa-trash-can trash"></i>
            </div>
           
        </div>  
    `;
    todoList.insertAdjacentHTML("beforeend", todoContent);
}

// بروزرسانی تسک
function updateTask() {
    saveTask()
    total.textContent = tasks.length
    active.textContent = tasks.filter(t => !t.completed).length;
    completed.textContent = tasks.filter(t => t.completed).length;

    if (tasks.length > 0) {
        title.classList.remove('hidden')
        title.classList.add('show')

        footerList.classList.remove('show');
        footerList.classList.add('hidden');
    } else {
        title.classList.remove('show')
        title.classList.add('hidden')

        footerList.classList.remove('hidden');
        footerList.classList.add('show');
    }
}

// ذخیره تسک
function saveTask() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

//لود کردن تسک
function loadTasks() {
    const savedTasks = localStorage.getItem('tasks');

    if (!savedTasks) return;

    tasks = JSON.parse(savedTasks);

    tasks.forEach((task, index) => {
        renderTask(task, index);
    });

    updateTask();
}

loadTasks()