
Page({

  data: {
    searchValue: '', // 搜索输入值
    historyList: [], // 历史搜索记录
    recommendList: ['牛肉', '米饭', '苹果'] // 推荐搜索列表
  },

  onLoad(options) {
    // 从本地存储获取历史记录
    this.loadHistory();
  },

  // 输入框输入事件
  onInputChange(e) {
    this.setData({
      searchValue: e.detail.value
    });
  },

  // 搜索按钮点击事件
  onSearch() {
    const searchValue = this.data.searchValue.trim();
    if (!searchValue) {
      wx.showToast({
        title: '请输入搜索内容',
        icon: 'none'
      });
      return;
    }

    // 添加到历史记录
    this.addToHistory(searchValue);
    
    // 跳转到搜索结果页面
    wx.navigateTo({
      url: `/pages/mySearched/mySearched?keyword=${encodeURIComponent(searchValue)}`
    });
  },

  // 历史记录点击事件
  onHistoryTap(e) {
    const keyword = e.currentTarget.dataset.keyword;
    this.setData({
      searchValue: keyword
    });
    this.onSearch();
  },

  // 推荐搜索点击事件
  onRecommendTap(e) {
    const keyword = e.currentTarget.dataset.keyword;
    this.setData({
      searchValue: keyword
    });
    this.onSearch();
  },

  // 清空历史记录
  onClearHistory() {
    wx.showModal({
      title: '提示',
      content: '确定要清空历史记录吗？',
      success: (res) => {
        if (res.confirm) {
          wx.removeStorageSync('searchHistory');
          this.setData({
            historyList: []
          });
          wx.showToast({
            title: '已清空',
            icon: 'success'
          });
        }
      }
    });
  },

  // 添加历史记录
  addToHistory(keyword) {
    let historyList = wx.getStorageSync('searchHistory') || [];
    
    // 如果已存在，先移除
    historyList = historyList.filter(item => item !== keyword);
    
    // 添加到开头
    historyList.unshift(keyword);
    
    // 限制历史记录数量为10条
    if (historyList.length > 10) {
      historyList = historyList.slice(0, 10);
    }
    
    // 保存到本地存储
    wx.setStorageSync('searchHistory', historyList);
    
    // 更新页面数据
    this.setData({
      historyList: historyList
    });
  },

  // 加载历史记录
  loadHistory() {
    const historyList = wx.getStorageSync('searchHistory') || [];
    this.setData({
      historyList: historyList
    });
  }
})