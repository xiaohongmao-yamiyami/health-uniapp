
Page({

  data: {
    // 轮播图数据
    swiperList: [
      {
        id: 1,
        image: '/images/示例图3.jpg'
      },
      {
        id: 2,
        image: '/images/示例图片2jpg.jpg'
      },
      {
        id: 3,
        image: '/images/示例图4jpg.jpg'
      }
    ],
    // 分类弹窗显示状态
    showKindPop: false,
    // 当前选中的分类
    selectedCategory: '全部',
    // 当前选中的标签
    selectedTag: '',
    // 输入框的标签内容
    inputTag: '',
    // 分类数据
    categories: [
      { name: '全部', tags: ['#日常推荐', '#三明治', '#美好一天', '#牛肉粉食谱'] },
      { name: '食谱', tags: ['#食谱分享', '#三明治', '#早餐', '#午餐', '#晚餐'] },
      { name: '日常', tags: ['#日常推荐', '#美好一天', '#生活分享'] },
      { name: '健身', tags: ['#健身打卡', '#减脂餐', '#增肌'] },
      { name: '科普', tags: ['#营养知识', '#健康科普', '#饮食建议'] },
      { name: '其他', tags: ['#其他分享', '#心情日记'] }
    ],
    // 当前显示的标签列表
    currentTags: ['#日常推荐', '#三明治', '#美好一天', '#牛肉粉食谱'],
    // 所有社区动态数据
    allCommunityPosts: [
      {
        id: 1,
        type:'images',
        media:['/images/示例图片2jpg.jpg',
      '/images/示例图片.jpg','/images/示例图4jpg.jpg'],
        cover:'/images/示例图片2jpg.jpg',
        title: '美味的早餐噢~',
        tags: ['#日常推荐', '#三明治', '#美好一天'],
        likeCount: 110,
        collectCount: 120,
        isLiked: false,
        isCollected: false,
        authorAvatar: '/images/天水牛苹果.png',
        authorNickname: '中华小厨娘'
      },
      {
        id: 2,
        type:'video',
        media:['/images/视频素材.mp4'],
        cover:'/images/示例图4jpg.jpg',
        title: '我爱吃饭',
        tags: ['#三明治', '#美好一天'],
        likeCount: 85,
        collectCount: 95,
        isLiked: false,
        isCollected: false,
        authorAvatar: '/images/蛇果.jpg',
        authorNickname: '我是一个苹果'
      },
      {
        id: 3,
        type:'images',
        media:['/images/示例图3.jpg'],
        cover:'/images/示例图3.jpg',
        title: '你吃饭了吗~',
        tags: ['#日常推荐', '#三明治', '#美好一天', '#牛肉粉食谱'],
        likeCount: 156,
        collectCount: 89,
        isLiked: false,
        isCollected: false,
        authorAvatar: '/images/示例图片.jpg',
        authorNickname: '我是一个人'
      },
      {
        id: 4,
        type:'images',
        media:['/images/示例图3.jpg'],
        cover:'/images/示例图3.jpg',
        title: '健身餐分享',
        tags: ['#健身打卡', '#减脂餐'],
        likeCount: 203,
        collectCount: 167,
        isLiked: false,
        isCollected: false,
        authorAvatar: '/images/苹果醋.png',
        authorNickname: '我是个人'
      },
      {
        id: 5,
        type:'images',
        media:['/images/示例图片.jpg'],
        cover:'/images/示例图片.jpg',
        title: '营养知识科普',
        tags: ['#营养知识', '#健康科普'],
        likeCount: 78,
        collectCount: 134,
        isLiked: false,
        isCollected: false,
        authorAvatar: '/images/天水牛苹果.png',
        authorNickname: '营养师小王'
      }
    ],
    // 当前显示的社区动态数据
    communityPosts: [],
    //下拉刷新状态
    refreshing: false
  },

  // 页面加载时初始化
  onLoad(options) {
    console.log('页面加载，初始化数据');
    // 初始化时显示所有帖子
    this.setData({
      communityPosts: this.data.allCommunityPosts
    });
    console.log('初始化的帖子数量：', this.data.allCommunityPosts.length);
  },

  onInputChange(e){
    const inputValue = e.detail.value || '';
    console.log('输入的内容:', inputValue);

    this.setData({
      inputTag: inputValue
    });
    
    if (!inputValue.trim()) {
      this.setData({
        communityPosts: this.data.allCommunityPosts,
        selectedTag: ''
      });
      return;
    }
    
    this.filterPostsByInput(inputValue);
  },
  
  filterPostsByInput(inputValue){
    const filteredPosts = this.data.allCommunityPosts.filter(post => {
      const titleMatch = post.title.toLowerCase().includes(inputValue.toLowerCase());
      const tagMatch = post.tags.some(tag =>
        tag.toLowerCase().includes(inputValue.toLowerCase())
      );
      return titleMatch || tagMatch;
    });
    
    console.log(`根据"${inputValue}"过滤后的帖子数量:`, filteredPosts.length);
    this.setData({
      communityPosts: filteredPosts,
      selectedTag: inputValue
    });
  },

  // 显示分类弹窗
  showKindPopup() {
    this.setData({
      showKindPop: true
    });
  },

  // 隐藏分类弹窗
  hideKindPopup() {
    this.setData({
      showKindPop: false
    });
  },

  // 选择分类
  selectCategory(e) {
    const categoryName = e.currentTarget.dataset.name;
    const category = this.data.categories.find(item => item.name === categoryName);
    
    this.setData({
      selectedCategory: categoryName,
      currentTags: category.tags
    });
  },

  // 选择标签
  selectTag(e) {
    const tagName = e.currentTarget.dataset.tag;
    console.log('选中的标签：', tagName);
    
    this.setData({
      selectedTag: tagName,
      showKindPop: false,
      inputTag: tagName
    });
    
    // 根据选中的标签过滤社区动态
    this.filterCommunityPosts(tagName);
  },

  // 根据标签过滤社区动态
  filterCommunityPosts(tagName) {
    let filteredPosts = [];
    
    // 根据选中的标签过滤帖子
    filteredPosts = this.data.allCommunityPosts.filter(post => {
      const hasTag = post.tags.includes(tagName);
      console.log(`帖子${post.id}包含标签${tagName}：`, hasTag);
      return hasTag;
    });
    console.log(`过滤标签${tagName}后的帖子数量：`, filteredPosts.length);
    
    this.setData({
      communityPosts: filteredPosts
    });
    
    console.log('更新后的communityPosts数量：', this.data.communityPosts.length);
  },

  onSwiperChange(e) {
    console.log('当前轮播图索引：', e.detail.current);
  },

  // 点赞功能
  like(e) {
    const postId = e.currentTarget.dataset.id;
    console.log('点赞帖子ID：', postId);
    
    // 更新allCommunityPosts中的数据
    const allPosts = this.data.allCommunityPosts.map(post => {
      if (post.id == postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likeCount: post.isLiked ? post.likeCount - 1 : post.likeCount + 1
        };
      }
      return post;
    });
    
    // 更新communityPosts中的数据
    const currentPosts = this.data.communityPosts.map(post => {
      if (post.id == postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likeCount: post.isLiked ? post.likeCount - 1 : post.likeCount + 1
        };
      }
      return post;
    });
    
    this.setData({
      allCommunityPosts: allPosts,
      communityPosts: currentPosts
    });
  },

  // 收藏功能
  collect(e) {
    const postId = e.currentTarget.dataset.id;
    console.log('收藏帖子ID：', postId);
    
    // 更新allCommunityPosts中的数据
    const allPosts = this.data.allCommunityPosts.map(post => {
      if (post.id == postId) {
        return {
          ...post,
          isCollected: !post.isCollected,
          collectCount: post.isCollected ? post.collectCount - 1 : post.collectCount + 1
        };
      }
      return post;
    });
    
    // 更新communityPosts中的数据
    const currentPosts = this.data.communityPosts.map(post => {
      if (post.id == postId) {
        return {
          ...post,
          isCollected: !post.isCollected,
          collectCount: post.isCollected ? post.collectCount - 1 : post.collectCount + 1
        };
      }
      return post;
    });
    
    this.setData({
      allCommunityPosts: allPosts,
      communityPosts: currentPosts
    });
  },

  // 跳转到commun页面
  goToCommun(e) {
    const post = e.currentTarget.dataset.post;
    console.log('跳转到commun页面，帖子数据：', post);
    
    // 将帖子数据转换为URL参数
    const postData = encodeURIComponent(JSON.stringify(post));
    
    wx.navigateTo({
      url: `/pages/commun/commun?postData=${postData}`
    });
  },
  updataPostData(updatedPost){
    console.log('更新帖子数据：',updatedPost);

    const allPosts=this.data.allCommunityPosts.map(post=>{
      if(post.id===updatedPost.id){
        return updatedPost;
      }
      return post;
    });
    //更新communityPosts中数据
    const currentPosts=this.data.communityPosts.map(post=>{
      if(post.id===updatedPost.id){
        return updatedPost;
      }
      return post;
    });
    this.setData({
      allCommunityPosts:allPosts,
      communityPosts:currentPosts
    });
    console.log('帖子数据更新完成');
  },
  onClickPost(){
    wx.navigateTo({
      url: '/pages/put/put',
    })
  },
  //下拉刷新
  onRefresh(){
    console.log('开始下拉刷新');
    this.setData({
      refreshing:true
    });
    setTimeout(()=>{
      this.setData({
        communityPosts:this.data.allCommunityPosts,
        refreshing:false
      });
      wx.showToast({
        title: '刷新成功',
        icon:'success',
        duration:1000
      })
      console.log('下拉刷新完成');
    },1000);
  }
})