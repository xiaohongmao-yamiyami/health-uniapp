Page({
  data: {
    searchKeyword: "", // 搜索关键字
    selectedCategory: "", // 已选择的类别
    selectedImages: [], // 已选择的图片列表
    // 构造话题选择的树形数据，左边是类别，右边是对应类别下的 tag
    topicTreeData: [
      {
        text: "健身",
        children: [
          { text: "力量训练", id: "fitness_1" },
          { text: "有氧运动", id: "fitness_2" },
          { text: "瑜伽", id: "fitness_3" },
        ],
      },
      {
        text: "食谱",
        children: [
          { text: "减脂餐", id: "diet_1" },
          { text: "增肌餐", id: "diet_2" },
          { text: "营养搭配", id: "diet_3" },
        ],
      },
      {
        text: "日常",
        children: [
          { text: "生活记录", id: "daily_1" },
          { text: "心情分享", id: "daily_2" },
          { text: "健康习惯", id: "daily_3" },
        ],
      },
      {
        text: "科普",
        children: [
          { text: "健康知识", id: "science_1" },
          { text: "运动技巧", id: "science_2" },
          { text: "营养学", id: "science_3" },
        ],
      },
      {
        text: "其他",
        children: [
          { text: "经验分享", id: "other_1" },
          { text: "问题讨论", id: "other_2" },
          { text: "其他话题", id: "other_3" },
        ],
      },
    ],
    topicPickerShow: false, // 话题选择弹窗显示状态
    mainActiveIndex: 0, // 左边导航选中的索引
    activeId: 1, // 右边选中的 tag 的 id（这里简单用索引，也可自定义）
    selectedTopicInfo: "", // 显示已选的话题信息（类别 + tag）
    moodContent: "", // 心情文字内容
    canPublish: false, // 是否可发表
  },

  // 选择图片
  chooseImage() {
    const maxCount = 9 - this.data.selectedImages.length;
    wx.chooseImage({
      count: maxCount,
      sizeType: ["original", "compressed"],
      sourceType: ["album", "camera"],
      success: (res) => {
        this.setData({
          selectedImages: this.data.selectedImages.concat(res.tempFilePaths),
        });
      },
    });
  },

  // 删除图片
  deleteImage(e) {
    const index = e.currentTarget.dataset.index;
    const newImages = this.data.selectedImages.filter((_, i) => i !== index);
    this.setData({
      selectedImages: newImages,
    });
  },

  // 打开话题选择弹窗
  openTopicPicker() {
    this.setData({
      topicPickerShow: true,
    });
  },

  // 关闭话题选择弹窗
  closeTopicPicker() {
    this.setData({
      topicPickerShow: false,
    });
  },

  // 点击左边导航（类别）
  onClickNav(e) {
    console.log("选中的导航:", e.detail);
    this.setData({
      mainActiveIndex: e.detail.index,
    });
  },

  // 点击右边 item（tag）
  onClickItem(e) {
    const { mainActiveIndex } = this.data;
    console.log("选中的item:", e.detail);
    const selectedCategory = this.data.topicTreeData[mainActiveIndex].text;
    const selectedTag = e.detail.text; // 直接使用传递过来的item对象的text属性
    this.setData({
      selectedTopicInfo: `${selectedCategory} - ${selectedTag}`,
      activeId: e.detail.id,
      selectedCategory,
      topicPickerShow: false,
    });
    this.checkCanPublish();
  },

  // 输入心情内容
  onMoodInput(e) {
    this.setData({
      moodContent: e.detail.value,
    });
    this.checkCanPublish();
  },

  // 检查是否可发表
  checkCanPublish() {
    const hasMood = this.data.moodContent.trim().length > 0;
    const hasTopic = this.data.selectedTopicInfo !== "";
    this.setData({
      canPublish: hasMood && hasTopic,
    });
  },

  onCancel() {
    wx.navigateBack();
  },

  onPublish() {
    if (this.data.canPublish) {
      // 可在这里处理发表逻辑，比如上传图片、文字、话题等信息到服务器
      wx.showToast({
        title: "功能正在开发中~",
        icon: "none",
        duration: 2000,
      });
    } else {
      wx.showToast({
        title: "请完善心情和话题内容",
        icon: "none",
      });
    }
  },

  toRecord() {
    wx.navigateTo({
      url: "/pages/record/record",
    });
  },

  onTitleInput(e) {
    console.log("搜索关键字:", e.detail.value);
    this.setData({
      searchKeyword: e.detail.value,
    });
  },
});
