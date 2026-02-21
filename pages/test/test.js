Page({
  data: {
    nowYear: new Date().getFullYear(),
    nowMonth: new Date().getMonth() + 1,
    week: ["日", "一", "二", "三", "四", "五", "六"],
    totalDay: [],
  },

  onLoad: function () {
    this.calculateCalendar();
  },

  changeDate: function (e) {
    let type = e.currentTarget.dataset.type;
    let nowYear = this.data.nowYear;
    let nowMonth = this.data.nowMonth;
    if (type === "preYear") {
      nowYear--;
    } else if (type === "preMonth") {
      nowMonth--;
      if (nowMonth < 1) {
        nowYear--;
        nowMonth = 12;
      }
    } else if (type === "nextMonth") {
      nowMonth++;
      if (nowMonth > 12) {
        nowYear++;
        nowMonth = 1;
      }
    } else if (type === "nextYear") {
      nowYear++;
    }
    this.setData({
      nowYear: nowYear,
      nowMonth: nowMonth,
    });
    this.calculateCalendar();
  },

  calculateCalendar: function () {
    const { nowYear, nowMonth } = this.data;
    const firstDay = new Date(nowYear, nowMonth - 1, 1);
    const lastDay = new Date(nowYear, nowMonth, 0);
    const firstDayOfWeek = firstDay.getDay();
    const daysInMonth = lastDay.getDate();
    let totalDay = [];
    let currentRow = [];

    // 在月初添加空白天数，确保与星期对齐
    for (let i = 0; i < firstDayOfWeek; i++) {
      currentRow.push({ day: "", today: false });
    }

    // 填充本月的日期
    for (let i = 1; i <= daysInMonth; i++) {
      currentRow.push({
        day: i,
        today:
          nowYear === new Date().getFullYear() &&
          nowMonth === new Date().getMonth() + 1 &&
          i === new Date().getDate(),
      });
      
      // 当一行有7个日期时，添加到总数组中并开始新的一行
      if (currentRow.length === 7) {
        totalDay.push(currentRow);
        currentRow = [];
      }
    }

    // 如果最后一行不足7个日期，填充空项
    if (currentRow.length > 0) {
      while (currentRow.length < 7) {
        currentRow.push({ day: "", today: false });
      }
      totalDay.push(currentRow);
    }

    this.setData({
      totalDay: totalDay,
    });
  },
});
