let tasks = [];
let userId = '';

document.addEventListener('DOMContentLoaded', function() {
  document.getElementById('login-btn').addEventListener('click', login);
});

function login() {
  const username = document.getElementById('username').value;
  const password = document.getElementById('password').value;
  
  const savedPassword = localStorage.getItem(`password_${username}`);
  
  if (!savedPassword) {
    localStorage.setItem(`password_${username}`, password);
    userId = username;
    showTasks();
    alert(`Welcome ${username}! Password saved.`);
  } else if (savedPassword === password) {
    userId = username;
    showTasks();
  } else {
    alert('Wrong password!');
    document.getElementById('password').value = '';
  }
}

function showTasks() {
  document.getElementById('login-form').style.display = 'none';
  document.getElementById('tasks-section').style.display = 'block';
  loadTasks();
}

function addTask() {
  const input = document.getElementById('task-input');
  const prioritySelect = document.getElementById('priority-select');
  const text = input.value.trim();
  const priority = prioritySelect.value;
  
  if (text) {
    const task = { text, done: false, priority };
    tasks.push(task);
    input.value = '';
    renderTasks();
    saveTasks();
  }
}

function toggleDone(index) {
  tasks[index].done = !tasks[index].done;
  renderTasks();
  saveTasks();
}

function deleteTask(index) {
  tasks.splice(index, 1);
  renderTasks();
  saveTasks();
}

function renderTasks() {
  const list = document.getElementById('task-list');
  list.innerHTML = '';
  tasks.forEach((task, index) => {
    const priorityColor = task.priority === 'high' ? '#dc3545' : 
                         task.priority === 'medium' ? '#ffc107' : '#28a745';
    const priorityEmoji = task.priority === 'high' ? '🔴' : 
                         task.priority === 'medium' ? '🟡' : '🟢';
    const taskText = `<span style="color:${priorityColor}; font-weight:600;">${priorityEmoji} ${task.done ? '<s>' + task.text + '</s>' : task.text}</span>`;
    
    const li = document.createElement('li');
    li.innerHTML = `
      ${taskText}
      <div>
        <button onclick="toggleDone(${index})" class="done-btn">${task.done ? '↩️ Undo' : '✅ Done'}</button>
        <button onclick="deleteTask(${index})" class="delete-btn">🗑️ Delete</button>
      </div>
    `;
    list.appendChild(li);
  });
  updateStats();
}

function updateStats() {
  const total = tasks.length;
  const done = tasks.filter(t => t.done).length;
  document.getElementById('stats').innerHTML = `${done}/${total} done • ${total - done} pending`;
}

function saveTasks() {
  localStorage.setItem(`tasks_${userId}`, JSON.stringify(tasks));
}

function loadTasks() {
  const saved = localStorage.getItem(`tasks_${userId}`);
  if (saved) {
    tasks = JSON.parse(saved);
  }
  renderTasks();
}

function refreshTasks() {
  loadTasks();
}

function logout() {
  document.getElementById('tasks-section').style.display = 'none';
  document.getElementById('login-form').style.display = 'block';
  document.getElementById('username').value = '';
  document.getElementById('password').value = '';
  tasks = [];
}
