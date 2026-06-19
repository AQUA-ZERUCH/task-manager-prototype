const app = {
  currentFilter: 'all',

  init() {
    const savedTasks = Storage.load();
    TaskManager.init(savedTasks);
    
    this.setupEventListeners();
    this.updateUI();
    Calendar.init(TaskManager.tasks);
    Notifications.checkUpcoming(TaskManager.tasks);
  },

  setupEventListeners() {
    document.getElementById('addTaskBtn').onclick = () => this.addTask();
    document.getElementById('showListBtn').onclick = () => this.switchView('list');
    document.getElementById('showCalendarBtn').onclick = () => this.switchView('calendar');
    
    document.querySelectorAll('.filters button').forEach(btn => {
      btn.onclick = (e) => {
        this.currentFilter = e.target.dataset.filter;
        this.updateUI();
      };
    });
  },

  addTask() {
    const title = document.getElementById('taskTitle').value;
    const priority = document.getElementById('taskPriority').value;
    const dueDate = document.getElementById('taskDueDate').value;
    const completed = document.getElementById('taskCheck').checked;

    if (!title) return alert('タスク名を入力してください');

    TaskManager.add(title, priority, dueDate, completed);
    this.saveAndRefresh();
    
    // Reset input
    document.getElementById('taskTitle').value = '';
  },

  toggleTask(id) {
    TaskManager.toggle(id);
    this.saveAndRefresh();
  },

  deleteTask(id) {
    if (confirm('削除しますか？')) {
      TaskManager.delete(id);
      this.saveAndRefresh();
    }
  },

  saveAndRefresh() {
    Storage.save(TaskManager.tasks);
    this.updateUI();
    Calendar.update(TaskManager.tasks);
  },

  updateUI() {
    const filtered = TaskManager.getFiltered(this.currentFilter);
    UI.renderList(filtered);
    UI.renderSummary(TaskManager.getCounts());
    UI.renderTodayTasks(TaskManager.getTodayTasks());
  },

  switchView(view) {
    document.getElementById('listView').classList.toggle('active', view === 'list');
    document.getElementById('calendarView').classList.toggle('active', view === 'calendar');
    if (view === 'calendar') {
      setTimeout(() => Calendar.instance.updateSize(), 100);
    }
  }
};

window.onload = () => app.init();
