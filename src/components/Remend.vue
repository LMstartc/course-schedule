<template>
  <view class="modal-wrapper" :class="{ visible: visible }">
    <!-- 背景遮罩 -->
    <view class="backdrop" @click="closeModal"></view>

    <!-- 弹窗内容 -->
    <view class="modal-content">
      <view class="modal-header">
        <text class="modal-title">New Course</text>
        <view class="close-btn" @click="closeModal">
          <text class="close-icon">✕</text>
        </view>
      </view>
      <scroll-view scroll-y class="scrool-content">
        <view class="form-body">
          <!-- 课程名称 -->
          <view class="form-item">
            <text class="label">Course Name</text>
            <input
              class="input-field"
              placeholder="e.g. Advanced Mathematics"
              placeholder-class="placeholder-style"
              v-model="formData.name"
            />
          </view>
          <!-- 教师名称 -->
          <view class="form-item">
            <text class="label">Techer Name</text>
            <input
              class="input-field"
              placeholder="请输入教师名称"
              placeholder-class="placeholder-style"
              v-model="formData.teacher"
            />
          </view>

          <!-- 周次和星期选择 -->

          <view class="form-row">
            <view class="form-item half">
              <text class="label">开始的周次</text>
              <picker
                mode="selector"
                :range="weekOptions"
                :value="startweekIndex"
                @change="onStartWeekChange"
              >
                <view class="input-field picker-field">
                  <text>{{
                    weekOptions[startweekIndex] ? weekOptions[startweekIndex] : 'Select'
                  }}</text>
                </view>
              </picker>
            </view>
            <view class="form-item half">
              <text class="label">结束的周次</text>
              <picker
                mode="selector"
                :range="weekOptions"
                :value="endweekIndex"
                @change="onEndWeekChange"
              >
                <view class="input-field picker-field">
                  <text>{{
                    weekOptions[endweekIndex] ? weekOptions[endweekIndex] : '请选择'
                  }}</text>
                </view>
              </picker>
            </view>
          </view>
          <view class="form-row">
            <view class="form-item half">
              <text class="label">星期</text>
              <picker mode="selector" :range="dayOptions" :value="dayIndex" @change="onDayChange">
                <view class="input-field picker-field">
                  <text>{{ dayOptions[dayIndex] ? dayOptions[dayIndex] : '请选择' }}</text>
                </view>
              </picker>
            </view>
          </view>
          <!-- 时间选择 (一行两列) -->
          <view class="form-row">
            <view class="form-item half">
              <text class="label">Start Time</text>
              <picker mode="time" :value="formData.startTime" @change="onStartTimeChange">
                <view class="input-field picker-field">
                  <text>{{ formData.startTime || 'Select' }}</text>
                </view>
              </picker>
            </view>
            <view class="form-item half">
              <text class="label">End Time</text>
              <picker mode="time" :value="formData.endTime" @change="onEndTimeChange">
                <view class="input-field picker-field">
                  <text>{{ formData.endTime || 'Select' }}</text>
                </view>
              </picker>
            </view>
          </view>

          <!-- 地点 -->
          <view class="form-item">
            <text class="label">Location</text>
            <input
              class="input-field"
              placeholder="e.g. Building A, Room 101"
              placeholder-class="placeholder-style"
              v-model="formData.location"
            />
          </view>

          <!-- 颜色选择 -->
          <view class="form-item">
            <text class="label">Color Theme</text>
            <view class="color-options">
              <view
                v-for="color in colors"
                :key="color.value"
                class="color-circle"
                :class="[`bg-${color.value}`, { selected: formData.colorClass === color.value }]"
                @click="selectColor(color.value)"
              >
                <text v-if="formData.colorClass === color.value" class="check-icon">✓</text>
              </view>
            </view>
          </view>
        </view>
      </scroll-view>

      <!-- 底部按钮 -->
      <view class="modal-footer">
        <button class="btn-save" @click="handleSave">修改</button>
        <button class="btn-delete" @click="handleDelete">删除</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, toRaw } from 'vue'
