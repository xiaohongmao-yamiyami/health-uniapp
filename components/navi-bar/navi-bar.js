Component({
  data: {
    isBlack: false,
  },

  methods: {
    switchS: function () {
      const app = getApp();
      app.globalData.isShowShouye = !app.globalData.isShowShouye;
      app.globalData.isShowHaha;
    },
    switchBlack: function () {
      this.setData({
        isBlack: !this.data.isBlack,
      });
      console.log(this.data.isBlack);
    },
  },
  search(){
    wx.navigateTo({
      url: '/pages/search/search',
    })
  }
});
