const TaskManager = {
  tasks: [],

  init(tasks) {
    this.tasks = tasks;
  },

  add(title, priority, dueDate, completed = false) {
    const task = {
      id: crypto.randomUUID(),
      title,
      priority,
      dueDate,
      completed
    };
    this.tasks.push(task);
    return task;
  },

  toggle(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.completed = !task.completed;
    }
  },

  delete(id) {
    this.tasks = this.tasks.filter(t => t.id !== id);
  },

  getFiltered(filter) {
    switch (filter) {
      case 'active':
        return this.tasks.filter(t => !t.completed);
      case 'completed':
        return this.tasks.filter(t => t.completed);
      default:
        return this.tasks;
    }
  },

  getCounts() {
    return {
      active: this.tasks.filter(t => !t.completed).length,
      completed: this.tasks.filter(t => t.completed).length
    };
  },

  getTodayTasks() {
    const today = new Date().toISOString().split('T')[0];
    return this.tasks.filter(t => t.dueDate === today && !t.completed);
  }
};
