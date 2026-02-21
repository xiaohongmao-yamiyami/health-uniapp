const formatTime = date => {
  const year = date.getFullYear()
  const month = date.getMonth() + 1
  const day = date.getDate()
  const hour = date.getHours()
  const minute = date.getMinutes()
  const second = date.getSeconds()

  return `${[year, month, day].map(formatNumber).join('/')} ${[hour, minute, second].map(formatNumber).join(':')}`
}

const formatNumber = n => {
  n = n.toString()
  return n[1] ? n : `0${n}`
}

// 获取营养计划数据
function getNutritionPlanData() {
  const nutritionPlan = wx.getStorageSync('nutritionPlan')
  
  if (nutritionPlan) {
    return {
      maxCalories: nutritionPlan.dailyCalories || 0,    // 最大卡路里
      maxProtein: nutritionPlan.protein || 0,           // 最大蛋白质（克）
      maxFat: nutritionPlan.fat || 0,                   // 最大脂肪（克）
      maxCarbs: nutritionPlan.carbs || 0,               // 最大碳水化合物（克）
      goal: nutritionPlan.goal || '',                   // 目标（lose/gain/maintain）
      activityLevel: nutritionPlan.activityLevel || '', // 活动水平
      recommendedFood: nutritionPlan.recommendedFood || '', // 推荐食物
      illness: nutritionPlan.illness || ''              // 疾病信息
    }
  }
  
  return null
}

// 检查是否有营养计划
function hasNutritionPlan() {
  const choosePlan = wx.getStorageSync('choosePlan')
  const nutritionPlan = wx.getStorageSync('nutritionPlan')
  return !!(choosePlan && nutritionPlan)
}

module.exports = {
  formatTime: formatTime,
  getNutritionPlanData: getNutritionPlanData,
  hasNutritionPlan: hasNutritionPlan
}
