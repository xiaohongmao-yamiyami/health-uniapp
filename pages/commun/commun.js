
Page({

  data: {
    postData: null,
    nickName: '中华小厨娘',
    avatar: '/images/天水牛苹果.png',
    likeCount: 110,
    collectCount: 120,
    isLiked: false,
    isCollected: false,
    // 评论相关数据
    comments: [
      {
        id: 1,
        userId: 'user1',
        userNickname: '我是一个苹果',
        userAvatar: '/images/蛇果.jpg',
        content: '哇晒你好厉害啊！！！！！！膜拜膜拜',
        time: '2025-01-04 10:30:00',
        likeCount: 130,
        isLiked: false,
        replies: []
      },
      {
        id: 2,
        userId: 'user2',
        userNickname: '我是一个人',
        userAvatar: '/images/示例图片.jpg',
        content: '哇晒你好厉害啊！！！！！天哪喜喜喜喜喜喜喜喜喜喜',
        time: '2025-01-04 11:15:00',
        likeCount: 130,
        isLiked: false,
        replies: [
          {
            id: 3,
            userId: 'user3',
            userNickname: '我是个人',
            userAvatar: '/images/苹果醋.png',
            replyTo: '我是一个人',
            content: '哇晒你好厉害啊！！！！！天哪喜喜喜喜喜喜喜喜喜喜',
            time: '2025-01-04 12:00:00',
            likeCount: 0,
            isLiked: false
          }
        ]
      }
    ],
    // 当前回复的评论ID
    currentReplyId: null,
    // 输入框内容
    inputContent: ''
  },

  onLoad(options) {
    console.log('commun页面加载，接收到的参数：', options);
    
    if (options.postData) {
      try {
        const postData = JSON.parse(decodeURIComponent(options.postData));
        console.log('解析后的帖子数据：', postData);
        
        // 从后端数据获取帖子作者信息（这里暂时使用默认值，实际应该从后端获取）
        const authorAvatar = postData.authorAvatar || '/images/天水牛苹果.png';
        const authorNickname = postData.authorNickname || '中华小厨娘';
        
        this.setData({
          postData: postData,
          likeCount: postData.likeCount,
          collectCount: postData.collectCount,
          isLiked: postData.isLiked,
          isCollected: postData.isCollected,
          // 顶部显示的作者信息（从后端获取）
          avatar: authorAvatar,
          nickName: authorNickname
        });
      } catch (error) {
        console.error('解析帖子数据失败：', error);
      }
    }
  },

  // 点赞功能
  onLike() {
    const newIsLiked=!this.data.isLiked;
    const newLikeCount=newIsLiked?this.data.likeCount+1:this.data.likeCount-1;
    this.setData({
      isLiked:newIsLiked,
      likeCount:newLikeCount
    });
    //更新帖子数据
    const updatePostData={
      ...this.data.postData,
      isLiked:newIsLiked,
      likeCount:newLikeCount
    };
    this.setData({
      postData:updatePostData
    });
    //更新的喜欢数据传送到community
    const pages=getCurrentPages();
    const communityPage=pages.find(page=>page.route==='pages/community/community');
    if(communityPage){
      communityPage.updataPostData(updatePostData);
    }
  },

  // 收藏功能
  onCollect() {
    const newIsCollected=!this.data.isCollected;
    const newCollectCount=newIsCollected?this.data.collectCount+1:this.data.collectCount-1;
    this.setData({
      isCollected:newIsCollected,
      collectCount:newCollectCount
    });
    
    //更新帖子数据
    const updatePostData={
      ...this.data.postData,
      isCollected:newIsCollected,
      collectCount:newCollectCount
    };
    this.setData({
      postData:updatePostData
    });
    
    const pages=getCurrentPages();
    const communityPage=pages.find(page=>page.route==='pages/community/community');
    if(communityPage){
      communityPage.updataPostData(updatePostData);
    }
  },

  // 评论点赞功能
  onCommentLike(e) {
    const { commentId, replyId } = e.currentTarget.dataset;
    const comments = this.data.comments.map(comment => {
      if (comment.id == commentId) {
        if (replyId) {
          // 回复评论点赞
          const replies = comment.replies.map(reply => {
            if (reply.id == replyId) {
              return {
                ...reply,
                isLiked: !reply.isLiked,
                likeCount: reply.isLiked ? reply.likeCount - 1 : reply.likeCount + 1
              };
            }
            return reply;
          });
          return { ...comment, replies };
        } else {
          // 主评论点赞
          return {
            ...comment,
            isLiked: !comment.isLiked,
            likeCount: comment.isLiked ? comment.likeCount - 1 : comment.likeCount + 1
          };
        }
      }
      return comment;
    });
    
    this.setData({ comments });
  },

  // 回复评论
  onReply(e) {
    const commentId = e.currentTarget.dataset.commentId;
    const replyTo = e.currentTarget.dataset.replyTo;
    
    console.log('点击回复，评论ID:', commentId, '回复给:', replyTo);
    
    this.setData({
      currentReplyId: commentId,
      inputContent: `回复 ${replyTo}：`
    });
  },

  // 输入框内容变化
  onInputChange(e) {
    console.log('输入内容变化:', e.detail.value);
    this.setData({
      inputContent: e.detail.value
    });
  },

  // 发送评论
  onSendComment() {
    console.log('发送评论，当前内容:', this.data.inputContent);
    console.log('当前回复ID:', this.data.currentReplyId);
    
    if (!this.data.inputContent.trim()) {
      console.log('内容为空，不发送');
      return;
    }

    // 从本地存储获取用户信息
    const avatarUrl = wx.getStorageSync('avatarUrl');
    const nickName = wx.getStorageSync('nickName');
    
    // 如果没有登录，使用默认信息
    const userAvatar = avatarUrl || '/images/天水牛苹果.png';
    const userNickname = nickName || '我';

    const now = new Date();
    const timeStr = now.toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });

    if (this.data.currentReplyId) {
      console.log('发送回复');
      // 发送回复
      const comments = this.data.comments.map(comment => {
        if (comment.id == this.data.currentReplyId) {
          // 获取回复内容，移除"回复 xxx："前缀
          let replyContent = this.data.inputContent;
          const replyPrefix = `回复 ${comment.userNickname}：`;
          if (replyContent.startsWith(replyPrefix)) {
            replyContent = replyContent.substring(replyPrefix.length);
          }
          
          console.log('处理后的回复内容:', replyContent);
          
          // 如果内容为空，不发送
          if (!replyContent.trim()) {
            console.log('回复内容为空，不发送');
            return comment;
          }
          
          const newReply = {
            id: Date.now(),
            userId: 'currentUser',
            userNickname: userNickname,
            userAvatar: userAvatar,
            replyTo: comment.userNickname,
            content: replyContent.trim(),
            time: timeStr,
            likeCount: 0,
            isLiked: false
          };
          
          console.log('新建回复:', newReply);
          return {
            ...comment,
            replies: [...comment.replies, newReply]
          };
        }
        return comment;
      });
      
      this.setData({
        comments,
        currentReplyId: null,
        inputContent: ''
      });
      
      console.log('回复发送完成，更新后的评论:', comments);
    } else {
      console.log('发送主评论');
      // 发送主评论
      const newComment = {
        id: Date.now(),
        userId: 'currentUser',
        userNickname: userNickname,
        userAvatar: userAvatar,
        content: this.data.inputContent,
        time: timeStr,
        likeCount: 0,
        isLiked: false,
        replies: []
      };
      
      this.setData({
        comments: [newComment, ...this.data.comments],
        inputContent: ''
      });
      
      console.log('主评论发送完成');
    }
  },

  // 获取排序后的评论列表（按时间倒序）
  getSortedComments() {
    const comments = [...this.data.comments];
    
    // 对主评论按时间排序
    comments.sort((a, b) => new Date(b.time) - new Date(a.time));
    
    // 对每个评论的回复按时间排序
    comments.forEach(comment => {
      comment.replies.sort((a, b) => new Date(b.time) - new Date(a.time));
    });
    
    return comments;
  }

})