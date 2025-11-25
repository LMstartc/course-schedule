<template>
  <view class="modal-wrapper" :class="{ visible: visible }">
    <!-- 背景遮罩 -->
    <view class="backdrop" @click="closeModal"></view>

    <!-- 弹窗内容 -->
    <view class="modal-content">
      <view class="modal-header">
        <text class="modal-title">Semester Settings</text>
        <view class="close-btn" @click="closeModal">
          <text class="close-icon">✕</text>
        </view>
      </view>

      <view class="form-body">
        <!-- 开学日期 -->
        <view class="form-item">
          <text class="label">学期开始时间</text>
          <picker mode="date" :value="formData.startDate" @change="onDateChange">
            <view class="input-field picker-field">
              <text>{{ formData.startDate || 'Select Date' }}</text>
              <text class="picker-arrow">📅</text>
            </view>
          </picker>
          <text class="hint-text">这将确定第一周的日期。</text>
        </view>

        <!-- 总周数 -->
        <view class="form-item">
          <text class="label">总的周数</text>
          <view class="stepper-row">
            <view class="stepper-btn" @click="decrementWeeks">−</view>
            <view class="stepper-value">{{ formData.totalWeeks }} Weeks</view>
            <view class="stepper-btn" @click="incrementWeeks">+</view>
          </view>
        </view>

        <!-- 当前周次展示 (只读，用于确认) -->
        <view class="info-box">
          <text class="info-label">Current Status</text>
          <text class="info-value">Today is Week {{ calculatedCurrentWeek }}</text>
        </view>
      </view>

      <!-- 底部按钮 -->
      <view class="modal-footer">
        <button class="btn-save" @click="handleSave">Save Settings</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { onLoad } from '@dcloudio/uni-app'
import { reactive, watch, computed } from 'vue'
import { useStore } from 'vuex'
const store = useStore()
const props = defineProps<{
  visible: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
}>()

const formData = reactive({
  startDate: '',
  totalWeeks: 22,
})

// // Initialize form data when modal opens
// watch(
//   () => props.visible,
//   (newVal) => {
//     if (newVal) {
//       formData.startDate = store.state.currentDay
//       formData.totalWeeks = store.state.currentWeek
//     }
//   },
// )

const calculatedCurrentWeek = computed(() => {
  if (!formData.startDate) return '?'
  const start = new Date(formData.startDate).getTime()
  const now = new Date().getTime()
  console.log(now)
  if (now < start) return 0
  const diffTime = now - start
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  const week = Math.ceil(diffDays / 7)
  return week > 0 ? week : 1
})

const closeModal = () => {
  emit('close')
}

const handleSave = () => {
  store.commit('setWeekStatDate', formData)
  console.log(formData)
  closeModal()
}

const onDateChange = (e: any) => {
  formData.startDate = e.detail.value
}

const incrementWeeks = () => {
  if (formData.totalWeeks < 30) formData.totalWeeks++
}

const decrementWeeks = () => {
  if (formData.totalWeeks > 1) formData.totalWeeks--
}
defineExpose({
  calculatedCurrentWeek,
})
onLoad(() => {
  formData.startDate = store.state.StartInfo.startDate
  formData.totalWeeks = store.state.StartInfo.totalWeeks
})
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
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40rpx;
}

.modal-title {
  font-size: 40rpx;
  font-weight: 800;
  color: #1e293b;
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
