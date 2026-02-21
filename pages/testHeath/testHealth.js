Page({
  data: {
    higth: "",
    wegith: "",
    allergy: "无",
    boolIll: "否",
    ill: "",
    aimHigth: "",
    aimWigth: "",
    aimIll: "",
    showHeigthPop: false,
    inputHeight: "",
    showWegithPop: false,
    inputWegith: "",
    showHeigthPop2: false,
    showWegithPop2: false,
    inputWegith2: "",
    inputHeight2: "",
    higth2: "",
    wegith2: "",
    showAllergyPop: false,
    inputallergy: "",
    showBoolIllPop: false,
    showYesIllPop: false,
    showIllPop: false,
    inputIll: "",
    showIllPop2: false,
    inputIll2: "",
    ill2: "",
  },
  onShow() {
    const higth = wx.getStorageSync("higth");
    const wegith = wx.getStorageSync("wegith");
    const higth2 = wx.getStorageSync("higth2");
    const wegith2 = wx.getStorageSync("wegith2");
    const allergy = wx.getStorageSync("allergy");
    const boolIll = wx.getStorageSync("boolIll");
    const ill = wx.getStorageSync("ill");
    const ill2 = wx.getStorageSync("ill2");
    if (higth) {
      this.setData({
        higth,
      });
    }
    if (wegith) {
      this.setData({
        wegith,
      });
    }
    if (wegith2) {
      this.setData({
        wegith2,
      });
    }
    if (higth2) {
      this.setData({
        higth2,
      });
    }
    if (allergy) {
      this.setData({
        allergy,
      });
    }
    if (boolIll) {
      this.setData({
        boolIll,
        showYesIllPop: boolIll === "是",
      });
    }
    if (ill) {
      this.setData({
        ill,
      });
    }
    if (ill2) {
      this.setData({
        ill2,
      });
    }

  },

  // 新增：检查数据完整性并跳转
  checkDataComplete() {
    const { higth, wegith, allergy, boolIll, ill, higth2, wegith2, ill2 } =
      this.data;

    // 检查基本信息是否填写完整
    const basicInfoComplete = higth && wegith && allergy && boolIll;

    // 检查目标信息是否填写完整
    const targetInfoComplete = higth2 && wegith2;

    // 如果选择"是"患病，需要填写患病信息
    const illnessInfoComplete =
      boolIll === "否" || (boolIll === "是" && ill && ill2);

    // 所有数据都填写完整
    if (basicInfoComplete && targetInfoComplete && illnessInfoComplete) {
      // 延迟跳转，让用户看到成功提示
      setTimeout(() => {
        wx.showToast({
          title: "恭喜你填完数据呀",
          icon: "success",
          duration: 1500,
          success: () => {
            setTimeout(() => {
              wx.navigateTo({
                url: "/pages/choosePlean/choosePlan",
              });
            }, 1500);
          },
        });
      }, 500);
    }
  },

  onClickH() {
    this.setData({
      showHeigthPop: true,
      inputHeight: this.data.higth || "",
    });
  },
  noHigth() {
    this.setData({
      showHeigthPop: false,
    });
  },
  // 输入身高
  onHeightInput(e) {
    this.setData({
      inputHeight: e.detail.value,
    });
  },
  yesHight() {
    const height = parseFloat(this.data.inputHeight);
    // 验证身高范围
    if (!this.data.inputHeight || this.data.inputHeight.trim() === "") {
      wx.showToast({
        title: "请输入身高",
        icon: "error",
      });
      return;
    }

    if (isNaN(height)) {
      wx.showToast({
        title: "请输入有效数字",
        icon: "error",
      });
      return;
    }

    if (height < 45 || height > 250) {
      wx.showToast({
        title: "身高范围：45-250cm",
        icon: "error",
      });
      return;
    }

    // 保存身高
    this.setData({
      higth: height.toString(),
      showHeigthPop: false,
    });

    // 保存到本地存储
    wx.setStorageSync("higth", height.toString());

    wx.showToast({
      title: "身高设置成功",
      icon: "success",
    });

    // 检查数据完整性
    this.checkDataComplete();
  },
  //体重
  onClickW() {
    this.setData({
      showWegithPop: true,
      inputWegith: this.data.wegith || "",
    });
  },
  noWegith() {
    this.setData({
      showWegithPop: false,
    });
  },
  yesWegith() {
    const wegith = parseFloat(this.data.inputWegith);
    if (!this.data.inputWegith || this.data.inputWegith.trim() === "") {
      wx.showToast({
        title: "请输入体重",
        icon: "error",
      });
      return;
    }
    if (isNaN(wegith)) {
      wx.showToast({
        title: "请输入有效数字",
        icon: "error",
      });
      return;
    }
    if (wegith < 2.5 || wegith > 600) {
      wx.showToast({
        title: "体重范围:2.5-600",
        icon: "error",
      });
      return;
    }
    this.setData({
      wegith: wegith.toString(),
      showWegithPop: false,
    });
    wx.setStorageSync("wegith", wegith.toString());
    wx.showToast({
      title: "体重设置成功",
      icon: "success",
    });

    // 检查数据完整性
    this.checkDataComplete();
  },
  onWegithInput(e) {
    this.setData({
      inputWegith: e.detail.value,
    });
  },
  /*------目标状态----------*/
  onClickH2() {
    this.setData({
      showHeigthPop2: true,
      inputHeight2: this.data.higth2 || "",
    });
  },
  noHigth2() {
    this.setData({
      showHeigthPop2: false,
    });
  },
  // 输入身高
  onHeightInput2(e) {
    this.setData({
      inputHeight2: e.detail.value,
    });
  },
  yesHight2() {
    const height2 = parseFloat(this.data.inputHeight2);
    // 验证身高范围
    if (!this.data.inputHeight2 || this.data.inputHeight2.trim() === "") {
      wx.showToast({
        title: "请输入身高",
        icon: "error",
      });
      return;
    }

    if (isNaN(height2)) {
      wx.showToast({
        title: "请输入有效数字",
        icon: "error",
      });
      return;
    }

    if (height2 < 45 || height2 > 250) {
      wx.showToast({
        title: "身高范围：45-250cm",
        icon: "error",
      });
      return;
    }

    // 保存身高
    this.setData({
      higth2: height2.toString(),
      showHeigthPop2: false,
    });

    // 保存到本地存储
    wx.setStorageSync("higth2", height2.toString());

    wx.showToast({
      title: "身高设置成功",
      icon: "success",
    });

    // 检查数据完整性
    this.checkDataComplete();
  },
  /*1*/
  onClickW2() {
    this.setData({
      showWegithPop2: true,
      inputWegith2: this.data.wegith2 || "",
    });
  },
  noWegith2() {
    this.setData({
      showWegithPop2: false,
    });
  },
  yesWegith2() {
    const wegith2 = parseFloat(this.data.inputWegith2);
    if (!this.data.inputWegith2 || this.data.inputWegith2.trim() === "") {
      wx.showToast({
        title: "请输入体重",
        icon: "error",
      });
      return;
    }
    if (isNaN(wegith2)) {
      wx.showToast({
        title: "请输入有效数字",
        icon: "error",
      });
      return;
    }
    if (wegith2 < 2.5 || wegith2 > 600) {
      wx.showToast({
        title: "体重范围:2.5-600",
        icon: "error",
      });
      return;
    }
    this.setData({
      wegith2: wegith2.toString(),
      showWegithPop2: false,
    });
    wx.setStorageSync("wegith2", wegith2.toString());
    wx.showToast({
      title: "体重设置成功",
      icon: "success",
    });

    // 检查数据完整性
    this.checkDataComplete();
  },
  onWegithInput2(e) {
    this.setData({
      inputWegith2: e.detail.value,
    });
  },
  /*--------过敏----------*/
  onClickGM() {
    this.setData({
      showAllergyPop: true,
      inputallergy: this.data.allergy || "",
    });
  },
  noAllergy() {
    this.setData({
      showAllergyPop: false,
    });
  },
  onAllergyInput(e) {
    this.setData({
      inputallergy: e.detail.value,
    });
  },
  yesAllergy() {
    const allergy = this.data.inputallergy.trim();

    if (!allergy) {
      wx.showToast({
        title: "请输入过敏物",
        icon: "error",
      });
      return;
    }

    this.setData({
      allergy: allergy,
      showAllergyPop: false,
    });
    wx.setStorageSync("allergy", allergy);
    wx.showToast({
      title: "过敏物设置成功",
      icon: "success",
    });

    // 检查数据完整性
    this.checkDataComplete();
  },
  onClickB() {
    this.setData({
      showBoolIllPop: true,
      showYesIllPop: false,
    });
  },
  yseIll() {
    this.setData({
      boolIll: "是",
      showYesIllPop: true,
      showBoolIllPop: false,
    });
    wx.setStorageSync("boolIll", "是");
    wx.showToast({
      title: "设置成功",
      icon: "success",
    });

    // 检查数据完整性
    this.checkDataComplete();
  },
  noIll() {
    this.setData({
      boolIll: "否",
      showBoolIllPop: false,
      showYesIllPop: false,
    });
    wx.setStorageSync("boolIll", "否");
    wx.showToast({
      title: "设置成功",
      icon: "success",
    });

    // 检查数据完整性
    this.checkDataComplete();
  },
  /*---*/
  onClickI() {
    this.setData({
      showIllPop: true,
      inputIll: this.data.ill || "",
    });
  },
  onInputIll(e) {
    this.setData({
      inputIll: e.detail.value,
    });
  },
  noIll2() {
    this.setData({
      showIllPop: false,
    });
  },
  yesIll2() {
    const ill = this.data.inputIll.trim();
    if (!ill) {
      wx.showToast({
        title: "请输入患病",
        icon: "error",
      });
      return;
    }
    this.setData({
      ill: ill,
      showIllPop: false,
    });
    wx.setStorageSync("ill", ill);
    wx.showToast({
      title: "设置成功",
      icon: "success",
    });

    // 检查数据完整性
    this.checkDataComplete();
  },
  onClickB2() {
    this.setData({
      showIllPop2: true,
      inputIll2: this.data.ill2 || "",
    });
  },
  onInputIll2(e) {
    this.setData({
      inputIll2: e.detail.value,
    });
  },
  noIll3() {
    this.setData({
      showIllPop2: false,
    });
  },
  yesIll3() {
    const ill2 = this.data.inputIll2.trim();
    if (!ill2) {
      wx.showToast({
        title: "请输入期望病情",
        icon: "error",
      });
      return;
    }
    this.setData({
      showIllPop2: false,
      ill2: ill2,
    });
    wx.setStorageSync("ill2", ill2);
    wx.showToast({
      title: "设置成功",
      icon: "success",
    });

    // 检查数据完整性
    this.checkDataComplete();
  },
});
