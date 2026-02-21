Component({
  data: {
    selected: 0,
    isBlack: false,
    list: [
      {
        pagePath: "/pages/index/index",
        text: "首页",
      },
      {
        pagePath: "/pages/myPages/myPages",
        text: "我的",
      },
      {
        pagePath: "/pages/search/search",
        text: "查询",
      }
      ,{
        pagePath: "/pages/community/community",
        text: "社区",
      }
    ],
  },
  attached() {
    const isBlack = wx.getStorageSync("isB");
    this.setData({ isBlack: false });
    // 组件每次加载时读取遮罩状态
  },
  methods: {
    toPut() {
      wx.navigateTo({
        url: "/pages/record/record",
      });
    },
    switchBlack() {
      const newVal = !this.data.isBlack;
      this.setData({ isBlack: newVal });
      wx.setStorageSync("isB", newVal);
      console.log("switch black", newVal);
    },
    switchTab: function (e) {
      //   console.log("前", this.data.isBlack);
      //   const isBlack = wx.getStorageSync("isB");
      //   this.setData({ isBlack });
      //   console.log("后", this.data.isBlack);
      //   console.log("switch tab");
      const path = e.currentTarget.dataset.path;
      wx.switchTab({ url: "/" + path.replace(/^\//, "") });
      console.log(path);
    },
  },
});
