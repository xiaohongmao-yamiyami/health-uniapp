// pages/test/test.js
Page({
  /**
   * 页面的初始数据
   */
  data: {
    autoplay: true,
    bigCenterShow: false,
    bigCalenderShow: false,
    isBlack: true,
    faceImg: "",
    todayEat: 0,
    totalProtein: 0,
    totalFat: 0,
    totalCarbohydrate: 0,
    canEat: 0,
    overEat: 0,
    maxCal: 2000,
    maxFat: 100,
    maxCarbohydrate: 100,
    maxProtein: 100,
    // 百分比数据
    caloriePercentage: 0,
    proteinPercentage: 0,
    fatPercentage: 0,
    carbohydratePercentage: 0,
    dayOfWeek: "",
    today: "",
    nowYear: new Date().getFullYear(),
    nowMonth: new Date().getMonth() + 1,
    week: ["日", "一", "二", "三", "四", "五", "六"],
    totalDay: [],
    day: 0,
    days: [],
    zaocanKcal: 0,
    wucanKcal: 0,
    wancanKcal: 0,
    qitaKcal: 0,
    zaocanList: [
      {
        img: "/images/早餐.png",
        food: "米饭",
        num: 100,
        kcal: 144,
      },
      {
        img: "/images/早餐.png",
        food: "面包",
        num: 100,
        kcal: 144,
      },
    ],
    wucanList: [
      {
        img: "/images/午餐.png",
        food: "1",
        num: 100,
        kcal: 144,
      },
      {
        img: "/images/午餐.png",
        food: "2",
        num: 100,
        kcal: 144,
      },
    ],
    wancanList: [],
    qitaList: [],
    bottomList: [
      {
        id: 1,
        img: "/images/示例图片.jpg",
        text: "科学减肥：如何正确计算卡路里",
        title: "科学减肥：如何正确计算卡路里",
        content:
          "减肥是很多人关注的话题，但很多人对卡路里的概念并不清楚。卡路里是衡量食物能量的单位，1卡路里等于4.184焦耳。人体每天需要消耗一定量的卡路里来维持基本生命活动，这就是基础代谢率。\n\n要科学减肥，首先要了解自己的基础代谢率，然后根据活动量计算每日所需卡路里。一般来说，女性每天需要1500-2000卡路里，男性需要2000-2500卡路里。\n\n减肥的关键是创造卡路里缺口，即摄入的卡路里少于消耗的卡路里。但要注意，缺口不能太大，否则会影响身体健康。建议每天创造300-500卡路里的缺口，这样既能有效减肥，又不会对身体造成伤害。",
        publishTime: "2024-01-15 10:30",
      },
      {
        id: 2,
        img: "/images/示例图3.jpg",
        text: "蛋白质的重要性：为什么健身需要补充蛋白质",
        title: "蛋白质的重要性：为什么健身需要补充蛋白质",
        content:
          "蛋白质是人体必需的三大营养素之一，对于健身爱好者来说尤为重要。蛋白质的主要功能包括：\n\n1. 肌肉修复和生长：运动后肌肉会出现微小的损伤，蛋白质能够帮助修复这些损伤，促进肌肉生长。\n\n2. 提供能量：虽然蛋白质不是主要的能量来源，但在碳水化合物不足时，蛋白质也能提供能量。\n\n3. 增强免疫力：蛋白质是免疫系统的重要组成部分，充足的蛋白质摄入能够增强身体抵抗力。\n\n4. 维持激素平衡：许多激素都是由蛋白质构成的，蛋白质的摄入对维持激素平衡很重要。\n\n对于健身人群，建议每天摄入1.6-2.2克/公斤体重的蛋白质。优质蛋白质来源包括：鸡胸肉、鱼、鸡蛋、牛奶、豆制品等。",
        publishTime: "2024-01-14 14:20",
      },
      {
        id: 3,
        img: "/images/示例图4jpg.jpg",
        text: "碳水化合物的真相：不是所有碳水都是敌人",
        title: "碳水化合物的真相：不是所有碳水都是敌人",
        content:
          "近年来，低碳水饮食非常流行，很多人认为碳水化合物是导致肥胖的罪魁祸首。但实际上，碳水化合物是人体重要的能量来源，关键在于选择正确的碳水化合物。\n\n碳水化合物可以分为简单碳水化合物和复杂碳水化合物：\n\n简单碳水化合物：如糖、蜂蜜、果汁等，消化吸收快，容易导致血糖波动。\n\n复杂碳水化合物：如全谷物、蔬菜、豆类等，含有丰富的膳食纤维，消化吸收慢，能够稳定血糖。\n\n对于健康饮食，建议：\n1. 选择复杂碳水化合物，避免精制糖\n2. 控制总摄入量，不要过量\n3. 搭配蛋白质和健康脂肪\n4. 注意进食时间，运动前后适量补充\n\n记住，碳水化合物不是敌人，合理搭配才是关键。",
        publishTime: "2024-01-13 16:45",
      },
    ],

    // 登录相关
    showLoginPopup: false, // 是否显示登录提示弹窗

    // 健康信息提示弹窗
    showHealthInfoPopup: false, // 是否显示健康信息填写提示弹窗
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    this.loadStorageData();
    const today = new Date();
    const dayOfWeek = today.getDay();
    const year = today.getFullYear();
    const month = today.getMonth() + 1;
    const day = today.getDate();
    const nutritionPlan = wx.getStorageSync("nutritionPlan");
    console.log(nutritionPlan);
    if (nutritionPlan) {
      const maxCal = nutritionPlan.dailyCalories; // 最大卡路里
      const maxProtein = nutritionPlan.protein; // 最大蛋白质（克）
      const maxFat = nutritionPlan.fat; // 最大脂肪（克）
      const maxCarbohydrate = nutritionPlan.carbs;
      console.log(
        "maxCal:",
        maxCal,
        "maxFat:",
        maxFat,
        "maxCarbohydrate:",
        maxCarbohydrate,
        "maxProtein:",
        maxProtein
      );
      this.setData({
        maxCal: maxCal,
        maxFat: maxFat,
        maxCarbohydrate: maxCarbohydrate,
        maxProtein: maxProtein,
      });
    }
    let canEat = this.data.maxCal - this.data.todayEat;
    let overEat = this.data.todayEat - this.data.maxCal;
    if (canEat < 0) {
      canEat = 0;
    }
    if (overEat < 0) {
      overEat = 0;
    }
    this.setData({
      canEat: canEat,
      overEat: overEat,
    });
    const daysOfWeeks = [
      "星期日",
      "星期一",
      "星期二",
      "星期三",
      "星期四",
      "星期五",
      "星期六",
    ];
    this.setData({
      dayOfWeek: daysOfWeeks[dayOfWeek],
      today: year + "年" + month + "月" + day + "日",
      day: day,
    });
    console.log("nihao");
    this.calculateCalendar();

    // 检查avatarUrl是否为空，如果为空则显示登录提示弹窗
    const avatarUrl = wx.getStorageSync("avatarUrl");
    if (!avatarUrl) {
      this.setData({
        showLoginPopup: true,
      });
    }

    // 检查是否需要显示健康信息填写提示
    this.checkHealthInfoStatus();
  },

  // 加载存储数据
  loadStorageData() {
    // 获取各餐次的记录数据
    const zaocanRecord = wx.getStorageSync("zaocanRecord") || {
      totalCal: 0,
      totalProtein: 0,
      totalFat: 0,
      totalCarbohydrate: 0,
      selectedFoods: [],
    };
    const wucanRecord = wx.getStorageSync("wucanRecord") || {
      totalCal: 0,
      totalProtein: 0,
      totalFat: 0,
      totalCarbohydrate: 0,
      selectedFoods: [],
    };
    const wancanRecord = wx.getStorageSync("wancanRecord") || {
      totalCal: 0,
      totalProtein: 0,
      totalFat: 0,
      totalCarbohydrate: 0,
      selectedFoods: [],
    };
    const qitaRecord = wx.getStorageSync("qitaRecord") || {
      totalCal: 0,
      totalProtein: 0,
      totalFat: 0,
      totalCarbohydrate: 0,
      selectedFoods: [],
    };

    // 计算总数据
    const todayEat =
      zaocanRecord.totalCal +
      wucanRecord.totalCal +
      wancanRecord.totalCal +
      qitaRecord.totalCal;
    const totalProtein =
      zaocanRecord.totalProtein +
      wucanRecord.totalProtein +
      wancanRecord.totalProtein +
      qitaRecord.totalProtein;
    const totalFat =
      zaocanRecord.totalFat +
      wucanRecord.totalFat +
      wancanRecord.totalFat +
      qitaRecord.totalFat;
    const totalCarbohydrate =
      zaocanRecord.totalCarbohydrate +
      wucanRecord.totalCarbohydrate +
      wancanRecord.totalCarbohydrate +
      qitaRecord.totalCarbohydrate;

    // 转换数据格式用于显示
    const zaocanList = zaocanRecord.selectedFoods.map((food) => ({
      img: food.img,
      food: food.text,
      num: food.weight,
      kcal: food.calories,
    }));

    const wucanList = wucanRecord.selectedFoods.map((food) => ({
      img: food.img,
      food: food.text,
      num: food.weight,
      kcal: food.calories,
    }));

    const wancanList = wancanRecord.selectedFoods.map((food) => ({
      img: food.img,
      food: food.text,
      num: food.weight,
      kcal: food.calories,
    }));

    const qitaList = qitaRecord.selectedFoods.map((food) => ({
      img: food.img,
      food: food.text,
      num: food.weight,
      kcal: food.calories,
    }));

    this.setData({
      todayEat: todayEat,
      totalProtein: totalProtein,
      totalFat: totalFat,
      totalCarbohydrate: totalCarbohydrate,
      zaocanKcal: zaocanRecord.totalCal,
      wucanKcal: wucanRecord.totalCal,
      wancanKcal: wancanRecord.totalCal,
      qitaKcal: qitaRecord.totalCal,
      zaocanList: zaocanList,
      wucanList: wucanList,
      wancanList: wancanList,
      qitaList: qitaList,
    });

    // 计算各项百分比
    const caloriePercentage = Math.min(
      (todayEat / (this.data.maxCal * 2)) * 100,
      85
    );
    const proteinPercentage = Math.min(
      (totalProtein / this.data.maxProtein) * 100,
      100
    );
    const fatPercentage = Math.min((totalFat / this.data.maxFat) * 100, 100);
    const carbohydratePercentage = Math.min(
      (totalCarbohydrate / this.data.maxCarbohydrate) * 100,
      100
    );

    let faceImg = "";
    if (caloriePercentage < 40) {
      faceImg = "/images/sad.png";
    } else if (caloriePercentage < 55) {
      faceImg = "/images/绿脸2.png";
    } else {
      faceImg = "/images/红脸.png";
    }

    this.setData({
      caloriePercentage: caloriePercentage,
      proteinPercentage: proteinPercentage,
      fatPercentage: fatPercentage,
      carbohydratePercentage: carbohydratePercentage,
      faceImg: faceImg,
    });

    console.log("今日总摄入:", todayEat);
    console.log("总蛋白质:", totalProtein);
    console.log("总脂肪:", totalFat);
    console.log("总碳水化合物:", totalCarbohydrate);
    console.log("卡路里百分比:", caloriePercentage + "%");
    console.log("蛋白质百分比:", proteinPercentage + "%");
    console.log("脂肪百分比:", fatPercentage + "%");
    console.log("碳水化合物百分比:", carbohydratePercentage + "%");
  },

  onGreetTap() {
    this.testGreet();
  },

  testGreet() {
    wx.request({
      url: "http://26.72.103.17:8080/api/test/greet",
      method: "GET",
      data: { name: "小程序用户" },
      success: (res) => {
        console.log("带参数接口成功", res.data);
      },
    });
  },

  onSlideChange: function (event) {
    this.setData({
      currentSlide: event.detail.current,
    });
    // console.log(event.detail.current);
  },

  pauseAutoplay: function () {
    this.setData({
      autoplay: false,
    });
  },

  resumeAutoplay: function () {
    setTimeout(() => {
      this.setData({
        autoplay: true,
      });
    }, 3000);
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
    let days = [];

    // 在月初添加空白天数，确保与星期对齐
    for (let i = 0; i < firstDayOfWeek; i++) {
      currentRow.push({ day: "", today: false });
    }

    // 填充本月的日期
    for (let i = 1; i <= daysInMonth; i++) {
      days.push(i);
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
      days: days,
    });
  },

  changeBigCalender: function () {
    this.setData({
      bigCalenderShow: !this.data.bigCalenderShow,
    });
  },

  changeBigCenterShow: function () {
    this.setData({
      bigCenterShow: !this.data.bigCenterShow,
    });
  },

  sumKcal: function (list) {
    let sum = 0;
    for (let i = 0; i < list.length; i++) {
      sum += list[i].kcal;
    }
    return sum;
  },

  toTodayEat: function () {
    wx.navigateTo({
      url: "/pages/todayEat/todayEat",
    });
  },

  // 跳转到知识详情页面
  toKnowledgeDetail: function (e) {
    const index = e.currentTarget.dataset.index;
    const item = this.data.bottomList[index];

    // 将数据传递到知识页面
    wx.navigateTo({
      url: `/pages/knowledge/knowledge?id=${item.id}&title=${encodeURIComponent(
        item.title
      )}&content=${encodeURIComponent(
        item.content
      )}&publishTime=${encodeURIComponent(
        item.publishTime
      )}&img=${encodeURIComponent(item.img)}`,
    });
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {},

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    const nutritionPlan = wx.getStorageSync("nutritionPlan");
    console.log(nutritionPlan);
    if (nutritionPlan) {
      const maxCal = nutritionPlan.dailyCalories; // 最大卡路里
      const maxProtein = nutritionPlan.protein; // 最大蛋白质（克）
      const maxFat = nutritionPlan.fat; // 最大脂肪（克）
      const maxCarbohydrate = nutritionPlan.carbs;
      console.log(
        "maxCal:",
        maxCal,
        "maxFat:",
        maxFat,
        "maxCarbohydrate:",
        maxCarbohydrate,
        "maxProtein:",
        maxProtein
      );
      this.setData({
        maxCal: maxCal,
        maxFat: maxFat,
        maxCarbohydrate: maxCarbohydrate,
        maxProtein: maxProtein,
      });
    }
    let canEat = this.data.maxCal - this.data.todayEat;
    let overEat = this.data.todayEat - this.data.maxCal;
    if (canEat < 0) {
      canEat = 0;
    }
    if (overEat < 0) {
      overEat = 0;
    }
    this.setData({
      canEat: canEat,
      overEat: overEat,
    });
    // 每次显示页面时重新加载数据
    this.loadStorageData();

    // 检查登录状态，如果已登录则关闭弹窗
    const avatarUrl = wx.getStorageSync("avatarUrl");
    if (avatarUrl) {
      this.setData({
        showLoginPopup: false,
      });
    } else {
      // 如果还未登录，显示弹窗
      this.setData({
        showLoginPopup: true,
      });
    }

    // 检查健康信息状态
    this.checkHealthInfoStatus();
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {},

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {},

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {},

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {},

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {},

  // 更新isBlack状态的方法（供全局状态管理调用）
  updateIsBlackState(isBlack) {
    // 如果需要，可以在这里处理页面特定的逻辑
    console.log("首页收到isBlack状态更新:", isBlack);
  },

  // 关闭登录提示弹窗
  closeLoginPopup() {
    this.setData({
      showLoginPopup: false,
    });
  },

  // 跳转到登录页面
  goToLogin() {
    wx.navigateTo({
      url: "/pages/login/login",
      success: () => {
        // 跳转成功后关闭弹窗
        this.setData({
          showLoginPopup: false,
        });
      },
      fail: (err) => {
        console.error("跳转登录页面失败:", err);
        wx.showToast({
          title: "跳转失败，请重试",
          icon: "error",
        });
      },
    });
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 阻止事件冒泡，防止点击弹窗内容时关闭弹窗
  },

  // 检查健康信息状态
  checkHealthInfoStatus() {
    const nickName = wx.getStorageSync("nickName");
    const height = wx.getStorageSync("higth");

    // 如果用户已登录但没有设定饮食计划（height为空），显示提示弹窗
    if (nickName && !height) {
      this.setData({
        showHealthInfoPopup: true,
      });
    } else {
      this.setData({
        showHealthInfoPopup: false,
      });
    }
  },

  // 关闭健康信息提示弹窗
  closeHealthInfoPopup() {
    this.setData({
      showHealthInfoPopup: false,
    });
  },

  // 前往填写健康信息
  goToHealthTest() {
    wx.navigateTo({
      url: "/pages/testHeath/testHealth",
      success: () => {
        // 跳转成功后关闭弹窗
        this.setData({
          showHealthInfoPopup: false,
        });
      },
      fail: (err) => {
        console.error("跳转健康测评页面失败:", err);
        wx.showToast({
          title: "跳转失败，请重试",
          icon: "error",
        });
      },
    });
  },
});
