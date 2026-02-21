// pages/todayEat/todayEat.js
Page({
  data: {
    // 用户基本信息
    weight: 50, // 体重50kg
    dailyCalorieTarget: 2000, // 每日最大总热量2000kcal

    // 近30天平均营养摄入（写死的数据）
    averageNutrition: {
      protein: 123, // 蛋白质摄入
      fat: 456, // 脂肪摄入
      carbs: 789, // 碳水化合物摄入
      calories: 1234, // 总卡路里
    },

    // 推荐标签列表
    recommendedTags: [],

    // 食谱列表
    recipeList: [
      {
        id: 1,
        name: "蔬菜沙拉",
        image: "/images/早餐.png",
        ingredients: [
          { name: "生菜", weight: 100 },
          { name: "胡萝卜", weight: 100 },
          { name: "黄瓜", weight: 100 },
          { name: "西红柿", weight: 50 },
          { name: "橄榄油", weight: 10 },
        ],
        totalCalories: 120,
        method: "1. 将所有蔬菜洗净切块\n2. 加入橄榄油拌匀\n3. 撒上适量盐调味",
        tags: ["低蛋白", "少油", "低卡"],
        isLiked: false,
      },
      {
        id: 2,
        name: "鸡胸肉沙拉",
        image: "/images/午餐.png",
        ingredients: [
          { name: "鸡胸肉", weight: 150 },
          { name: "生菜", weight: 100 },
          { name: "胡萝卜", weight: 50 },
          { name: "黄瓜", weight: 50 },
        ],
        totalCalories: 280,
        method: "1. 鸡胸肉煎熟切块\n2. 蔬菜洗净切块\n3. 混合拌匀即可",
        tags: ["高蛋白", "少油", "低卡"],
        isLiked: false,
      },
      {
        id: 3,
        name: "燕麦粥",
        image: "/images/晚餐.png",
        ingredients: [
          { name: "燕麦", weight: 50 },
          { name: "牛奶", weight: 200 },
          { name: "蜂蜜", weight: 10 },
        ],
        totalCalories: 180,
        method: "1. 燕麦和牛奶放入锅中\n2. 小火煮至粘稠\n3. 加入蜂蜜调味",
        tags: ["高碳水", "低蛋白", "低卡"],
        isLiked: false,
      },
    ],

    // 筛选后的推荐食谱
    recommendedRecipes: [],

    // 评论相关
    commentPopupShow: false,
    currentComment: "",
    currentCommentIndex: -1,

    // 分享相关
    sharePopupShow: false,
    currentShareIndex: -1,
    currentSharedRecipe: null, // 当前要分享的食谱数据
    shareOptions: [
      { type: "friend", name: "分享给好友", icon: "/images/朋友.png" },
      {
        type: "timeline",
        name: "分享到朋友圈",
        icon: "/images/朋友圈.png",
      },
      { type: "copy", name: "复制链接", icon: "/images/复制.png" },
    ],
  },

  onLoad(options) {
    this.calculateRecommendedTags();
    this.filterRecommendedRecipes();

    // 处理分享链接参数
    if (options && options.recipeId) {
      this.handleSharedRecipe(options.recipeId);
    }
  },

  // 计算推荐标签
  calculateRecommendedTags() {
    const { weight, dailyCalorieTarget, averageNutrition } = this.data;
    const tags = [];

    // 计算蛋白质区间
    const proteinMin = weight * 1; // 50g
    const proteinMax = weight * 1.6; // 80g

    if (averageNutrition.protein > proteinMax) {
      tags.push("低蛋白");
    } else if (averageNutrition.protein < proteinMin) {
      tags.push("高蛋白");
    }

    // 计算脂肪区间（每日总热量的20%-30%）
    const fatMin = (dailyCalorieTarget * 0.2) / 9; // 脂肪每克9卡路里
    const fatMax = (dailyCalorieTarget * 0.3) / 9;

    if (averageNutrition.fat > fatMax) {
      tags.push("少油");
    } else if (averageNutrition.fat < fatMin) {
      tags.push("高脂");
    }

    // 计算碳水区间（每日总热量的45%-65%）
    const carbsMin = (dailyCalorieTarget * 0.45) / 4; // 碳水每克4卡路里
    const carbsMax = (dailyCalorieTarget * 0.65) / 4;

    if (averageNutrition.carbs > carbsMax) {
      tags.push("低碳水");
    } else if (averageNutrition.carbs < carbsMin) {
      tags.push("高碳水");
    }

    // 检查总热量
    if (averageNutrition.calories > dailyCalorieTarget) {
      tags.push("低卡");
    }

    this.setData({
      recommendedTags: tags,
    });

    console.log("推荐标签:", tags);
  },

  // 筛选推荐食谱
  filterRecommendedRecipes() {
    const { recipeList, recommendedTags } = this.data;

    // 筛选包含推荐标签的食谱
    const filteredRecipes = recipeList.filter((recipe) => {
      return recipe.tags.some((tag) => recommendedTags.includes(tag));
    });

    // 最多显示3个食谱
    const recommendedRecipes = filteredRecipes.slice(0, 3);

    this.setData({
      recommendedRecipes: recommendedRecipes,
    });

    console.log("推荐食谱:", recommendedRecipes);
  },

  // 切换喜欢状态
  onToggleLike(e) {
    const index = e.currentTarget.dataset.index;
    const { recommendedRecipes } = this.data;

    // 更新喜欢状态
    const newRecipes = [...recommendedRecipes];
    newRecipes[index].isLiked = !newRecipes[index].isLiked;

    this.setData({
      recommendedRecipes: newRecipes,
    });
  },

  // 显示评论弹窗
  onComment(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      commentPopupShow: true,
      currentCommentIndex: index,
      currentComment: "",
    });
  },

  // 输入评论
  onCommentInput(e) {
    const value = e.detail.value;
    // 限制50个字
    if (value.length <= 50) {
      this.setData({
        currentComment: value,
      });
    }
  },

  // 确认评论
  onConfirmComment() {
    const { currentComment, currentCommentIndex, recommendedRecipes } =
      this.data;

    if (!currentComment.trim()) {
      wx.showToast({
        title: "请输入评论内容",
        icon: "none",
      });
      return;
    }

    // 更新对应食谱的评论
    const newRecipes = [...recommendedRecipes];
    if (!newRecipes[currentCommentIndex].comments) {
      newRecipes[currentCommentIndex].comments = [];
    }

    newRecipes[currentCommentIndex].comments.push({
      id: Date.now(),
      content: currentComment,
      time: new Date().toLocaleString(),
    });

    this.setData({
      recommendedRecipes: newRecipes,
      commentPopupShow: false,
      currentComment: "",
      currentCommentIndex: -1,
    });

    wx.showToast({
      title: "评论成功",
      icon: "success",
    });
  },

  // 取消评论
  onCancelComment() {
    this.setData({
      commentPopupShow: false,
      currentComment: "",
      currentCommentIndex: -1,
    });
  },

  // 分享功能 - 显示分享选项弹窗
  onShare(e) {
    const index = e.currentTarget.dataset.index;
    this.setData({
      sharePopupShow: true,
      currentShareIndex: index,
    });
  },

  // 处理分享选项
  onShareOption(e) {
    const shareType = e.currentTarget.dataset.type;
    const { currentShareIndex, recommendedRecipes } = this.data;

    if (currentShareIndex === -1 || !recommendedRecipes[currentShareIndex]) {
      wx.showToast({
        title: "分享失败",
        icon: "error",
      });
      return;
    }

    const recipe = recommendedRecipes[currentShareIndex];

    switch (shareType) {
      case "friend":
        this.shareToFriend(recipe);
        break;
      case "timeline":
        this.shareToTimeline(recipe);
        break;
      case "copy":
        this.copyShareLink(recipe);
        break;
    }

    // 关闭分享弹窗
    this.setData({
      sharePopupShow: false,
      currentShareIndex: -1,
    });
  },

  // 分享给微信好友 - 使用微信小程序正确的分享方式
  shareToFriend(recipe) {
    // 设置当前要分享的食谱数据
    this.setData({
      currentSharedRecipe: recipe,
    });

    // 显示分享菜单
    wx.showShareMenu({
      withShareTicket: true,
      showShareItems: ["shareAppMessage"],
      success: (res) => {
        wx.showToast({
          title: "请点击右上角分享",
          icon: "none",
          duration: 2000,
        });
        this.recordShareActivity("friend", recipe.id);
      },
      fail: (err) => {
        console.error("显示分享菜单失败:", err);
        wx.showToast({
          title: "分享功能暂不可用",
          icon: "error",
        });
      },
    });
  },

  // 分享到朋友圈 - 引导用户使用右上角菜单
  shareToTimeline(recipe) {
    // 设置当前要分享的食谱数据
    this.setData({
      currentSharedRecipe: recipe,
    });

    // 显示分享菜单，包含朋友圈选项
    wx.showShareMenu({
      withShareTicket: true,
      showShareItems: ["shareAppMessage", "shareTimeline"],
      success: (res) => {
        wx.showToast({
          title: "请点击右上角分享到朋友圈",
          icon: "none",
          duration: 2000,
        });
        this.recordShareActivity("timeline", recipe.id);
      },
      fail: (err) => {
        console.error("显示分享菜单失败:", err);
        wx.showToast({
          title: "分享功能暂不可用",
          icon: "error",
        });
      },
    });
  },

  // 复制分享链接
  copyShareLink(recipe) {
    const shareData = this.formatShareData(recipe);
    const shareText = `${shareData.title}\n\n${
      shareData.desc
    }\n\n食材清单：\n${this.formatIngredientsList(
      recipe.ingredients
    )}\n\n制作方法：\n${recipe.method}\n\n来自健康饮食小程序 🥗`;

    wx.setClipboardData({
      data: shareText,
      success: (res) => {
        wx.showToast({
          title: "已复制到剪贴板",
          icon: "success",
        });
        this.recordShareActivity("copy", recipe.id);
      },
      fail: (err) => {
        console.error("复制失败:", err);
        wx.showToast({
          title: "复制失败",
          icon: "error",
        });
      },
    });
  },

  // 格式化分享数据
  formatShareData(recipe) {
    const ingredientsList = recipe.ingredients
      .map((item) => `${item.name} ${item.weight}g`)
      .join("、");
    const tagsText = recipe.tags.join(" #");

    return {
      title: `🥗 ${recipe.name} (${recipe.totalCalories}kcal)`,
      desc: `食材：${ingredientsList}\n标签：#${tagsText}`,
      timelineTitle: `健康食谱推荐：${recipe.name} 只需${recipe.totalCalories}kcal！#健康饮食 #${tagsText}`,
      path: `/pages/todayEat/todayEat?recipeId=${recipe.id}`,
      imageUrl: recipe.image || "/images/默认食谱.png",
    };
  },

  // 格式化食材列表
  formatIngredientsList(ingredients) {
    return ingredients
      .map((item, index) => `${index + 1}. ${item.name} ${item.weight}g`)
      .join("\n");
  },

  // 记录分享活动
  recordShareActivity(shareType, recipeId) {
    // 这里可以添加数据统计逻辑
    console.log(
      `分享记录: ${shareType} - 食谱ID: ${recipeId} - 时间: ${new Date().toISOString()}`
    );

    // 可以调用后端API记录分享数据
    // wx.request({
    //   url: 'https://your-api.com/share/record',
    //   method: 'POST',
    //   data: {
    //     shareType,
    //     recipeId,
    //     timestamp: Date.now()
    //   }
    // });
  },

  // 关闭分享弹窗
  onCancelShare() {
    this.setData({
      sharePopupShow: false,
      currentShareIndex: -1,
    });
  },

  // 微信小程序分享回调 - 分享给好友
  onShareAppMessage() {
    const { currentSharedRecipe } = this.data;

    if (!currentSharedRecipe) {
      return {
        title: "健康饮食小程序",
        path: "/pages/todayEat/todayEat",
      };
    }

    const shareData = this.formatShareData(currentSharedRecipe);

    return {
      title: shareData.title,
      desc: shareData.desc,
      path: shareData.path,
      imageUrl: shareData.imageUrl,
    };
  },

  // 微信小程序分享回调 - 分享到朋友圈
  onShareTimeline() {
    const { currentSharedRecipe } = this.data;

    if (!currentSharedRecipe) {
      return {
        title: "健康饮食小程序 - 个性化食谱推荐",
        imageUrl: "/images/默认食谱.png",
      };
    }

    const shareData = this.formatShareData(currentSharedRecipe);

    return {
      title: shareData.timelineTitle,
      imageUrl: shareData.imageUrl,
      query: `recipeId=${currentSharedRecipe.id}`,
    };
  },

  // 处理分享的食谱
  handleSharedRecipe(recipeId) {
    const { recipeList } = this.data;
    const sharedRecipe = recipeList.find((recipe) => recipe.id == recipeId);

    if (sharedRecipe) {
      // 如果找到分享的食谱，显示提示并高亮显示
      wx.showToast({
        title: `正在查看分享的食谱：${sharedRecipe.name}`,
        icon: "none",
        duration: 2000,
      });

      // 可以添加高亮或者滚动到特定食谱的逻辑
      setTimeout(() => {
        this.highlightSharedRecipe(recipeId);
      }, 500);
    }
  },

  // 高亮显示分享的食谱
  highlightSharedRecipe(recipeId) {
    const { recommendedRecipes } = this.data;
    const recipeIndex = recommendedRecipes.findIndex(
      (recipe) => recipe.id == recipeId
    );

    if (recipeIndex >= 0) {
      // 这里可以添加高亮效果，比如临时添加一个高亮class
      console.log(`高亮显示食谱: ${recommendedRecipes[recipeIndex].name}`);

      // 可以使用wx.createSelectorQuery来操作DOM，添加高亮效果
      // 或者通过setData添加高亮状态
      const newRecipes = [...recommendedRecipes];
      newRecipes[recipeIndex].isHighlighted = true;

      this.setData({
        recommendedRecipes: newRecipes,
      });

      // 3秒后移除高亮效果
      setTimeout(() => {
        const resetRecipes = [...this.data.recommendedRecipes];
        resetRecipes[recipeIndex].isHighlighted = false;
        this.setData({
          recommendedRecipes: resetRecipes,
        });
      }, 3000);
    }
  },

  // 阻止事件冒泡
  stopPropagation() {
    // 阻止事件冒泡
  },
});
