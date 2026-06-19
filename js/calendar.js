const Calendar = {
  instance: null,

  init(tasks) {
    const calendarEl = document.getElementById('calendar');
    this.instance = new FullCalendar.Calendar(calendarEl, {
      initialView: 'dayGridMonth',
      locale: 'ja',
      events: this.formatEvents(tasks),
      dateClick: (info) => {
        document.getElementById('inputDueDate').value = info.dateStr;
      }
    });
    this.instance.render();
  },

  formatEvents(tasks) {
    return tasks.map(task => ({
      title: task.title,
      start: task.dueDate,
      color: this.getColor(task.priority),
      classNames: task.completed ? ['completed-event'] : []
    }));
  },

  getColor(priority) {
    switch (priority) {
      case 'high': return '#ffcdd2';
      case 'medium': return '#fff9c4';
      default: return '#c8e6c9';
    }
  },

  update(tasks) {
    if (this.instance) {
      this.instance.removeAllEvents();
      this.instance.addEventSource(this.formatEvents(tasks));
    }
  }
};
