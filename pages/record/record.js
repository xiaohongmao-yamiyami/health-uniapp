// pages/record/record.js
Page({
  data: {
    // 餐次选择
    mealType: "早餐",
    mealDropdownShow: false,
    totalProtein: 0,
    totalFat: 0,
    totalCarbohydrate: 0,
    mealOptions: [
      { text: "早餐", value: "早餐" },
      { text: "午餐", value: "午餐" },
      { text: "晚餐", value: "晚餐" },
      { text: "其他", value: "其他" },
    ],

    // 食物分类数据
    foodCategories: [
      {
        text: "全部",
        children: [
          {
            text: "米饭",
            id: "rice",
            img: "/images/早餐.png",
            kcal: 111,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "面条",
            id: "noodles",
            img: "/images/早餐.png",
            kcal: 110,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "面包",
            id: "bread",
            img: "/images/早餐.png",
            kcal: 265,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "鸡蛋",
            id: "egg",
            img: "/images/早餐.png",
            kcal: 144,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "鸡胸肉",
            id: "chicken",
            img: "/images/午餐.png",
            kcal: 165,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "牛肉",
            id: "beef",
            img: "/images/午餐.png",
            kcal: 250,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "白菜",
            id: "cabbage",
            img: "/images/午餐.png",
            kcal: 20,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "苹果",
            id: "apple1",
            img: "/images/晚餐.png",
            kcal: 52,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "橙子",
            id: "orange",
            img: "/images/晚餐.png",
            kcal: 47,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "香蕉",
            id: "banana",
            img: "/images/晚餐.png",
            kcal: 89,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "盐",
            id: "salt",
            img: "/images/其他.png",
            kcal: 0,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "油",
            id: "oil",
            img: "/images/其他.png",
            kcal: 884,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
        ],
      },
      {
        text: "主食",
        children: [
          {
            text: "米饭",
            id: "rice",
            img: "/images/早餐.png",
            kcal: 111,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "面条",
            id: "noodles",
            img: "/images/早餐.png",
            kcal: 110,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "面包",
            id: "bread",
            img: "/images/早餐.png",
            kcal: 265,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
        ],
      },
      {
        text: "肉类",
        children: [
          {
            text: "鸡蛋",
            id: "egg",
            img: "/images/早餐.png",
            kcal: 144,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "鸡胸肉",
            id: "chicken",
            img: "/images/午餐.png",
            kcal: 165,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "牛肉",
            id: "beef",
            img: "/images/午餐.png",
            kcal: 250,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
        ],
      },
      {
        text: "蔬菜",
        children: [
          {
            text: "白菜",
            id: "cabbage",
            img: "/images/午餐.png",
            kcal: 20,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "胡萝卜",
            id: "carrot",
            img: "/images/早餐.png",
            kcal: 41,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
        ],
      },
      {
        text: "水果",
        children: [
          {
            text: "苹果",
            id: "apple1",
            img: "/images/晚餐.png",
            kcal: 52,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "橙子",
            id: "orange",
            img: "/images/晚餐.png",
            kcal: 47,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "香蕉",
            id: "banana",
            img: "/images/晚餐.png",
            kcal: 89,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
        ],
      },
      {
        text: "调料",
        children: [
          {
            text: "盐",
            id: "salt",
            img: "/images/其他.png",
            kcal: 0,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
          {
            text: "油",
            id: "oil",
            img: "/images/其他.png",
            kcal: 884,
            protain: 10,
            fat: 20,
            carbohydrate: 30,
          },
        ],
      },
    ],

    // 当前显示的食物列表
    currentFoodList: [],

    // 当前选中的食物
    selectedFood: null,
    // 当前输入的数量（克）
    currentWeight: 100,
    // 当前计算出的卡路里
    currentCalories: 0,

    // 已选择的食物列表
    selectedFoods: [],

    // 弹窗显示状态
    foodDetailShow: false,
    foodListShow: false,

    // 搜索关键词
    searchKeyword: "",

    // 每日卡路里目标
    dailyCalorieTarget: 1234,
    totalCal: 0,

    // 树形选择器相关
    mainActiveIndex: 0,
    activeId: null,
  },

  // 显示餐次下拉菜单
  showMealDropdown() {
    this.setData({
      mealDropdownShow: !this.data.mealDropdownShow,
    });
  },

  // 切换餐次
  onMealChange(e) {
    const value = e.currentTarget.dataset.value;
    this.setData({
      mealType: value,
      mealDropdownShow: false,
    });
  },

  onFoodTap(e) {
    const foodName = this.data.selectedFood.text;
    const foodImage = this.data.selectedFood.img;

    // 跳转到食物详情页面
    wx.navigateTo({
      url: `/pages/foodInfo/foodInfo?name=${encodeURIComponent(
        foodName
      )}&image=${encodeURIComponent(foodImage)}`,
    });
  },

  // 搜索食物
  onSearch(e) {
    const searchKeyword = e.detail.value;
    this.setData({
      searchKeyword: searchKeyword,
    });

    if (!searchKeyword.trim()) {
      return;
    }

    // 遍历"全部"分类的children列表
    const allFoods = this.data.foodCategories[0].children;
    const foundFood = allFoods.find((food) => food.text === searchKeyword);

    if (foundFood) {
      // 找到食物，显示详情弹窗
      this.setData({
        selectedFood: foundFood,
        currentWeight: 100,
        currentCalories: foundFood.kcal,
        foodDetailShow: true,
      });
    } else {
      // 没找到食物，显示提示
      wx.showToast({
        title: "还没有这个食物哦~",
        icon: "none",
        duration: 2000,
      });
    }
  },

  // 点击分类
  onCategoryClick(e) {
    const index = e.currentTarget.dataset.index;
    const category = this.data.foodCategories[index];

    this.setData({
      mainActiveIndex: index,
      currentFoodList: category.children,
    });
  },

  // 点击食物项
  onFoodClick(e) {
    const food = e.currentTarget.dataset.food;

    // 安全检查
    if (!food) {
      console.error("食物数据不存在");
      return;
    }

    // 检查是否已经选择过这个食物
    const existingIndex = this.data.selectedFoods.findIndex(
      (item) => item && item.id === food.id
    );

    if (existingIndex >= 0) {
      // 如果已经存在，编辑现有项
      const existingFood = this.data.selectedFoods[existingIndex];
      this.setData({
        selectedFood: food,
        currentWeight: existingFood.weight || 100,
        currentCalories: existingFood.calories || food.kcal,
        foodDetailShow: true,
      });
    } else {
      // 如果是新食物，设置默认值
      this.setData({
        selectedFood: food,
        currentWeight: 100,
        currentCalories: food.kcal,
        foodDetailShow: true,
      });
    }
  },

  // 输入重量变化
  onWeightChange(e) {
    const weight = parseFloat(e.detail.value) || 0;
    const calories = Math.round((weight / 100) * this.data.selectedFood.kcal);

    this.setData({
      currentWeight: weight,
      currentCalories: calories,
    });
  },

  // 添加食物
  onAddFood() {
    const { selectedFood, currentWeight, currentCalories, selectedFoods } =
      this.data;

    // 安全检查
    if (!selectedFood) {
      console.error("没有选中的食物");
      return;
    }

    console.log("添加食物:", selectedFood);
    console.log("当前重量:", currentWeight);
    console.log("当前卡路里:", currentCalories);
    console.log("现有食物列表:", selectedFoods);

    // 检查是否已经存在
    const existingIndex = selectedFoods.findIndex(
      (item) => item && item.id === selectedFood.id
    );

    let newSelectedFoods;
    if (existingIndex >= 0) {
      // 更新现有项
      console.log("更新现有食物，索引:", existingIndex);
      newSelectedFoods = [...selectedFoods];
      newSelectedFoods[existingIndex] = {
        ...selectedFood,
        weight: currentWeight || 100,
        calories: currentCalories || selectedFood.kcal,
      };
    } else {
      // 添加新项
      console.log("添加新食物");
      newSelectedFoods = [
        ...selectedFoods,
        {
          ...selectedFood,
          weight: currentWeight || 100,
          calories: currentCalories || selectedFood.kcal,
        },
      ];
    }

    console.log("新的食物列表:", newSelectedFoods);

    this.setData({
      selectedFoods: newSelectedFoods,
      foodDetailShow: false,
    });
    const totalCal = this.getTotalCalories();
    const totalProtein = this.getTotalProtein();
    const totalFat = this.getTotalFat();
    const totalCarbohydrate = this.getTotalCarbohydrate();
    this.setData({
      totalCal,
      totalProtein,
      totalFat,
      totalCarbohydrate,
    });
    console.log(this.data.selectedFoods);
  },

  // 删除食物
  onDeleteFood(e) {
    const index = e.currentTarget.dataset.index;

    // 安全检查
    if (index < 0 || index >= this.data.selectedFoods.length) {
      console.error("删除索引无效:", index);
      return;
    }

    const newSelectedFoods = this.data.selectedFoods.filter(
      (_, i) => i !== index
    );

    this.setData({
      selectedFoods: newSelectedFoods,
    });
    const totalCal = this.getTotalCalories();
    const totalProtein = this.getTotalProtein();
    const totalFat = this.getTotalFat();
    const totalCarbohydrate = this.getTotalCarbohydrate();
    this.setData({
      totalCal,
      totalProtein,
      totalFat,
      totalCarbohydrate,
    });
  },

  // 编辑食物
  onEditFood(e) {
    const index = e.currentTarget.dataset.index;
    console.log("编辑食物，索引:", index);
    console.log("当前食物列表:", this.data.selectedFoods);

    const food = this.data.selectedFoods[index];

    // 安全检查，确保食物存在
    if (!food) {
      console.error("食物不存在，索引:", index);
      console.error("食物列表长度:", this.data.selectedFoods.length);
      return;
    }

    console.log("找到食物:", food);

    this.setData({
      selectedFood: food,
      currentWeight: food.weight || 100,
      currentCalories: food.calories || food.kcal,
      foodDetailShow: true,
    });
  },

  // 显示食物列表弹窗
  showFoodList() {
    this.setData({
      foodListShow: true,
    });
  },

  // 关闭食物列表弹窗
  closeFoodList() {
    this.setData({
      foodListShow: false,
    });
  },

  // 计算总卡路里
  getTotalCalories() {
    console.log("计算总卡路里，食物列表:", this.data.selectedFoods);
    const total = this.data.selectedFoods.reduce((total, food) => {
      const calories = food && food.calories ? food.calories : 0;
      console.log("食物:", food?.text, "卡路里:", calories);
      return total + calories;
    }, 0);
    console.log("总卡路里:", total);
    return total;
  },

  //计算总蛋白质
  getTotalProtein() {
    console.log("计算总蛋白质，食物列表:", this.data.selectedFoods);
    const total = this.data.selectedFoods.reduce((total, food) => {
      const protein = food && food.protain ? food.protain : 0;
      console.log("食物:", food?.text, "蛋白质:", protein);
      return total + protein;
    }, 0);
    console.log("总蛋白质:", total);
    return total;
  },

  //计算总脂肪
  getTotalFat() {
    console.log("计算总脂肪，食物列表:", this.data.selectedFoods);
    const total = this.data.selectedFoods.reduce((total, food) => {
      const fat = food && food.fat ? food.fat : 0;
      console.log("食物:", food?.text, "脂肪:", fat);
      return total + fat;
    }, 0);
    console.log("总脂肪:", total);
    return total;
  },

  //计算总碳水化合物
  getTotalCarbohydrate() {
    console.log("计算总碳水化合物，食物列表:", this.data.selectedFoods);
    const total = this.data.selectedFoods.reduce((total, food) => {
      const carbohydrate = food && food.carbohydrate ? food.carbohydrate : 0;
      console.log("食物:", food?.text, "碳水化合物:", carbohydrate);
      return total + carbohydrate;
    }, 0);
    console.log("总碳水化合物:", total);
    return total;
  },

  // 确认选择
  onConfirm() {
    const {
      selectedFoods,
      mealType,
      totalCal,
      totalProtein,
      totalFat,
      totalCarbohydrate,
    } = this.data;

    if (selectedFoods.length === 0) {
      wx.showToast({
        title: "请先选择食物",
        icon: "none",
      });
      return;
    }

    // 根据餐次确定存储键名
    let storageKey;
    switch (mealType) {
      case "早餐":
        storageKey = "zaocanRecord";
        break;
      case "午餐":
        storageKey = "wucanRecord";
        break;
      case "晚餐":
        storageKey = "wancanRecord";
        break;
      case "其他":
        storageKey = "qitaRecord";
        break;
      default:
        storageKey = "qitaRecord";
    }

    // 获取现有数据
    let existingData = wx.getStorageSync(storageKey) || {
      totalCal: 0,
      totalProtein: 0,
      totalFat: 0,
      totalCarbohydrate: 0,
      selectedFoods: [],
    };

    // 合并数据
    const newData = {
      totalCal: existingData.totalCal + totalCal,
      totalProtein: existingData.totalProtein + totalProtein,
      totalFat: existingData.totalFat + totalFat,
      totalCarbohydrate: existingData.totalCarbohydrate + totalCarbohydrate,
      selectedFoods: [...existingData.selectedFoods, ...selectedFoods],
    };

    // 保存到本地存储
    wx.setStorageSync(storageKey, newData);

    console.log(`${mealType}记录数据:`, newData);

    wx.showToast({
      title: "记录成功",
      icon: "success",
    });

    // 清空当前选择
    this.setData({
      selectedFoods: [],
      totalCal: 0,
      totalProtein: 0,
      totalFat: 0,
      totalCarbohydrate: 0,
    });

    // wx.navigateBack();
  },

  // 树形选择器导航点击
  onClickNav(e) {
    this.setData({
      mainActiveIndex: e.detail.index,
    });
  },

  // 树形选择器项目点击
  onClickItem(e) {
    this.onFoodClick(e);
  },

  // 关闭食物详情弹窗
  onCloseFoodDetail() {
    this.setData({
      foodDetailShow: false,
    });
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 阻止事件冒泡
  },

  // 页面加载时初始化
  onLoad() {
    // 初始化显示全部食物
    this.setData({
      currentFoodList: this.data.foodCategories[0].children,
    });
  },
});
