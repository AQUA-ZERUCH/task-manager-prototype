const Storage = {
  SAVE_KEY: 'task_manager_tasks',

  save(tasks) {
    localStorage.setItem(this.SAVE_KEY, JSON.stringify(tasks));
  },

  load() {
    const data = localStorage.getItem(this.SAVE_KEY);
    return data ? JSON.parse(data) : [];
  }
};
