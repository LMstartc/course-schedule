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
            <text class="label">课程名称</text>
            <input
              class="input-field"
              placeholder="e.g. Advanced Mathematics"
              placeholder-class="placeholder-style"
              v-model="formData.name"
            />
          </view>
          <!-- 教师名称 -->
          <view class="form-item">
            <text class="label">老师姓名</text>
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
              <text class="label">上课时间</text>
              <picker mode="time" :value="formData.startTime" @change="onStartTimeChange">
                <view class="input-field picker-field">
                  <text>{{ formData.startTime || 'Select' }}</text>
                </view>
              </picker>
            </view>
            <view class="form-item half">
              <text class="label">下课时间</text>
              <picker mode="time" :value="formData.endTime" @change="onEndTimeChange">
                <view class="input-field picker-field">
                  <text>{{ formData.endTime || 'Select' }}</text>
                </view>
              </picker>
            </view>
          </view>

          <!-- 地点 -->
          <view class="form-item">
            <text class="label">上课地点</text>
            <input
              class="input-field"
              placeholder="e.g. Building A, Room 101"
              placeholder-class="placeholder-style"
              v-model="formData.location"
            />
          </view>

          <!-- 颜色选择 -->
          <view class="form-item">
            <text class="label">颜色主题</text>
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
        <button class="btn-save" @click="handleSave">添加课程</button>
      </view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref, reactive, computed, watch, toRaw } from 'vue'
import { CourseItem } from '@/types/course'
import { useStore } from 'vuex'
const store = useStore()
const props = defineProps<{
  visible: boolean
}>()

const emit = defineEmits<{
  (e: 'close'): void
  (e: 'save', data: CourseItem): void
}>()

const formData = reactive<CourseItem>({
  name: '',
  startweek: 3, // Default to week 3
  endweek: 16,
  date: 2,
  startTime: '09:00',
  endTime: '10:30',
  location: '',
  colorClass: 'indigo',
  icon: '📚',
  teacher: '',
})

// Options for pickers
const weekOptions = Array.from({ length: 22 }, (_, i) => {
  return `第${i + 1}周`
})
const dayOptions = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday']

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
  emit('save', toRaw(formData))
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
.scrool-content {
  height: 600rpx;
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
  padding-bottom: calc(40rpx + constant(safe-area-inset-bottom)); /* iOS safe area */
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
  height: 30%;
  display: flex;
  flex-direction: column;
  gap: 32rpx;
}

.form-item {
  display: flex;
  flex-direction: column;
  gap: 12rpx;
}

.form-row {
  display: flex;
  gap: 24rpx;
}

.half {
  flex: 1;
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
}

.placeholder-style {
  color: #cbd5e1;
}

.color-options {
  display: flex;
  gap: 24rpx;
  margin-top: 8rpx;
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

.color-circle.selected {
  transform: scale(1.15);
  border: 4rpx solid #ffffff;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.15);
}

.check-icon {
  color: white;
  font-size: 28rpx;
  font-weight: bold;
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
