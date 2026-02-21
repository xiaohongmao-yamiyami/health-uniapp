Page({
  data: {
    choosePlan: "",
    // 用户基本信息
    sex: "",
    age: "",
    height: "",
    currentWeight: "",
    targetWeight: "",
    activityLevel: "1.375", // 默认轻度活动
    goal: "lose", // lose: 减脂, gain: 增肌, maintain: 维持

    // 健康信息
    illness: "",
    allergy: "",

    // 计划信息
    time1: 35,
    kcal1: 500,
    spot1: "行走4公里",
    food: "均衡饮食",

    time2: 30,
    kcal2: 500,
    spot2: "行走3公里",
    food: "均衡饮食",

    time3: 40,
    kcal3: 500,
    spot3: "行走2公里",
    food: "均衡饮食",

    // 显示标签
    activityLabel: "轻度活动（每周1-3次运动）",
    goalLabel: "减脂",

    // 计算结果
    bmr: 0,
    tdee: 0,
    dailyCalories: 0,
    protein: 0,
    fat: 0,
    carbs: 0,
    proteinCalories:0,
    fatCalories:0,
    carbsCalories:0,
    // showResult:true,
    // showActivitySelector:false,
    // showGoalSelector:false,
    // hasExecuted:false,
    // 活动量选项
    activityOptions: [
      { value: "1.2", label: "久坐（几乎不运动）" },
      { value: "1.375", label: "轻度活动（每周1-3次运动）" },
      { value: "1.55", label: "中度活动（每周3-5次运动）" },
      { value: "1.725", label: "高强度活动（每周6-7次运动）" },
      { value: "1.9", label: "极高强度（每日运动+体力工作）" },
    ],

    // 目标选项
    goalOptions: [
      { value: "lose", label: "减脂" },
      { value: "gain", label: "增肌" },
      { value: "maintain", label: "维持体重" },
    ],

    // 计划类型
    planOptions: [
      { value: "fast", label: "快速", calorieDiff: { lose: 0.25, gain: 0.15 } },
      {
        value: "recommended",
        label: "推荐",
        calorieDiff: { lose: 0.15, gain: 0.1 },
      },
      { value: "slow", label: "缓慢", calorieDiff: { lose: 0.08, gain: 0.05 } },
    ],

    // 疾病推荐食物映射
    illnessFoodMap: {
      贫血: ["菠菜", "猪肝", "红枣", "黑木耳", "瘦肉", "鸡蛋", "豆类"],
      高血压: ["芹菜", "海带", "洋葱", "大蒜", "香蕉", "燕麦", "深海鱼"],
      糖尿病: ["苦瓜", "南瓜", "山药", "燕麦", "黑豆", "绿茶", "苦荞"],
      心脏病: ["深海鱼", "坚果", "橄榄油", "燕麦", "红酒", "黑巧克力", "蓝莓"],
      骨质疏松: ["牛奶", "酸奶", "奶酪", "豆腐", "虾皮", "芝麻", "海带"],
      便秘: ["红薯", "燕麦", "苹果", "香蕉", "蜂蜜", "酸奶", "粗粮"],
      失眠: ["牛奶", "蜂蜜", "核桃", "香蕉", "小米", "酸枣仁", "莲子"],
      胃炎: ["小米粥", "南瓜", "山药", "白萝卜", "蜂蜜", "酸奶", "香蕉"],
      肝病: ["枸杞", "红枣", "蜂蜜", "绿茶", "胡萝卜", "菠菜", "苦瓜"],
      肾病: ["冬瓜", "西瓜", "绿豆", "薏米", "山药", "枸杞", "红枣"],
    },

    showResult: true,
    showActivitySelector: false,
    showGoalSelector: false,
    hasExecuted: false, // 新增：标记是否已执行
  },

  onLoad() {
    this.loadUserData();
    this.calculateNutrition();
  },

  onShow() {
    this.loadUserData();
    const choosePlan = wx.getStorageSync("choosePlan");
    const nutritionPlan = wx.getStorageSync("nutritionPlan");

    if (choosePlan && nutritionPlan) {
      // 如果已有计划，加载计划数据
      this.setData({
        choosePlan,
        hasExecuted: true,
        dailyCalories: nutritionPlan.dailyCalories,
        protein: nutritionPlan.protein,
        fat: nutritionPlan.fat,
        carbs: nutritionPlan.carbs,
        goal: nutritionPlan.goal,
        activityLevel: nutritionPlan.activityLevel,
        // food: nutritionPlan.recommendedFood,
        illness: nutritionPlan.illness,
        // showResult: true,
      });

      // 重新计算营养素显示
      this.calculateNutrition();
    } else {
      // 如果没有计划，重置状态
      this.setData({
        hasExecuted: false,
        choosePlan: "",
        // showResult: false,
      });
      this.calculateNutrition();
    }
    this.checkInfoComplete();
  },
//提示要选择计划速度
checkInfoComplete(){
  const choosePlan=this.data;
  if(!choosePlan){
    wx.showToast({
      title: '请选择您的计划~',
      icon:'none',
      duration:2000
    });
    return false;
  }
  return true;
},
  // 加载用户数据
  loadUserData() {
    // 从testHealth获取数据
    const height = wx.getStorageSync("higth");
    const currentWeight = wx.getStorageSync("wegith");
    const targetWeight = wx.getStorageSync("wegith2");
    const illness = wx.getStorageSync("ill");
    const allergy = wx.getStorageSync("allergy");

    // 从myInfo获取数据
    const sex = wx.getStorageSync("sex");
    const birthday = wx.getStorageSync("birthday");

    // 计算年龄
    let age = 25; // 默认年龄
    if (birthday) {
      const birthDate = new Date(birthday);
      const today = new Date();
      age = today.getFullYear() - birthDate.getFullYear();
      const monthDiff = today.getMonth() - birthDate.getMonth();
      if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
      ) {
        age--;
      }
    }

    this.setData({
      height: height || "",
      currentWeight: currentWeight || "",
      targetWeight: targetWeight || "",
      sex: sex || "",
      age: age,
      illness: illness || "",
      allergy: allergy || "",
    });

    // 根据疾病推荐食物
    this.recommendFood();
  },

  // 根据疾病推荐食物
  recommendFood() {
    const { illness, illnessFoodMap } = this.data;

    if (illness && illnessFoodMap[illness]) {
      const foods = illnessFoodMap[illness];
      const randomFood = foods[Math.floor(Math.random() * foods.length)];

      this.setData({
        food: randomFood,
      });
    } else {
      this.setData({
        food: "均衡饮食",
      });
    }
  },

  // 选择活动量
  onActivityClick() {
    this.setData({
      showActivitySelector: true,
    });
  },

  onActivitySelect(e) {
    const index = e.currentTarget.dataset.index;
    const activity = this.data.activityOptions[index];
    this.setData({
      activityLevel: activity.value,
      activityLabel: activity.label,
      showActivitySelector: false,
    });
    this.calculateNutrition();
  },

  // 选择目标
  onGoalClick() {
    this.setData({
      showGoalSelector: true,
    });
  },

  onGoalSelect(e) {
    const index = e.currentTarget.dataset.index;
    const goal = this.data.goalOptions[index];
    this.setData({
      goal: goal.value,
      goalLabel: goal.label,
      showGoalSelector: false,
    });
    this.calculateNutrition();
  },

  // 选择计划
  onChoosePlan1() {
    // 推荐计划 - 平衡型
    const planParams = this.getPlanParams("plan1");
    this.setData({
      choosePlan: "plan1",
      time1: planParams.time,
      kcal1: planParams.kcal,
      spot1: planParams.spot,
    });
    this.calculateNutrition();
  },

  onChoosePlan2() {
    // 快速计划 - 激进型
    const planParams = this.getPlanParams("plan2");
    this.setData({
      choosePlan: "plan2",
      time2: planParams.time,
      kcal2: planParams.kcal,
      spot2: planParams.spot,
    });
    this.calculateNutrition();
  },

  onChoosePlan3() {
    // 缓慢计划 - 温和型
    const planParams = this.getPlanParams("plan3");
    this.setData({
      choosePlan: "plan3",
      time3: planParams.time,
      kcal3: planParams.kcal,
      spot3: planParams.spot,
    });
    this.calculateNutrition();
  },

  // 根据用户需求获取计划参数
  getPlanParams(planType) {
    const { goal, activityLevel, currentWeight, targetWeight } = this.data;

    // 基础参数
    const baseParams = {
      plan1: {
        // 推荐计划
        time: 35,
        spot: "行走1.5公里",
      },
      plan2: {
        // 快速计划
        time: 30,
        spot: "行走3公里",
      },
      plan3: {
        // 缓慢计划
        time: 40,
        spot: "行走1.5公里",
      },
    };

    // 根据目标调整运动量
    let adjustedSpot = baseParams[planType].spot;
    if (goal === "gain") {
      // 增肌需要更多力量训练
      adjustedSpot = planType === "plan2" ? "力量训练+有氧" : "力量训练";
    } else if (goal === "lose") {
      // 减脂需要更多有氧运动
      adjustedSpot = planType === "plan2" ? "高强度间歇训练" : "有氧运动";
    }

    // 计算每日卡路里
    const tdee = this.calculateTDEE();
    let dailyCalories = 0;

    if (goal === "lose") {
      // 减脂逻辑
      let calorieDiff = 0;
      if (planType === "plan1") {
        // 推荐
        calorieDiff = 0.15;
      } else if (planType === "plan2") {
        // 快速
        calorieDiff = 0.25;
      } else if (planType === "plan3") {
        // 缓慢
        calorieDiff = 0.08;
      }

      dailyCalories = tdee * (1 - calorieDiff);
      // 确保不低于BMR的80%
      const bmr = this.calculateBMR();
      const minCalories = bmr * 0.8;
      if (dailyCalories < minCalories) {
        dailyCalories = minCalories;
      }
    } else if (goal === "gain") {
      // 增肌逻辑
      let calorieDiff = 0;
      if (planType === "plan1") {
        // 推荐
        calorieDiff = 0.1;
      } else if (planType === "plan2") {
        // 快速
        calorieDiff = 0.15;
      } else if (planType === "plan3") {
        // 缓慢
        calorieDiff = 0.05;
      }

      dailyCalories = tdee * (1 + calorieDiff);
    } else {
      // 维持体重
      dailyCalories = tdee;
    }

    return {
      time: baseParams[planType].time,
      kcal: Math.round(dailyCalories),
      spot: adjustedSpot,
    };
  },

  // 计算基础代谢率 (BMR)
  calculateBMR() {
    const { sex, currentWeight, height, age } = this.data;

    if (!currentWeight || !height || !age) {
      return 0;
    }

    const weight = parseFloat(currentWeight);
    const heightCm = parseFloat(height);
    const ageNum = parseInt(age);

    let bmr = 0;

    if (sex === "男") {
      bmr = 10 * weight + 6.25 * heightCm - 5 * ageNum + 5;
    } else {
      bmr = 10 * weight + 6.25 * heightCm - 5 * ageNum - 161;
    }

    return Math.round(bmr);
  },

  // 计算每日总能量消耗 (TDEE)
  calculateTDEE() {
    const bmr = this.calculateBMR();
    const activityLevel = parseFloat(this.data.activityLevel);
    return Math.round(bmr * activityLevel);
  },

  // 计算每日热量摄入
  calculateDailyCalories() {
    const tdee = this.calculateTDEE();
    const { goal, choosePlan } = this.data;

    if (!choosePlan) return tdee;

    // 获取计划对应的热量差
    let calorieDiff = 0;
    if (choosePlan === "plan1") {
      // 推荐
      calorieDiff = goal === "lose" ? 0.15 : 0.1;
    } else if (choosePlan === "plan2") {
      // 快速
      calorieDiff = goal === "lose" ? 0.25 : 0.15;
    } else if (choosePlan === "plan3") {
      // 缓慢
      calorieDiff = goal === "lose" ? 0.08 : 0.05;
    }

    let dailyCalories = 0;

    if (goal === "lose") {
      // 减脂：摄入热量 = TDEE - 热量差
      dailyCalories = tdee * (1 - calorieDiff);
      // 确保不低于BMR的80%
      const minCalories = this.calculateBMR() * 0.8;
      if (dailyCalories < minCalories) {
        dailyCalories = minCalories;
      }
    } else if (goal === "gain") {
      // 增肌：摄入热量 = TDEE + 热量差
      dailyCalories = tdee * (1 + calorieDiff);
    } else {
      // 维持：摄入热量 = TDEE
      dailyCalories = tdee;
    }

    return Math.round(dailyCalories);
  },

  // 计算营养素分配
  calculateNutrients() {
    const dailyCalories = this.calculateDailyCalories();
    const { goal, currentWeight } = this.data;

    let proteinRatio, fatRatio, carbsRatio;

    if (goal === "lose") {
      // 减脂期：高蛋白，中等脂肪，低碳水
      proteinRatio = 0.3; // 30%
      fatRatio = 0.25; // 25%
      carbsRatio = 0.45; // 45%
    } else if (goal === "gain") {
      // 增肌期：高蛋白，中等脂肪，高碳水
      proteinRatio = 0.25; // 25%
      fatRatio = 0.2; // 20%
      carbsRatio = 0.55; // 55%
    } else {
      // 维持期：均衡分配
      proteinRatio = 0.25; // 25%
      fatRatio = 0.25; // 25%
      carbsRatio = 0.5; // 50%
    }

    // 计算各营养素热量
    const proteinCalories = dailyCalories * proteinRatio;
    const fatCalories = dailyCalories * fatRatio;
    const carbsCalories = dailyCalories * carbsRatio;

    // 转换为克数
    const protein = Math.round(proteinCalories / 4);
    const fat = Math.round(fatCalories / 9);
    const carbs = Math.round(carbsCalories / 4);

    return {
      protein,
      fat,
      carbs,
      proteinCalories: Math.round(proteinCalories),
      fatCalories: Math.round(fatCalories),
      carbsCalories: Math.round(carbsCalories),
    };
  },

  // 主计算函数
  calculateNutrition() {
    const { currentWeight, height, age, sex, goal, choosePlan } = this.data;

    // 检查必要数据是否完整
    if (!currentWeight || !height || !age || !sex || !goal || !choosePlan) {
      console.log("数据不完整，无法计算营养素");
      this.setData({
        bmr:0,
        tdee:0,
        dailyCalories:0,
        fat:0,
        protein:0,
        carbs:0,
        proteinCalories:0,
        fatCalories:0,
        carbsCalories:0,
      });
      return;
    }

    const bmr = this.calculateBMR();
    const tdee = this.calculateTDEE();

    // this.setData({
    //   bmr,
    //   tdee,
    //   dailyCalories:0,
    //   protein: nutrients.protein,
    //   fat: nutrients.fat,
    //   carbs: nutrients.carbs,
    //   proteinCalories: nutrients.proteinCalories,
    //   fatCalories: nutrients.fatCalories,
    //   carbsCalories: nutrients.carbsCalories,
    //   showResult: true,
    // });
    //如果没有选择计划，显示基于数据的计算结果
    if(!choosePlan){
      // const bmr=this.calculateBMR();
      // const tdee=this.calculateTDEE();
      this.setData({
        bmr,
        tdee,
        dailyCalories: 0,
        protein:0,
        fat:0,
        carbs:0,
        proteinCalories:0,
        fatCalories:0,
        carbsCalories:0,
      });
      return;
    }
    const dailyCalories = this.calculateDailyCalories();
    const nutrients = this.calculateNutrients();

    //  // 验证计算结果
    //  if (bmr <= 0 || tdee <= 0 || dailyCalories <= 0) {
    //   console.log("计算结果异常");
    //   return;
    // }

    // const bmr=this.calculateBMR();
    // const tdee=this.calculateTDEE();
    // const dailyCalories=this.calculateDailyCalories();
    // const nutrients=this.calculateNutrients();
    if(bmr<=0||tdee<=0||dailyCalories<=0){
      console.log("计算异常");
      return;
    }
    this.setData({
      bmr,
      tdee,
      dailyCalories,
      protein:nutrients.protein,
      fat:nutrients.fat,
      carbs:nutrients.carbs,
      proteinCalories:nutrients.proteinCalories,
      fatCalories:nutrients.fatCalories,
      carbsCalories:nutrients.carbsCalories,
    });

    console.log("营养素计算完成:", {
      bmr,
      tdee,
      dailyCalories,
      protein: nutrients.protein,
      fat: nutrients.fat,
      carbs: nutrients.carbs,
    });
  },

  // 保存计划
  choose() {
    const planTextMap = {
      plan1: "推荐",
      plan2: "快速",
      plan3: "缓慢",
    };
    const choosePlan = planTextMap[this.data.choosePlan];

    if (choosePlan) {
      // 计算营养素
      this.calculateNutrition();

      // 保存计划到本地存储
      wx.setStorageSync("choosePlan", this.data.choosePlan);
      wx.setStorageSync("nutritionPlan", {
        dailyCalories: this.data.dailyCalories,
        protein: this.data.protein,
        fat: this.data.fat,
        carbs: this.data.carbs,
        goal: this.data.goal,
        activityLevel: this.data.activityLevel,
        recommendedFood: this.data.food,
        illness: this.data.illness,
      });

      // 检查是否已有计划
      const existingPlan = wx.getStorageSync("choosePlan");

      if (existingPlan && this.data.hasExecuted) {
        // 修改计划
        wx.showToast({
          title: `您已经成功修改计划为：${choosePlan}`,
          icon: "success",
          duration: 2000,
          success: () => {
            setTimeout(() => {
              wx.switchTab({
                url: "/pages/index/index",
              });
            }, 2000);
          },
        });
      } else {
        // 首次选择计划
        this.setData({
          hasExecuted: true,
        });

        wx.showToast({
          title: `您成功选择了${choosePlan}计划`,
          icon: "success",
          duration: 1500,
          success: () => {
            setTimeout(() => {
              wx.switchTab({
                url: "/pages/index/index",
              });
            }, 1500);
          },
        });
      }
    } else {
      wx.showToast({
        title: "请选择一个计划",
        icon: "none",
      });
    }
  },

  // 关闭弹窗
  closeActivitySelector() {
    this.setData({
      showActivitySelector: false,
    });
  },

  closeGoalSelector() {
    this.setData({
      showGoalSelector: false,
    });
  },

  // 跳过功能
  skipChoose() {
    wx.showModal({
      title: "确认跳过",
      content: "确定要跳过选择计划吗？您将不会保存任何营养计划。",
      success: (res) => {
        if (res.confirm) {
          // 跳转到首页
          wx.switchTab({
            url: "/pages/index/index",
          });
        }
      },
    });
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 空函数，用于阻止事件冒泡
  },
});
