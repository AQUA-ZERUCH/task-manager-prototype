const UI = {
  renderList(tasks) {
    const list = document.getElementById('taskList');
    list.innerHTML = '';
    tasks.forEach(task => {
      const item = document.createElement('div');
      item.className = `task-item ${task.priority} ${task.completed ? 'completed' : ''}`;
      
      const isOverdue = !task.completed && task.dueDate && new Date(task.dueDate) < new Date(new Date().setHours(0,0,0,0));
      if (isOverdue) item.classList.add('overdue');

      item.innerHTML = `
        <input type="checkbox" ${task.completed ? 'checked' : ''} onchange="app.toggleTask('${task.id}')">
        <span>${task.title} (${task.dueDate})</span>
        <button onclick="app.deleteTask('${task.id}')">削除</button>
      `;
      list.appendChild(item);
    });
  },

  renderSummary(counts) {
    document.getElementById('incompleteCount').textContent = counts.active;
    document.getElementById('completeCount').textContent = counts.completed;
  },

  renderTodayTasks(tasks) {
    const list = document.getElementById('todayTaskList');
    list.innerHTML = tasks.length ? '' : '今日のタスクはありません';
    tasks.forEach(task => {
      const div = document.createElement('div');
      div.textContent = `□ ${task.title}`;
      list.appendChild(div);
    });
  },

  showAlert(message) {
    const alertBox = document.getElementById('alertBox');
    alertBox.textContent = message;
    alertBox.classList.remove('hidden');
    setTimeout(() => alertBox.classList.add('hidden'), 3000);
  }
};
