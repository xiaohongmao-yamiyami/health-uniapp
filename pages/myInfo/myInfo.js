// pages/myInfo/myInfo.js
Page({
  data:{
    avatarUrl:'',
    nickName:'',
    sex:'',
    day:'',
    userId:'',
    showChangeSexPop: false,
    selectedSex: '',
    showChangeNamePop: false,
    newNickName: '',
    birthday:'',
    showChangeDayPop: false,
    currentDate:new Date().toLocaleDateString()
  },
  onShow(){
    const avatarUrl=wx.getStorageSync('avatarUrl')
    const nickName=wx.getStorageSync('nickName')
    const sex=wx.getStorageSync('sex')
    const birthday=wx.getStorageSync('birthday')
    if(avatarUrl&&nickName){
      this.setData({
        avatarUrl,
        nickName
      })
    }
    if(sex){
      this.setData({
        sex
      })
    }
    if(birthday){
      this.setData({
        birthday
      })
    }
    this.checkInfoComplete();
  },
  //检查信息的完整性
  checkInfoComplete(){
    const {sex,birthday}=this.data;
    if(!sex||!birthday){
      wx.showToast({
        title:'请填写性别和生日',
        icon:'none',
        duration:2000
      });
      return false; //信息不完整
    }
    return true;
  },
  navigateW(url){
    if(this.checkInfoComplete()){
      wx.navigateTo({
        url: url,
      })
    }
  },
  goToHeadPages(){
    this.navigateW('/pages/index/index')
  },
  change(){
    wx.chooseMedia({
      count: 1,
      sizeType:['compressed'],
      sourceType:['album','camera'],
      success:(res)=>{
        this.setData({
          avatarUrl:res.tempFilePaths[0]
        })
        wx.setStorageSync('avatarUrl',res.tempFilePaths[0])
      }
    })
  },
  // 点击昵称单元格
  onNickNameClick() {
    this.setData({
      showChangeNamePop: true,
      newNickName: this.data.nickName
    })
  },
  onSexClick(){
    this.setData({
      showChangeSexPop:true
    })
  },
  // 点击女按钮
  womenClick() {
    this.setData({
      selectedSex: '女'
    })
  },
  // 点击男按钮
  menClick() {
    this.setData({
      selectedSex: '男'
    })
  },
  // 确定性别选择
  yesSexClick() {
    if (this.data.selectedSex) {
      this.setData({
        sex: this.data.selectedSex,
        showChangeSexPop: false
      })
      // 保存到本地存储
      wx.setStorageSync('sex', this.data.selectedSex)
      wx.showToast({
        title: '性别修改成功',
        icon: 'success'
      })
    } else {
      wx.showToast({
        title: '请选择性别',
        icon: 'error'
      })
    }
  },
  // 取消性别选择
  noSexClick() {
    this.setData({
      showChangeSexPop: false
    })
  },
  //点击生日设置
  onDayClick(){
    this.setData({
      showChangeDayPop:true
    })
  },
  // 日期选择器变化
  onDateChange(e) {
    this.setData({
      birthday: e.detail.value
    })
    wx.setStorageSync('birthday', e.detail.value)
    wx.showToast({
      title: '生日设置成功',
      icon:'success'
    })
  },
  // 输入昵称
  onNickNameInput(e) {
    const inputValue=e.detail.value
    if(inputValue.length<=9){
      this.setData({
        newNickName:inputValue
      })
    }else{
      this.setData({
        newNickName:inputValue.substring(0,9)})
        wx.showToast({
          title: '昵称最多9个字符',
          icon:'none'
        })
    }
  },
  // 确认修改昵称
  onConfirmNickName() {
    const nickName=this.data.newNickName.trim()
    if(!nickName){
      wx.showToast({
        title: '昵称不能为空',
        icon:'error'
      })
      return
    }
    if(nickName.length>9){
      wx.showToast({
        title: '昵称最多9个字符',
        icon:'error'
      })
      return
    }
    this.setData({
      nickName:nickName,
      showChangeNamePop:false
    })
      // 保存到本地存储
      wx.setStorageSync('nickName', nickName)
      wx.showToast({
        title: '昵称修改成功',
        icon: 'success'
      })
  },
  // 取消修改昵称
  onCancelNickName() {
    this.setData({
      showChangeNamePop: false
    })
  }
})