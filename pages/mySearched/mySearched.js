
Page({
  data: {
    searchKeyword: '', // 搜索关键词
    foodList: [], // 食物列表
    loading: false
  },
  onLoad(options) {
    if (options.keyword) {
      const keyword = decodeURIComponent(options.keyword);
      this.setData({
        searchKeyword: keyword
      });
      this.searchFood(keyword);
    }
  },

  // 搜索食物
  searchFood(keyword) {
    this.setData({
      loading: true
    });

    // 模拟搜索逻辑，根据关键词返回相应的食物信息
    const foodData = this.getFoodDataByKeyword(keyword);
    
    setTimeout(() => {
      this.setData({
        foodList: foodData,
        loading: false
      });
    }, 500);
  },

  // 根据关键词获取食物数据
  getFoodDataByKeyword(keyword) {
    const foodDatabase = {
      '苹果': [
        {
          name: '红富士苹果',
          image: '/images/红富士.png',
          description: '红富士苹果，口感脆甜，营养丰富'
        },
        {
          name: '青苹果',
          image: '/images/青苹果jpg.jpg',
          description: '青苹果，酸甜可口，富含维生素C'
        },
        {
          name: '蛇果',
          image: '/images/蛇果.jpg',
          description: '蛇果，色泽鲜艳，口感细腻'
        },
        {
          name:'丑苹果',
          image:'/images/丑苹果.jpg',
          description:'丑苹果，味道鲜美'
        },
        {
          name:'嘎啦苹果',
          image:'/images/嘎啦苹果.jpg'
        },
        {
          name:'天水牛苹果',
          image:'/images/天水牛苹果.png'
        },
        {
          name:'苹果派',
          image:'/images/苹果派jpg.jpg'
        }
      ],
      '牛肉': [
        {
          name: '牛里脊',
          image: '/images/牛肉.jpg', // 使用现有图片
          description: '牛里脊，肉质鲜嫩，适合煎炒'
        },
        {
          name: '牛腩',
          image: '/images/牛腩.jpg',
          description: '牛腩，适合炖煮，口感醇厚'
        }
      ],
      '羊肉': [
        {
          name: '羊排',
          image: '/images/红富士.png',
          description: '羊排，肉质鲜美，营养丰富'
        }
      ],
      '西瓜': [
        {
          name: '无籽西瓜',
          image: '/images/青苹果jpg.jpg',
          description: '无籽西瓜，清甜多汁，解暑佳品'
        }
      ],
      '鸡肉':[
        {
          name:'鸡肉',
          image:'/images/鸡肉.jpg',
          description:'健康食物'
        },
        {
          name:'鸡胸肉',
          image:'/images/鸡胸肉.jpg',
          description:'减脂好物'
        }
      ],
      '橙子':[
        {
          name:'橙子',
          image:'/images/橙子.jpg',
        },
      ],
      '香蕉':[
        {
          name:'香蕉',
          image:'/images/香蕉.jpg'
        },
        {
          name:'芭蕉',
          image:'/images/芭蕉.jpg',
          description:'香甜'
        }
      ],
      '蛋':[
        {
          name:'鸡蛋',
          image:'/images/鸡蛋.jpg',
          description:'营养价值高，富含蛋白质'
        }
      ],
      '米饭':[
        {
          name:'米饭',
          image:'/images/米饭.jpg',
          description:'碳水化合物'
        }
      ],
      '面包':[
        {
          name:'小麦面包',
          image:'/images/面包.jpg'
        }
      ]
    };

    // 模糊匹配关键词
    for (let key in foodDatabase) {
      if (keyword.includes(key) || key.includes(keyword)) {
        return foodDatabase[key];
      }
    }

    // 如果没有找到匹配的食物，返回默认数据
    return [
      {
        name: keyword,
        image: '/images/红富士.png',
        description: `关于${keyword}的营养信息`
      }
    ];
  },

  // 点击食物项
  onFoodTap(e) {
    const foodName = e.currentTarget.dataset.name;
    const foodImage = e.currentTarget.dataset.image;
    
    // 跳转到食物详情页面
    wx.navigateTo({
      url: `/pages/foodInfo/foodInfo?name=${encodeURIComponent(foodName)}&image=${encodeURIComponent(foodImage)}`
    });
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },

  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {

  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})