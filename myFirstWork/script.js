let tasks=[];
let currentFilter='all';

const taskInput=document.getElementById('taskInput');
const addBtn=document.getElementById('addBtn');
const taskCounter=document.getElementById('taskCounter');
const taskList = document.getElementById('taskList');
const clearBtn=document.getElementById('clearBtn');
const filterBtns=document.querySelectorAll('.filter-btn');

function loadTasks() {
    const saved=localStorage.getItem('tasks');
    if(saved){
        tasks=JSON.parse(saved)
    }
    else{
        tasks=[
            {id:1, text: 'Изучить JavaScript', done: false},
            {id:2, text: 'Сделать To-Do проект', done: true},
            {id:3, text: 'Добавить в резюме', done: false}
        ];
    }
}

function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function generatedId() {
    return tasks.length>0?Math.max(...tasks.map(t=>t.id)) +1:1;
}

function addTasks() {
    const text=taskInput.value.trim();
    if(text==='') {
        alert('Введите текст задачи!');
        return;
    }

    const newTask = {
        id: generatedId(),
        text: text,
        done:false
    };

    tasks.push(newTask);
    taskInput.value='';
    taskInput.focus();
    saveTasks();
    render();
}

function deleteTask(id) {
    tasks = tasks.filter(task=> task.id!==id);
    saveTasks();
    render();
}

function toggleTask(id) {
    tasks = tasks.map(task=> task.id===id? {...task,done:!task.done}:task);
    saveTasks();
    render();
}

function getFilteredTasks() {
    if(currentFilter==='active'){
        return tasks.filter(task=>!task.done);
    }
    else if(currentFilter==='completed') {
        return tasks.filter(task=>task.done);
    }
    return tasks;
}
//Отрисовка списка
function render() {
    const filteredTasks = getFilteredTasks();
    const activeCount = tasks.filter(task => !task.done).length;

    taskCounter.textContent = `Осталось задач: ${activeCount}`;

    taskList.innerHTML = '';

    if (filteredTasks.length === 0) {
        const emptyMsg = document.createElement('li');
        emptyMsg.textContent = '✨ Задач нет';
        emptyMsg.style.textAlign = 'center';
        emptyMsg.style.color = '#aaa';
        emptyMsg.style.cursor = 'default';
        emptyMsg.style.background = 'transparent';
        emptyMsg.style.borderLeft = 'none';
        taskList.appendChild(emptyMsg);
        return;
    }

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        if (task.done) {
            li.classList.add('completed');
        }

        // клик по нему переключает статус
        const textSpan = document.createElement('span');
        textSpan.textContent = task.text;
        textSpan.classList.add('task-text');
        textSpan.addEventListener('click', () => {
            toggleTask(task.id);
        });

        // кнопка выполнено
        if (!task.done) {
            const doneBtn = document.createElement('button');
            doneBtn.textContent = '✅ DONE';
            doneBtn.classList.add('done-btn');
            doneBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                toggleTask(task.id);
            });
            li.appendChild(doneBtn);
        }

        // крестик
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '✕ DEL';
        deleteBtn.classList.add('delete-btn');
        deleteBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            deleteTask(task.id);
        });

        li.appendChild(textSpan);
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
    });
}
//очистка выполненных
function clearCompleted() {
    tasks=tasks.filter(task=>!task.done);
    saveTasks();
    render();
}

//установка фильтра
function setFilter(filter) {
    currentFilter=filter;
    filterBtns.forEach(btn=> {
        btn.classList.toggle('active', btn.dataset.filter===filter);
    });
    render();
}

//инициализация
function init() {
    loadTasks();
    render();

    addBtn.addEventListener('click', addTasks);
    taskInput.addEventListener('keydown', (e)=>{
        if(e.key==='Enter') addTasks();
    });
    clearBtn.addEventListener('click', clearCompleted);
    filterBtns.forEach(btn=> {
        btn.addEventListener('click', ()=> {
            setFilter(btn.dataset.filter);
        });
    });
}
init();


