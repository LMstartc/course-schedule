<template>
  <view class="header-wrapper">
    <!-- 状态栏占位，适配刘海屏 -->
    <view :style="{ height: statusBarHeight + 'px' }" class="status-bar"></view>

    <view class="header-content">
      <!-- 顶部标题行 -->
      <view class="nav-row">
        <view class="nav-left">
          <!-- 添加课程按钮 -->
          <view class="add-btn" hover-class="add-btn-hover" @click="onAddCourse">
            <text class="add-icon">+</text>
          </view>
          <view class="title-info">
            <text class="main-title">韶院课程表</text>

            <!-- 下拉选择框 -->
            <picker
              mode="selector"
              :range="courseOptions"
              :value="currentCourseIndex"
              @change="onCourseChange"
              class="picker-container"
            >
              <view class="picker-inner">
                <text class="sub-title-active">{{ courseOptions[currentCourseIndex] }}</text>
                <text class="dropdown-arrow">▼</text>
              </view>
            </picker>
          </view>
        </view>

        <view class="nav-right">
          <!-- 设置按钮 -->
          <view class="action-btn settings-btn" @click="onSettings">
            <text class="btn-icon">⚙️</text>
          </view>
        </view>
      </view>

      <!-- 周次选择器 -->
      <WeekSelector :currentWeek="currentCourseIndex" />
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import WeekSelector from './WeekSelector.vue'
import { useStore } from 'vuex'
import { onLoad } from '@dcloudio/uni-app'
const props = defineProps<{
  FirstWeekData: number
}>()
const store = useStore()
const emit = defineEmits<{
  (e: 'AddCourse'): void
  (e: 'Settings'): void
}>()
const onAddCourse = () => {
  emit('AddCourse')
}
const onSettings = () => {
  emit('Settings')
}
// 模拟下拉选项数据
const courseOptions = computed(() => {
  return Array.from({ length: store.state.StartInfo.totalWeeks }, (_, i) => `第 ${i + 1}周`) // 示例：课程表 1, 课程表 2, ...
})
const currentCourseIndex = computed(() => {
  return Number(store.state.currentWeek)
})

// 获取系统状态栏高度
const statusBarHeight = ref(20)
uni.getSystemInfo({
  success: (res) => {
    if (res.statusBarHeight) {
      statusBarHeight.value = res.statusBarHeight
    }
  },
})

const onCourseChange: UniHelper.SelectorPickerOnChange = (ev) => {
  store.commit('setCurrentWeek', ev.detail.value)
}
onLoad(() => {
  console.log(currentCourseIndex.value, '@@@@')
})
</script>

<style lang="scss" scoped>
.header-wrapper {
  background-color: #f8fafc;
  position: sticky; /* 吸顶效果 */
  top: 0;
  z-index: 100;
  padding-bottom: 20rpx;
  box-shadow: 0 20rpx 40rpx -20rpx rgba(0, 0, 0, 0.05); /* 下方轻微阴影 */
}

/* Add Button Styles */
.add-btn {
  width: 88rpx;
  height: 88rpx;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  border-radius: 28rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 20rpx rgba(79, 70, 229, 0.3);
  transition: all 0.2s ease;
}

/* 点击时的按压效果 */
.add-btn-hover {
  transform: scale(0.95);
  opacity: 0.9;
}

.add-icon {
  font-size: 56rpx;
  color: #fff;
  font-weight: 300;
  margin-top: -4rpx; /* 微调垂直居中 */
  margin-left: 2rpx; /* 微调水平居中 */
}
.status-bar {
  width: 100%;
  background-color: #f8fafc;
}

.header-content {
  display: flex;
  flex-direction: column;
}

.nav-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 24rpx 40rpx;
}

.nav-left {
  display: flex;
  align-items: center;
  gap: 24rpx;
}

.logo-container {
  width: 88rpx;
  height: 88rpx;
  background: linear-gradient(135deg, #6366f1, #4f46e5);
  border-radius: 28rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 20rpx rgba(79, 70, 229, 0.3);
}

.logo-icon {
  font-size: 40rpx;
  color: #fff;
}

.title-info {
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.main-title {
  font-size: 36rpx;
  font-weight: 800;
  color: #1e293b;
  letter-spacing: -0.5rpx;
  line-height: 1.2;
}

/* Picker Styles */
.picker-container {
  margin-top: 6rpx;
}

.picker-inner {
  display: flex;
  align-items: center;
  //background-color: rgba(152, 154, 240, 0.08); /* 轻微的背景色暗示可点击 */
  padding: 4rpx 12rpx;
  border-radius: 8rpx;
  align-self: flex-start;
  margin-left: -8rpx; /* 视觉微调对齐 */
}

.sub-title-active {
  font-size: 24rpx;
  font-weight: 600;
  color: #4f46e5; /* Indigo 600 - 强调色 */
}

.dropdown-arrow {
  font-size: 18rpx;
  color: #6366f1;
  margin-left: 8rpx;
  opacity: 0.8;
}

.nav-right {
  display: flex;
  align-items: center;
}

.action-btn {
  width: 80rpx;
  height: 80rpx;
  border-radius: 50%;
  background-color: #ffffff;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2rpx solid #f1f5f9;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.02);
}
.settings-btn {
  background-color: #f8fafc;
  border-color: #e2e8f0;
}
.btn-icon {
  font-size: 32rpx;
  color: #64748b;
}
</style>
