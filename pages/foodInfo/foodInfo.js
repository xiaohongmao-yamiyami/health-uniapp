
Page({
  data: {
    foodName: '',
    foodImage: '',
    isCollected: false,
    nutritionExpanded: false,
    mineralExpanded: false,
    vitaminExpanded: false,
    // 添加营养数据字段
    nutritionData: {},
    healthBenefits: [],
    recipes: []
  },

  // 食物数据库
  foodDatabase: {
    '牛肉': {
      name: '牛肉（瘦，生）',
      nutrition: {
        energy: '133',
        protein: '20.2',
        fat: '2.3',
        fiber: '0',
        carbohydrate: '1.2',
        water: '75.8',
        ash: '0.5'
      },
      minerals: {
        calcium: '9',
        phosphorus: '172',
        iron: '2.8',
        potassium: '284',
        sodium: '53',
        magnesium: '21',
        zinc: '3.71',
        copper: '0.16',
        manganese: '0.04',
        selenium: '10.55',
        iodine: '10.4'
      },
      vitamins: {
        vitaminA: '6',
        vitaminB1: '0.07',
        vitaminB2: '0.13',
        vitaminB6: '0.36',
        vitaminC: '0',
        vitaminE: '0.35',
        niacin: '6.3',
        folate: '4'
      },
      healthBenefits: [
        '富含优质蛋白质和血红素铁，能促进血红蛋白合成，预防缺铁性贫血，适合气血不足人群',
        '锌含量丰富，有助于增强免疫力、促进伤口愈合，维持味觉和嗅觉正常功能',
        '含维生素B族（如B1、B2、烟酸），参与能量代谢，缓解疲劳，改善神经系统功能'
      ],
      recipes: [
        {
          name: '黑椒牛柳',
          materials: '牛肉切片，用生抽、淀粉腌制后，与青椒、洋葱大火快炒，加黑胡椒调味，搭配米饭食用',
          method: '牛肉切片腌制，与青椒、洋葱大火快炒，加黑胡椒调味',
          feature: '口感鲜嫩，营养丰富，适合健身餐'
        },
        {
          name: '清炖牛肉汤',
          materials: '牛肉切块焯水，与萝卜、姜片、葱段慢炖1.5小时，加盐调味，喝汤吃肉',
          method: '牛肉切块焯水，与萝卜、姜片、葱段慢炖1.5小时',
          feature: '汤鲜肉嫩，滋补养生，适合秋冬季节'
        },
        {
          name: '牛肉蔬菜沙拉',
          materials: '熟牛肉切片，搭配生菜、番茄、黄瓜，淋橄榄油和柠檬汁，低卡又营养',
          method: '熟牛肉切片，搭配生菜、番茄、黄瓜，淋橄榄油和柠檬汁',
          feature: '低卡营养，适合减脂餐，维生素C促进铁吸收'
        }
      ]
    },
    '牛里脊': {
      name: '牛肉（瘦，生）',
      nutrition: {
        energy: '133',
        protein: '20.2',
        fat: '2.3',
        fiber: '0',
        carbohydrate: '1.2',
        water: '75.8',
        ash: '0.5'
      },
      minerals: {
        calcium: '9',
        phosphorus: '172',
        iron: '2.8',
        potassium: '284',
        sodium: '53',
        magnesium: '21',
        zinc: '3.71',
        copper: '0.16',
        manganese: '0.04',
        selenium: '10.55',
        iodine: '10.4'
      },
      vitamins: {
        vitaminA: '6',
        vitaminB1: '0.07',
        vitaminB2: '0.13',
        vitaminB6: '0.36',
        vitaminC: '0',
        vitaminE: '0.35',
        niacin: '6.3',
        folate: '4'
      },
      healthBenefits: [
        '富含优质蛋白质和血红素铁，能促进血红蛋白合成，预防缺铁性贫血，适合气血不足人群',
        '锌含量丰富，有助于增强免疫力、促进伤口愈合，维持味觉和嗅觉正常功能',
        '含维生素B族（如B1、B2、烟酸），参与能量代谢，缓解疲劳，改善神经系统功能'
      ],
      recipes: [
        {
          name: '黑椒牛柳',
          materials: '牛肉切片，用生抽、淀粉腌制后，与青椒、洋葱大火快炒，加黑胡椒调味，搭配米饭食用',
          method: '牛肉切片腌制，与青椒、洋葱大火快炒，加黑胡椒调味',
          feature: '口感鲜嫩，营养丰富，适合健身餐'
        },
        {
          name: '清炖牛肉汤',
          materials: '牛肉切块焯水，与萝卜、姜片、葱段慢炖1.5小时，加盐调味，喝汤吃肉',
          method: '牛肉切块焯水，与萝卜、姜片、葱段慢炖1.5小时',
          feature: '汤鲜肉嫩，滋补养生，适合秋冬季节'
        },
        {
          name: '牛肉蔬菜沙拉',
          materials: '熟牛肉切片，搭配生菜、番茄、黄瓜，淋橄榄油和柠檬汁，低卡又营养',
          method: '熟牛肉切片，搭配生菜、番茄、黄瓜，淋橄榄油和柠檬汁',
          feature: '低卡营养，适合减脂餐，维生素C促进铁吸收'
        }
      ]
    },
    '牛腩': {
      name: '牛腩（生）',
      nutrition: {
        energy: '250',
        protein: '19.8',
        fat: '17.4',
        fiber: '0',
        carbohydrate: '3.4',
        water: '58.4',
        ash: '1.0'
      },
      minerals: {
        calcium: '23',
        phosphorus: '153',
        iron: '2.3',
        potassium: '246',
        sodium: '60',
        magnesium: '22',
        zinc: '3.09',
        copper: '0.14',
        manganese: '0.09',
        selenium: '7.9',
        iodine: '9.7'
      },
      vitamins: {
        vitaminA: '7',
        vitaminB1: '0.05',
        vitaminB2: '0.12',
        vitaminB6: '0.3',
        vitaminC: '0',
        vitaminE: '0.65',
        niacin: '4.5',
        folate: '6'
      },
      healthBenefits: [
        '含有一定量的饱和脂肪酸和脂肪，能为人体提供能量，维持体温，适合寒冷天气补充热量',
        '蛋白质和矿物质（如铁、锌）结合，既能补充营养，又因脂肪丰富更易被人体吸收',
        '炖煮后口感软烂，易消化，适合消化功能较弱的人群（适量食用），且能补充胶原蛋白（来自结缔组织）'
      ],
      recipes: [
        {
          name: '萝卜牛腩煲',
          materials: '牛腩切块焯水，与白萝卜、八角、桂皮、香叶焖煮1.5小时，酱香浓郁',
          method: '牛腩切块焯水，与白萝卜、八角、桂皮、香叶焖煮1.5小时',
          feature: '酱香浓郁，肉质软烂，适合家庭聚餐'
        },
        {
          name: '番茄牛腩汤',
          materials: '牛腩炒至微黄，加番茄块炒出汁，加水炖1小时，酸甜开胃，适合秋冬',
          method: '牛腩炒至微黄，加番茄块炒出汁，加水炖1小时',
          feature: '酸甜开胃，适合秋冬季节，营养丰富'
        },
        {
          name: '咖喱牛腩',
          materials: '牛腩炖软后，加入咖喱块和土豆，小火煮至咖喱融化，搭配米饭风味独特',
          method: '牛腩炖软后，加入咖喱块和土豆，小火煮至咖喱融化',
          feature: '风味独特，口感丰富，适合喜欢咖喱的人群'
        }
      ]
    },
    '米饭': {
      name: '米饭（白米，生）',
      nutrition: {
        energy: '346',
        protein: '7.4',
        fat: '0.8',
        fiber: '0.6',
        carbohydrate: '77.9',
        water: '12.3',
        ash: '0.6'
      },
      minerals: {
        calcium: '13',
        phosphorus: '110',
        iron: '1.3',
        potassium: '30',
        sodium: '2.4',
        magnesium: '34',
        zinc: '1.7',
        copper: '0.2',
        manganese: '1.29',
        selenium: '2.5',
        iodine: '2.3'
      },
      vitamins: {
        vitaminA: '0',
        vitaminB1: '0.11',
        vitaminB2: '0.05',
        vitaminB6: '0.16',
        vitaminC: '0',
        vitaminE: '0.46',
        niacin: '1.9',
        folate: '3'
      },
      healthBenefits: [
        '主要提供碳水化合物，是人体最主要的能量来源，维持大脑和肌肉正常运作',
        '含B族维生素（如B1、烟酸），参与碳水化合物代谢，预防"脚气病"和神经炎',
        '易消化吸收，适合作为主食为各年龄段人群（尤其儿童、老人）提供基础能量'
      ],
      recipes: [
        {
          name: '扬州炒饭',
          materials: '米饭煮熟晾凉，与鸡蛋、火腿、胡萝卜、青豆翻炒，加生抽调味，粒粒分明',
          method: '米饭煮熟晾凉，与鸡蛋、火腿、胡萝卜、青豆翻炒，加生抽调味',
          feature: '粒粒分明，色香味俱全，经典炒饭'
        },
        {
          name: '竹筒饭',
          materials: '生米泡发后，与腊肠、玉米粒、香菇混合，装入竹筒蒸40分钟，清香扑鼻',
          method: '生米泡发后，与腊肠、玉米粒、香菇混合，装入竹筒蒸40分钟',
          feature: '清香扑鼻，营养丰富，适合户外野餐'
        },
        {
          name: '番茄鸡蛋焖饭',
          materials: '生米加水，铺上番茄、鸡蛋、盐，电饭煲正常煮饭，出锅拌匀即可',
          method: '生米加水，铺上番茄、鸡蛋、盐，电饭煲正常煮饭，出锅拌匀',
          feature: '简单易做，营养均衡，适合懒人料理'
        }
      ]
    },
    '橙子': {
      name: '橙子（鲜）',
      nutrition: {
        energy: '47',
        protein: '0.9',
        fat: '0.2',
        fiber: '0.6',
        carbohydrate: '11.1',
        water: '87.2',
        ash: '0.2'
      },
      minerals: {
        calcium: '20',
        phosphorus: '22',
        iron: '0.2',
        potassium: '159',
        sodium: '1.2',
        magnesium: '14',
        zinc: '0.14',
        copper: '0.03',
        manganese: '0.05',
        selenium: '0.3',
        iodine: '5'
      },
      vitamins: {
        vitaminA: '27',
        vitaminB1: '0.05',
        vitaminB2: '0.04',
        vitaminB6: '0.08',
        vitaminC: '33',
        vitaminE: '0.56',
        niacin: '0.3',
        folate: '34'
      },
      healthBenefits: [
        '维生素C含量高，抗氧化作用强，能增强免疫力、促进胶原蛋白合成，改善皮肤状态',
        '含丰富的类黄酮和果胶，有助于降低胆固醇、促进肠道蠕动，预防便秘',
        '叶酸含量较高，适合备孕和孕期女性补充，预防胎儿神经管畸形'
      ],
      recipes: [
        {
          name: '橙子沙拉',
          materials: '橙子去皮切块，与生菜、紫甘蓝、虾仁混合，淋蜂蜜酸奶酱，清爽解腻',
          method: '橙子去皮切块，与生菜、紫甘蓝、虾仁混合，淋蜂蜜酸奶酱',
          feature: '清爽解腻，营养丰富，适合夏季食用'
        },
        {
          name: '鲜榨橙汁',
          materials: '橙子去皮榨汁，加少许蜂蜜和冰块，富含维生素C，适合早餐搭配',
          method: '橙子去皮榨汁，加少许蜂蜜和冰块',
          feature: '富含维生素C，适合早餐搭配，补充能量'
        },
        {
          name: '香橙鸡翅',
          materials: '鸡翅用橙汁、生抽、蜂蜜腌制后烤20分钟，果香中和油腻，口感独特',
          method: '鸡翅用橙汁、生抽、蜂蜜腌制后烤20分钟',
          feature: '果香中和油腻，口感独特，适合聚会食用'
        }
      ]
    },
    '香蕉': {
      name: '香蕉（鲜）',
      nutrition: {
        energy: '93',
        protein: '1.1',
        fat: '0.2',
        fiber: '1.2',
        carbohydrate: '22',
        water: '75.5',
        ash: '0.8'
      },
      minerals: {
        calcium: '7',
        phosphorus: '28',
        iron: '0.4',
        potassium: '256',
        sodium: '1',
        magnesium: '27',
        zinc: '0.18',
        copper: '0.07',
        manganese: '0.26',
        selenium: '0.8',
        iodine: '2.3'
      },
      vitamins: {
        vitaminA: '10',
        vitaminB1: '0.02',
        vitaminB2: '0.04',
        vitaminB6: '0.36',
        vitaminC: '8',
        vitaminE: '0.2',
        niacin: '0.7',
        folate: '20'
      },
      healthBenefits: [
        '钾元素含量丰富，能调节体内电解质平衡，维持正常血压，保护心血管健康',
        '含碳水化合物和天然果糖，能快速补充能量，缓解疲劳，适合运动前后食用',
        '膳食纤维和果胶有助于促进肠道蠕动，且质地柔软，适合肠胃敏感人群缓解便秘'
      ],
      recipes: [
        {
          name: '香蕉燕麦粥',
          materials: '香蕉切片，与燕麦、牛奶同煮5分钟，加少许肉桂粉，适合早餐',
          method: '香蕉切片，与燕麦、牛奶同煮5分钟，加少许肉桂粉',
          feature: '营养丰富，适合早餐，补充能量'
        },
        {
          name: '香蕉松饼',
          materials: '香蕉压泥，与鸡蛋、面粉、牛奶混合煎成松饼，无油低糖更健康',
          method: '香蕉压泥，与鸡蛋、面粉、牛奶混合煎成松饼',
          feature: '无油低糖更健康，适合减脂人群'
        },
        {
          name: '香蕉奶昔',
          materials: '香蕉与酸奶、冰块打成奶昔，口感绵密，可作为运动后补充能量的饮品',
          method: '香蕉与酸奶、冰块打成奶昔',
          feature: '口感绵密，可作为运动后补充能量的饮品'
        }
      ]
    },
    '鸡蛋': {
      name: '鸡蛋（全蛋，生）',
      nutrition: {
        energy: '144',
        protein: '13.3',
        fat: '8.8',
        fiber: '0',
        carbohydrate: '2.8',
        water: '74.1',
        ash: '0.8'
      },
      minerals: {
        calcium: '56',
        phosphorus: '130',
        iron: '2',
        potassium: '154',
        sodium: '131',
        magnesium: '10',
        zinc: '1.1',
        copper: '0.15',
        manganese: '0.04',
        selenium: '27.6',
        iodine: '27'
      },
      vitamins: {
        vitaminA: '234',
        vitaminB1: '0.11',
        vitaminB2: '0.27',
        vitaminB6: '0.12',
        vitaminC: '0',
        vitaminE: '1.84',
        niacin: '0.2',
        folate: '113'
      },
      healthBenefits: [
        '含优质完全蛋白质，氨基酸组成与人体需求接近，生物利用率高，是补充蛋白质的优质来源',
        '蛋黄中含卵磷脂和胆碱，有助于促进神经系统发育，改善记忆力，适合儿童和老年人',
        '富含维生素A、D、E及矿物质（如硒、锌），综合营养丰富，能满足人体多种微量营养素需求'
      ],
      recipes: [
        {
          name: '番茄炒蛋',
          materials: '鸡蛋炒熟盛出，再炒番茄至出汁，混合后加盐调味，经典家常菜',
          method: '鸡蛋炒熟盛出，再炒番茄至出汁，混合后加盐调味',
          feature: '经典家常菜，营养丰富，适合各年龄段'
        },
        {
          name: '水蒸蛋',
          materials: '鸡蛋打散加温水、少许盐，蒸8分钟，淋香油和生抽，嫩滑易消化',
          method: '鸡蛋打散加温水、少许盐，蒸8分钟，淋香油和生抽',
          feature: '嫩滑易消化，适合老人和儿童'
        },
        {
          name: '茶叶蛋',
          materials: '鸡蛋煮熟去壳，与茶叶、八角、桂皮、酱油同煮30分钟，入味又方便携带',
          method: '鸡蛋煮熟去壳，与茶叶、八角、桂皮、酱油同煮30分钟',
          feature: '入味又方便携带，适合早餐或零食'
        }
      ]
    },
    '鸡胸肉': {
      name: '鸡胸肉（生）',
      nutrition: {
        energy: '133',
        protein: '24.6',
        fat: '1.9',
        fiber: '0',
        carbohydrate: '0.7',
        water: '72.8',
        ash: '0.8'
      },
      minerals: {
        calcium: '3',
        phosphorus: '214',
        iron: '0.6',
        potassium: '338',
        sodium: '34',
        magnesium: '28',
        zinc: '1.9',
        copper: '0.07',
        manganese: '0.03',
        selenium: '10.5',
        iodine: '12.4'
      },
      vitamins: {
        vitaminA: '16',
        vitaminB1: '0.07',
        vitaminB2: '0.13',
        vitaminB6: '0.53',
        vitaminC: '0',
        vitaminE: '0.67',
        niacin: '10.8',
        folate: '11'
      },
      healthBenefits: [
        '低脂高蛋白，脂肪含量远低于其他肉类，是减脂、增肌人群的理想蛋白质来源',
        '富含烟酸和维生素B6，参与能量代谢和神经系统调节，能缓解焦虑、改善睡眠',
        '钾元素含量较高，且钠含量低，有助于维持心脏正常功能和血压稳定'
      ],
      recipes: [
        {
          name: '香煎鸡胸肉',
          materials: '鸡胸肉用盐、黑胡椒、柠檬汁腌制，煎至两面金黄，搭配烤蔬菜食用',
          method: '鸡胸肉用盐、黑胡椒、柠檬汁腌制，煎至两面金黄',
          feature: '低脂高蛋白，适合健身餐，搭配烤蔬菜更健康'
        },
        {
          name: '鸡胸肉蔬菜粥',
          materials: '鸡胸肉剁成肉末，与大米、青菜同煮成粥，清淡易消化，适合早餐',
          method: '鸡胸肉剁成肉末，与大米、青菜同煮成粥',
          feature: '清淡易消化，适合早餐，营养均衡'
        },
        {
          name: '泰式酸辣鸡胸肉沙拉',
          materials: '熟鸡胸肉撕成丝，与黄瓜、洋葱、香菜混合，淋酸辣汁，开胃低卡',
          method: '熟鸡胸肉撕成丝，与黄瓜、洋葱、香菜混合，淋酸辣汁',
          feature: '开胃低卡，适合减脂餐，口感清爽'
        }
      ]
    }
  },

  onLoad(options) {
    if (options.name && options.image) {
      const foodName = decodeURIComponent(options.name);
      const foodImage = decodeURIComponent(options.image);
      
      // 查找食物数据
      const foodData = this.findFoodData(foodName);
      
      // 合并营养数据、矿物质和维生素数据
      const nutritionData = {
        ...foodData.nutrition,
        ...foodData.minerals,
        ...foodData.vitamins
      };
      
      this.setData({
        foodName: foodName,
        foodImage: foodImage,
        nutritionData: nutritionData,
        healthBenefits: foodData.healthBenefits || [],
        recipes: foodData.recipes || []
      });
    }
  },

  // 根据食物名称查找数据
  findFoodData(foodName) {
    // 模糊匹配食物名称
    for (let key in this.foodDatabase) {
      if (foodName.includes(key) || key.includes(foodName)) {
        return this.foodDatabase[key];
      }
    }
    
    // 如果没有找到匹配的数据，返回默认数据
    return {
      nutrition: {
        energy: '300',
        protein: '10',
        fat: '5',
        fiber: '2',
        carbohydrate: '50',
        water: '85',
        ash: '0.3'
      },
      minerals: {
        calcium: '5',
        phosphorus: '12',
        iron: '0.1',
        potassium: '119',
        sodium: '1',
        magnesium: '5',
        zinc: '0.04'
      },
      vitamins: {
        vitaminA: '3',
        vitaminB1: '0.02',
        vitaminB2: '0.02',
        vitaminC: '4',
        vitaminE: '0.11',
        niacin: '0.1',
        folate: '3'
      },
      healthBenefits: [
        '抗氧化&抗炎',
        '促进心血健康',
        '控糖&防糖尿病',
        '促进肠道健康'
      ],
      recipes: [
        {
          name: '肉桂烤苹果（低糖暖胃）',
          materials: '红富士苹果1个,肉桂粉1/2茶匙,核桃碎10g,蜂蜜5g（可选）',
          method: '苹果横向切去顶部，挖掉果核（留底部）。填入核桃碎，撒肉桂粉，淋少许蜂蜜。放入烤箱180℃烤15-20分钟，至果肉软糯',
          feature: '酸甜脆爽，适合健身餐，维生素C促进铁吸收'
        },
        {
          name: '苹果鸡胸沙拉（高蛋白低脂）',
          materials: '红富士苹果1/2个（切薄片）,鸡胸肉100g（煮熟撕条）,羽衣甘蓝50g,柠檬汁1汤匙,橄榄油5g',
          method: '鸡胸肉用盐、黑胡椒腌制后煮熟撕条。苹果片泡柠檬水防氧化，与羽衣甘蓝拌匀。淋橄榄油+柠檬汁，撒坚果碎即可',
          feature: '酸甜脆爽，适合健身餐，维生素C促进铁吸收'
        }
      ]
    };
  },

  // 收藏/取消收藏
  onCollect() {
    this.setData({
      isCollected: !this.data.isCollected
    });
    
    wx.showToast({
      title: this.data.isCollected ? '已收藏' : '已取消收藏',
      icon: 'success'
    });
  },

  // 展开/收起营养信息
  openNutritionInfo() {
    this.setData({
      nutritionExpanded: !this.data.nutritionExpanded
    });
  },

  // 展开/收起矿物质信息
  openMineralInfo() {
    this.setData({
      mineralExpanded: !this.data.mineralExpanded
    });
  },

  // 展开/收起维生素信息
  openVitaminInfo() {
    this.setData({
      vitaminExpanded: !this.data.vitaminExpanded
    });
  }
})