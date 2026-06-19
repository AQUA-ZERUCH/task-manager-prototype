const Notifications = {
  checkUpcoming(tasks) {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const tomorrowStr = tomorrow.toISOString().split('T')[0];

    const upcoming = tasks.filter(t => t.dueDate === tomorrowStr && !t.completed);
    if (upcoming.length > 0) {
      const titles = upcoming.map(t => t.title).join(', ');
      UI.showAlert(`明日期限のタスクがあります: ${titles}`);
    }
  }
};