import { CourseItem } from '@/types/course'
import { useStore } from 'vuex'
import { onLoad, onShow } from '@dcloudio/uni-app'
const store = useStore()
const props = defineProps<{
  visible: boolean
  index: number
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'save', data: CourseItem, index: number): void
}>()

const formData = reactive({} as CourseItem)
watch(
  () => props.index,
  (newCourse) => {
    Object.assign(formData, store.state.courses[newCourse])
  },
  { immediate: true },
)
// Options for pickers
const weekOptions = Array.from({ length: 22 }, (_, i) => {
  return `第${i + 1}周`
})
const dayOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']
const handleDelete = () => {
  store.commit('DeleteCourse', props.index)
  emit('close')
}
const colors = [
  { value: 'indigo', label: 'Indigo' },
  { value: 'blue', label: 'Blue' },
  { value: 'emerald', label: 'Emerald' },
  { value: 'orange', label: 'Orange' },
  { value: 'rose', label: 'Rose' },
]

// Computed indices for pickers to sync with formData
const startweekIndex = computed(() => {
  return formData.startweek - 1
})
const endweekIndex = computed(() => {
  return formData.endweek - 1
})
const dayIndex = computed(() => {
  return formData.date - 1
})

const closeModal = () => {
  emit('close')
}

const handleSave = () => {
  emit('save', toRaw(formData), props.index)
  console.log(toRaw(formData))
  closeModal()
}

const onStartWeekChange = (e: any) => {
  const index = e.detail.value
  formData.startweek = +index + 1
  console.log(formData.startweek)
}
const onEndWeekChange = (e: any) => {
  const index = e.detail.value
  formData.endweek = +index + 1
  console.log(formData.endweek)
}
const onDayChange = (e: any) => {
  const index = e.detail.value
  formData.date = +index + 1
  console.log(formData.date)
}

const onStartTimeChange = (e: any) => {
  formData.startTime = e.detail.value
}

const onEndTimeChange = (e: any) => {
  formData.endTime = e.detail.value
}

const selectColor = (color: string) => {
  formData.colorClass = color
}
</script>

<style lang="scss" scoped>
.modal-wrapper {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5); /* 半透明背景 */
  display: flex;
  justify-content: center; /* 水平居中 */
  align-items: center; /* 垂直居中 */
  visibility: hidden;
  transition: opacity 0.3s;
  z-index: 999;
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
  width: 80%; /* 弹框宽度，可调整 */
  max-width: 500px;
  background-color: #fff;
  border-radius: 20px;
  padding: 40rpx;
  transform: scale(0.8); /* 初始缩放 */
  transition: transform 0.3s cubic-bezier(0.25, 1, 0.5, 1);
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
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
.scrool-content {
  height: 600rpx;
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

.color-options {
  display: flex;
  gap: 24rpx;
  margin-top: 8rpx;
}
.btn-save {
  margin-top: 48rpx;
  width: 40%;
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
.btn-delete {
  margin-top: 48rpx;
  width: 40%;
  height: 108rpx;
  background-color: #f30e11;
  color: #ffffff;
  border-radius: 28rpx;
  font-size: 32rpx;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8rpx 20rpx rgba(30, 41, 59, 0.25);
}
.modal-footer {
  display: flex;
  flex-direction: row;
  justify-items: center;
  margin-top: 40rpx;
}
.btn-save:active {
  transform: scale(0.98);
}
.color-circle {
  width: 72rpx;
  height: 72rpx;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}
/* Color Classes */
.bg-indigo {
  background-color: #6366f1;
}
.bg-blue {
  background-color: #3b82f6;
}
.bg-emerald {
  background-color: #10b981;
}
.bg-orange {
  background-color: #f97316;
}
.bg-rose {
  background-color: #f43f5e;
}
</style>
