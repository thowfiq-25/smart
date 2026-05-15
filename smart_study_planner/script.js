let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let currentFilter = 'all';

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function addTask() {
  const title = document.getElementById('taskTitle').value.trim();
  const date = document.getElementById('taskDate').value;
  const priority = document.getElementById('taskPriority').value;

  if (!title || !date) {
    alert('Please fill all fields');
    return;
  }

  const task = {
    id: Date.now(),
    title,
    date,
    priority
  };

  tasks.push(task);
  saveTasks();
  renderTasks();

  document.getElementById('taskTitle').value = '';
  document.getElementById('taskDate').value = '';
}

function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
  renderTasks();
}

function filterTasks(priority) {
  currentFilter = priority;
  renderTasks();
}

function renderTasks() {
  const taskList = document.getElementById('taskList');
  taskList.innerHTML = '';

  let filteredTasks = tasks;

  if (currentFilter !== 'all') {
    filteredTasks = tasks.filter(task => task.priority === currentFilter);
  }

  if (filteredTasks.length === 0) {
    taskList.innerHTML = '<p>No tasks found.</p>';
    return;
  }

  filteredTasks.forEach(task => {
    const card = document.createElement('div');
    card.className = 'task-card';

    card.innerHTML = `
      <div class="task-info">
        <h3>${task.title}</h3>
        <p>Deadline: ${task.date}</p>
        <span class="priority ${task.priority}">${task.priority}</span>
      </div>
      <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
    `;

    taskList.appendChild(card);
  });
}

renderTasks();
