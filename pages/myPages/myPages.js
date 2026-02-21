Page({
  //获取用户头像
  data: {
    avatarUrl: "",
    nickName: "",
    currentWeight: "~~",
    targetWeight: "~~",
    bmi: "~~",

    // 健康信息提示弹窗
    showHealthInfoPopup: false, // 是否显示健康信息填写提示弹窗
  },

  onLoad() {
    // 页面加载时初始化数据
    this.loadUserData();
  },

  //得到微信头像
  onLogin() {
    wx.navigateTo({
      url: "/pages/login/login",
    });
  },

  onShow() {
    //每次页面显示都要尝试读取本地存储
    this.loadUserData();
  },

  // 新增：统一加载用户数据的方法
  loadUserData() {
    const avatarUrl = wx.getStorageSync("avatarUrl");
    const nickName = wx.getStorageSync("nickName");

    if (avatarUrl && nickName) {
      this.setData({
        avatarUrl,
        nickName,
      });
    } else {
      // 如果没有用户信息，清空显示
      this.setData({
        avatarUrl: "",
        nickName: "",
      });
    }

    // 获取体重数据并计算BMI
    this.getWeightData();

    // 检查是否需要显示健康信息填写提示
    this.checkHealthInfoStatus();
  },

  // 获取体重数据并计算BMI
  getWeightData() {
    const currentWeight = wx.getStorageSync("wegith") || "~~";
    const targetWeight = wx.getStorageSync("wegith2") || "~~";
    const height = wx.getStorageSync("higth") || 0;

    let bmi = "~~";

    // 计算BMI：体重(kg) / 身高(m)²
    if (currentWeight !== "~~" && height > 0) {
      const weight = parseFloat(currentWeight);
      const heightInMeters = parseFloat(height) / 100;
      const bmiValue = weight / (heightInMeters * heightInMeters);
      bmi = bmiValue.toFixed(1); // 保留一位小数
    }

    this.setData({
      currentWeight: currentWeight,
      targetWeight: targetWeight,
      bmi: bmi,
    });
  },

  info() {
    wx.navigateTo({
      url: "/pages/myInfo/myInfo",
    });
  },

  onHeathClick() {
    wx.navigateTo({
      url: "/pages/testHeath/testHealth",
    });
  },

  onChoosePlanClick() {
    wx.navigateTo({
      url: "/pages/choosePlean/choosePlan",
    });
  },

  showDevelopingTip: function () {
    wx.showToast({
      title: "功能正在开发中~",
      icon: "none",
      duration: 2000,
    });
  },

  //退出登录
  onLogout() {
    wx.showModal({
      title: "确定退出",
      content: "确定要退出登录吗？",
      complete: (res) => {
        if (res.confirm) {
          wx.removeStorageSync("avatarUrl");
          wx.removeStorageSync("nickName");
          //更新页面数据
          this.setData({
            avatarUrl: "",
            nickName: "",
          });
          wx.showToast({
            title: "退出成功",
            icon: "success",
            duration: 2000,
          });
          console.log("用户已退出登录");
        }
      },
    });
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

  // 阻止事件冒泡
  stopPropagation() {
    // 阻止事件冒泡，防止点击弹窗内容时关闭弹窗
  },
});
