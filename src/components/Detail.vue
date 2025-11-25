<template>
  <view class="modal-wrapper" :class="{ visible: visible }">
    <!-- 背景遮罩 -->
    <view class="backdrop" @click="closeModal"></view>

    <!-- 弹窗内容：课程详情（只读） -->
    <view class="modal-content">
      <view class="modal-header">
        <text class="modal-title">{{ '课程详情' }}</text>
      </view>

      <view class="form-body">
        <!-- 课程基本信息 -->
        <view class="form-item">
          <text class="label">课程名称</text>
          <view class="input-field">
            <text class="info-text">{{ course?.name || '—' }}</text>
          </view>
        </view>

        <view class="form-item">
          <text class="label">上课时间</text>
          <view class="input-field">
            <text class="info-text"
              >{{ weekOptions[course!.startweek] }}-{{ weekOptions[course!.endweek] }}
              {{ course?.startTime }}-{{ course?.endTime }}</text
            >
          </view>
        </view>

        <view class="form-item">
          <text class="label">上课地点</text>
          <view class="input-field">
            <text class="info-text">{{ course?.location || '—' }}</text>
          </view>
        </view>

        <view class="form-item">
          <text class="label">任课教师</text>
          <view class="input-field">
            <text class="info-text">{{ course?.teacher || '—' }}</text>
          </view>
        </view>
      </view>

      <!-- 底部按钮（关闭） -->
      <view class="modal-footer">
        <button class="btn-save" @click="closeModal">关闭</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { CourseItem } from '@/types/course'
import { computed, watch } from 'vue'

const props = defineProps<{
  visible: boolean
  course: CourseItem
}>()
// Options for pickers
const weekOptions = Array.from({ length: 22 }, (_, i) => {
  return `第${i + 1}周`
})
const emit = defineEmits<{
  (e: 'close'): void
}>()

const days = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']

const closeModal = () => {
  emit('close')
}

// 如果外部传入 course 发生变化，可在此处处理（例如预处理数据）
watch(
  () => props.course,
  (c) => {
    // 目前无额外处理，保留以便未来扩展
  },
)
</script>

<style lang="scss" scoped>
.modal-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 999;
  visibility: hidden;
  transition: visibility 0.3s;
}
.info-text {
  line-height: 100rpx; /* line-height = 高度 */
}
.modal-wrapper.visible {
  visibility: visible;
}

.backdrop {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.4);
  opacity: 0;
  transition: opacity 0.3s ease;
}

.visible .backdrop {
  opacity: 1;
}

.modal-content {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 90%;
  background-color: #ffffff;
  border-top-left-radius: 40rpx;
  border-top-right-radius: 40rpx;
  padding: 40rpx;
  padding-bottom: calc(40rpx + constant(safe-area-inset-bottom));
  padding-bottom: calc(40rpx + env(safe-area-inset-bottom));
  transform: translateY(100%);
  transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  box-shadow: 0 -10rpx 40rpx rgba(0, 0, 0, 0.05);
}

.visible .modal-content {
  transform: translateY(0);
}

.modal-header {
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 40rpx;
}

.modal-title {
  font-size: 40rpx;
  font-weight: 800;
  color: #1e293b;
  text-align: center;
}

.close-btn {
  padding: 10rpx;
}

.close-icon {
  font-size: 32rpx;
  color: #94a3b8;
}

.form-body {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.label {
  font-size: 24rpx;
  font-weight: 600;
  color: #64748b;
  text-transform: uppercase;
  letter-spacing: 1rpx;
}

.input-field {
  height: 96rpx;
  background-color: #f8fafc;
  border-radius: 24rpx;
  padding: 0 32rpx;
  font-size: 30rpx;
  color: #1e293b;
  font-weight: 500;
  border: 2rpx solid transparent;
  transition: all 0.2s;
}

.picker-field {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.picker-arrow {
  font-size: 32rpx;
  opacity: 0.6;
}

.hint-text {
  font-size: 22rpx;
  color: #94a3b8;
  margin-top: 4rpx;
}

.stepper-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background-color: #f8fafc;
  border-radius: 24rpx;
  padding: 12rpx;
}

.stepper-btn {
  width: 80rpx;
  height: 80rpx;
  background-color: #ffffff;
  border-radius: 20rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 40rpx;
  color: #1e293b;
  font-weight: 300;
  box-shadow: 0 2rpx 8rpx rgba(0, 0, 0, 0.05);
}

.stepper-value {
  font-size: 32rpx;
  font-weight: 700;
  color: #1e293b;
}

.info-box {
  background-color: #eff6ff; /* Blue 50 */
  border-radius: 20rpx;
  padding: 24rpx;
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 10rpx;
}

.info-label {
  font-size: 20rpx;
  color: #60a5fa;
  font-weight: 700;
  text-transform: uppercase;
  margin-bottom: 4rpx;
}

.info-value {
  font-size: 28rpx;
  color: #2563eb;
  font-weight: 600;
}

.btn-save {
  margin-top: 48rpx;
  width: 100%;
  height: 108rpx;
  background-color: #1e293b;
  color: #ffffff;
  border-radius: 28rpx;
  font-size: 32rpx;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 20rpx rgba(30, 41, 59, 0.25);
}

.btn-save:active {
  transform: scale(0.98);
}
</style>
