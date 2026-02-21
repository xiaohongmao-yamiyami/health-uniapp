// pages/login/login.js
Page({
  data: {
    avatarUrl: "",
    nickName: "",
    isHidden: false,
    isLogin: false,
  },

  onLoad() {
    // 页面加载时检查本地存储中是否已有用户信息
    this.checkExistingUser();
  },

  onReady() {
    this.checkAuthSuccess();
  },

  onShow() {
    this.checkAuthSuccess();
    const avatarUrl = wx.getStorageSync("avatarUrl");
    const nickName = wx.getStorageSync("nickName");

    // 如果本地存储中有用户信息，更新页面数据
    if (avatarUrl && nickName) {
      this.setData({
        avatarUrl: avatarUrl,
        nickName: nickName,
      });
    }
  },

  // 新增：检查本地存储中是否已有用户信息
  checkExistingUser() {
    const avatarUrl = wx.getStorageSync("avatarUrl");
    const nickName = wx.getStorageSync("nickName");

    if (avatarUrl && nickName) {
      // 如果本地存储中已有用户信息，直接设置到页面数据中
      this.setData({
        avatarUrl: avatarUrl,
        nickName: nickName,
      });

      // 延迟执行checkAuthSuccess，确保数据已设置完成
      setTimeout(() => {
        this.checkAuthSuccess();
      }, 100);
    }
  },

  getAvatar(e) {
    console.log("头像选择事件：", e);
    this.setData({
      avatarUrl: e.detail.avatarUrl,
    });
    try {
      // 检查是否有错误
      if (e.detail.errMsg && e.detail.errMsg !== "chooseAvatar:ok") {
        console.error("选择头像失败：", e.detail.errMsg);
        wx.showToast({
          title: "选择头像失败，请重试",
          icon: "error",
          duration: 2000,
        });
        return;
      }

      // 检查是否有头像URL
      if (!e.detail.avatarUrl) {
        console.error("未获取到头像URL");
        wx.showToast({
          title: "未获取到头像，请重试",
          icon: "error",
          duration: 2000,
        });
        return;
      }

      // 验证头像URL格式
      const avatarUrl = e.detail.avatarUrl;
      if (typeof avatarUrl !== "string" || avatarUrl.length === 0) {
        console.error("头像URL格式错误：", avatarUrl);
        wx.showToast({
          title: "头像格式错误，请重试",
          icon: "error",
          duration: 2000,
        });
        return;
      }

      // 直接设置头像URL（简化处理，避免文件路径问题）
      this.setData({
        avatarUrl: avatarUrl,
      });

      console.log("头像设置成功：", avatarUrl);

      // 显示成功提示
      wx.showToast({
        title: "头像设置成功",
        icon: "success",
        duration: 1500,
      });
    } catch (error) {
      console.error("处理头像选择时发生错误：", error);
      wx.showToast({
        title: "处理头像时发生错误，请重试",
        icon: "error",
        duration: 2000,
      });
    }
  },

  // 图片加载错误处理
  onImageError(e) {
    console.error("图片加载失败：", e);
    wx.showToast({
      title: "头像加载失败，请重新选择",
      icon: "error",
      duration: 2000,
    });
    // 清除错误的头像URL
    this.setData({
      avatarUrl: "",
    });
  },

  // 图片加载成功处理
  onImageLoad(e) {
    console.log("图片加载成功：", e);
  },

  getName(e) {
    console.log(e);
    const nickName = e.detail.value;
    if (nickName.length > 9) {
      wx.showToast({
        title: "昵称最多9个字",
        icon: "error",
        duration: 2000,
      });
      return;
    }
    this.setData({
      nickName: nickName,
    });
  },

  checkAuthSuccess() {
    if (this.data.avatarUrl && this.data.nickName) {
      if (this.data.nickName.length > 9) {
        wx.showToast({
          title: "昵称最多9个字符",
          icon: "error",
          duration: 2000,
        });
        return;
      }
      wx.setStorageSync("avatarUrl", this.data.avatarUrl);
      wx.setStorageSync("nickName", this.data.nickName);
      wx.showToast({
        title: "授权成功",
        icon: "success",
        duration: 1500,
        mask: true,
        success: () => {
          setTimeout(() => {
            wx.redirectTo({
              url: "/pages/myInfo/myInfo",
            });
          }, 1500);
        },
      });
    }
  },

  onInputBlur(e) {
    const nickName = e.detail.value;
    if (nickName.length > 9) {
      wx.showToast({
        title: "昵称最多9个字",
        icon: "error",
        duration: 2000,
      });
      return;
    }
    this.setData(
      {
        nickName: nickName,
      },
      () => {
        this.checkAuthSuccess();
      }
    );
  },
  popNo() {
    this.setData({
      isHidden: true,
    });
  },
  onClickLogin() {
    this.setData({
      isHidden: false,
    });
  },
  popYes() {
    let avatarUrl = this.data.avatarUrl;
    let nickName = this.data.nickName;

    if (!avatarUrl) {
      wx.showToast({
        title: "请获取头像",
        icon: "error",
      });
      return;
    }
    if (!nickName) {
      wx.showToast({
        title: "请获取昵称",
        icon: "error",
      });
      return;
    }
    wx.setStorageSync("avatarUrl", this.data.avatarUrl);
    wx.setStorageSync("nickName", this.data.nickName);
    this.setData({
      isHidden: true,
      isLogin: true,
    });
  },
});
