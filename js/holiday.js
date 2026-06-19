const Holiday = {
  isHoliday(date) {
    // holiday_jp library should be loaded via CDN
    if (window.holiday_jp) {
      return window.holiday_jp.isHoliday(new Date(date));
    }
    return false;
  }
};
