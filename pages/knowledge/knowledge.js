// pages/knowledge/knowledge.js
Page({
  data: {
    title: "",
    content: "",
    publishTime: "",
    img: "",
  },

  onLoad(options) {
    // 从URL参数中获取数据
    const { title, content, publishTime, img } = options;

    this.setData({
      title: decodeURIComponent(title || ""),
      content: decodeURIComponent(content || ""),
      publishTime: decodeURIComponent(publishTime || ""),
      img: decodeURIComponent(img || ""),
    });
  },
});
