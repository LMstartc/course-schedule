<template>
  <view class="course-card">
    <!-- 左侧时间轴 -->
    <view class="time-column">
      <text class="start-time">{{ course.startTime }}</text>
      <text class="end-time">{{ course.endTime }}</text>
    </view>

    <!-- 右侧内容卡片 -->
    <view class="info-card" :class="`bg-${course.colorClass}-subtle`">
      <view class="card-header">
        <text class="course-name">{{ course.name }}</text>
        <!-- more-btn 使用 stop 修饰符阻止向父元素冒泡，并触发 openRemend 事件 -->
        <view class="more-btn" @click.stop="openRemend" @tap.stop="openRemend">
          <text class="more-dot">•••</text>
        </view>
      </view>

      <view class="card-footer">
        <view class="location-tag" :class="`text-${course.colorClass}`">
          <text class="location-icon">📍</text>
          <text class="location-text">{{ course.location }}</text>
        </view>
        <text class="course-icon">{{ course.icon }}</text>
      </view>

      <!-- 装饰性左侧边框 -->
      <view class="accent-bar" :class="`bg-${course.colorClass}`"></view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { CourseItem } from '@/types/course'
import { computed } from 'vue'
import { useStore } from 'vuex'
const store = useStore()
const emit = defineEmits<{
  (e: 'openRemend', index: number): void
}>()

const props = defineProps<{
  course: CourseItem
}>()

function openRemend() {
  const index = store.state.courses.findIndex((c: CourseItem) => c.name === props.course.name)
  emit('openRemend', index)
}
</script>

<style lang="scss" scoped>
.course-card {
  display: flex;
  align-items: stretch;
  gap: 24rpx;
}

.time-column {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 100rpx;
  padding-right: 24rpx;
  border-right: 2rpx solid #f1f5f9;
}

.start-time {
  font-size: 32rpx;
  font-weight: 800;
  color: #334155;
}

.end-time {
  font-size: 22rpx;
  font-weight: 500;
  color: #94a3b8;
  margin-top: 4rpx;
}

.info-card {
  flex: 1;
  background-color: #ffffff;
  padding: 24rpx 32rpx;
  border-radius: 32rpx;
  position: relative;
  overflow: hidden;
  box-shadow: 0 4rpx 20rpx rgba(0, 0, 0, 0.03);
  border: 2rpx solid #f8fafc;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 16rpx;
}

.course-name {
  font-size: 30rpx;
  font-weight: 700;
  color: #1e293b;
  max-width: 85%;
}

.more-btn {
  padding: 4rpx 12rpx;
}

.more-dot {
  font-size: 24rpx;
  color: #cbd5e1;
  letter-spacing: 2rpx;
}

.card-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.location-tag {
  display: flex;
  align-items: center;
  gap: 8rpx;
  background-color: rgba(255, 255, 255, 0.6);
  padding: 6rpx 16rpx;
  border-radius: 12rpx;
}

.location-icon {
  font-size: 24rpx;
}

.location-text {
  font-size: 24rpx;
  font-weight: 600;
}

.course-icon {
  font-size: 40rpx;
  opacity: 0.8;
}

.accent-bar {
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 8rpx;
}

/* 动态颜色类 (需要在全局样式或这里定义) */
.bg-indigo {
  background-color: #6366f1;
}
.text-indigo {
  color: #6366f1;
}
.bg-indigo-subtle {
  background-color: #f5f7ff;
}

.bg-blue {
  background-color: #3b82f6;
}
.text-blue {
  color: #3b82f6;
}
.bg-blue-subtle {
  background-color: #eff6ff;
}

.bg-emerald {
  background-color: #10b981;
}
.text-emerald {
  color: #059669;
}
.bg-emerald-subtle {
  background-color: #ecfdf5;
}

.bg-rose {
  background-color: #e8546d;
}
.text-rose {
  color: #f53c5b;
}
.bg-rose-subtle {
  background-color: #f1e9eb;
}
.bg-orange {
  background-color: #ed975a;
}
.text-orange {
  color: #f97316;
}
.bg-orange-subtle {
  background-color: #f1e6df;
}
</style>
