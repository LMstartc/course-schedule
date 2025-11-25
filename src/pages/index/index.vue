<template>
  <view class="page-container">
    <!-- 顶部导航栏 -->
    <TopNav
      @AddCourse="AddCourseModleShow = true"
      @Settings="SettingVisible = true"
      :-first-week-data="CurrentWeekNumber"
    />

    <!-- 课程表内容区域 -->
    <scroll-view class="content-scroll" scroll-y>
      <view class="schedule-container">
        <view class="section-header">
          <view>
            <text class="section-title">今日课程</text>
            <text class="section-subtitle">{{ currentDayString }}</text>
          </view>
          <view
            class="week-badge"
            @tap="ReSet"
            @touchstart="IsActive = true"
            @touchend="IsActive = false"
            @touchcancel="IsActive = false"
            :class="{ 'week-badge-active': IsActive }"
          >
            <text class="week-badge-text">{{ CurrentWeekNumber }} /{{ totalWeeks }}周</text>
          </view>
        </view>

        <!-- 课程列表 -->
        <view class="course-list">
          <ScheduleTable
            v-for="(course, index) in Courses"
            :course="course"
            :key="index"
            @tap="VisionDetail(course)"
            @openRemend="onOpenRemend"
          />
          <!-- 炫酷的空状态 -->
          <view v-if="Courses.length === 0" class="empty-state-cool">
            <view class="illustration-wrapper">
              <view class="glow-bg"></view>
              <view class="main-circle">
                <text class="emoji-icon">☕</text>
              </view>
              <view class="float-item item-sun">
                <text class="emoji-small">☀️</text>
              </view>
              <view class="float-item item-sparkle">
                <text class="emoji-small">✨</text>
              </view>
            </view>

            <text class="empty-title">Free Day! 🎉</text>
            <text class="empty-desc">今天没有课哦，去喝杯咖啡放松一下吧。</text>
            <view class="dashed-line"></view>
          </view>
        </view>

        <!-- 底部占位，防止内容被遮挡 -->
        <view class="footer-spacer"></view>
      </view>
    </scroll-view>
    <AddCourseModle
      :visible="AddCourseModleShow"
      @close="AddCourseModleShow = false"
      @save="SaveCourse"
    />
    <Setting :visible="SettingVisible" @close="SettingVisible = false" ref="settingRef" />
    <Detail :visible="IsDetailVisible" :course="DetailCourse" @close="IsDetailVisible = false" />
    <Remend
      :visible="IsRemendVisible"
      @close="IsRemendVisible = false"
      :index="RemendCourse"
      @save="upData"
    />
  </view>
</template>

<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import TopNav from '@/components/TopNav.vue'
import ScheduleTable from '@/components/ScheduleTable.vue'
import { useStore } from 'vuex'
import AddCourseModle from '@/components/AddCourseModle.vue'
import { onLoad } from '@dcloudio/uni-app'
import Setting from '@/components/Setting.vue'
import { CourseItem } from '@/types/course'
import Detail from '@/components/Detail.vue'
import Remend from '@/components/Remend.vue'
const store = useStore()
// 状态管理
const currentWeek = computed(() => Number(store.state.currentWeek) + 1)
const totalWeeks = computed(() => store.state.StartInfo.totalWeeks)
const AddCourseModleShow = ref<boolean>(false)
const SettingVisible = ref<boolean>(false)
const Courses = computed<CourseItem[]>(() => {
  return store.state.courses.filter((course: CourseItem) => {
    const week = +store.state.currentWeek + 1
    const date = +store.state.currentDay
    //console.log(week, date)
    if (course.startweek <= week && course.endweek >= week && course.date === date) {
      console.log(week, date)
      return course
    }
  })
})
const IsRemendVisible = ref(false)
const RemendCourse = ref(-1)
const onOpenRemend = (index: number) => {
  RemendCourse.value = index
  IsRemendVisible.value = true
}
const IsDetailVisible = ref(false)
const DetailCourse = ref({} as CourseItem)
const VisionDetail = (course: CourseItem) => {
  DetailCourse.value = course
  IsDetailVisible.value = true
  // IsRemendVisible.value = true
  console.log(course)
}
const IsActive = ref(false)
const ReSet = () => {
  store.commit('setCurrentWeek', (CurrentWeekNumber.value - 1).toString())
}
watch(
  () => IsActive.value,
  (newVal) => {
    console.log('StartInfo changed:', newVal)
    // setTimeout(() => {
    //   IsActive.value = false
    // }, 300)
  },
)
const WeekName = ['星期日', '星期一', '星期二', '星期三', '星期四', '星期五', '星期六']
const now = new Date()
const month = String(now.getMonth() + 1).padStart(2, '0')
const day = String(now.getDate()).padStart(2, '0')
const nowWeek = now.getDay()
const currentDayString = `${month}月${day}日 ${WeekName[nowWeek]}`
const settingRef = ref<InstanceType<typeof Setting>>()
// 获取当前周数
const CurrentWeekNumber = computed(() => {
  console.log(store.state.StartInfo.startDate)

  if (store.state.StartInfo.startDate) {
    const start = new Date(store.state.StartInfo.startDate).getTime()
    const Timenow = now.getTime()
    const diffTime = Timenow - start
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
    const week = Math.ceil(diffDays / 7)
    return week > 0 ? week : 1
  }
  return currentWeek.value
})
const upData = (data: CourseItem, index: number) => {
  store.commit('upData', { index, course: data })
}
const SaveCourse = (data: CourseItem) => {
  store.commit('setCourses', data)
}
// Courses.value.sort((a, b) => a.startTime.localeCompare(b.startTime))
onLoad(() => {
  // 可以在这里初始化或获取数据
  store.commit('getCources')
  store.dispatch('sortCourses')
  store.commit('setCurrentWeek', (CurrentWeekNumber.value - 1).toString())
})
</script>

<style lang="scss" scoped>
.page-container {
  min-height: 100vh;
  background-color: #f8fafc;
  display: flex;
  flex-direction: column;
  width: 100%;
}

.content-scroll {
  flex: 1;
  height: 0; /* 配合 flex:1 实现滚动 */
}

.schedule-container {
  padding: 40rpx;
  padding-top: 20rpx;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 40rpx;
}

.section-title {
  font-size: 40rpx;
  font-weight: 800;
  color: #1e293b;
  display: block;
}

.section-subtitle {
  font-size: 26rpx;
  font-weight: 500;
  color: #64748b;
  margin-top: 8rpx;
  display: block;
}

.week-badge {
  background-color: #ffffff;
  padding: 12rpx 24rpx;
  border-radius: 100rpx;
  border: 2rpx solid #f1f5f9;
  box-shadow: 0 4rpx 12rpx rgba(0, 0, 0, 0.02);
  transition: transform 0.3s ease; /* 动画过渡 */
}
.week-badge-active {
  background-color: #97eef0;
  transform: scale(1.1);
}

.week-badge-text {
  font-size: 24rpx;
  font-weight: 700;
  color: #94a3b8;
}
.week-badge-text-active {
  color: #303234;
}
.course-list {
  display: flex;
  flex-direction: column;
  gap: 32rpx;
}

.footer-spacer {
  height: 100rpx;
}

/* Empty State Styling */
.empty-state-cool {
  padding: 80rpx 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}
.illustration-wrapper {
  position: relative;
  width: 200rpx;
  height: 200rpx;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 40rpx;
}

.glow-bg {
  position: absolute;
  width: 100%;
  height: 100%;
  background: radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, rgba(248, 250, 252, 0) 70%);
  border-radius: 50%;
  animation: pulse 3s infinite;
}

@keyframes pulse {
  0% {
    transform: scale(0.95);
    opacity: 0.5;
  }
  50% {
    transform: scale(1.1);
    opacity: 0.8;
  }
  100% {
    transform: scale(0.95);
    opacity: 0.5;
  }
}

.main-circle {
  width: 140rpx;
  height: 140rpx;
  background-color: #ffffff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 20rpx 40rpx rgba(0, 0, 0, 0.05);
  z-index: 2;
  position: relative;
}

.emoji-icon {
  font-size: 64rpx;
}

.float-item {
  position: absolute;
  background-color: #ffffff;
  padding: 12rpx;
  border-radius: 20rpx;
  box-shadow: 0 8rpx 16rpx rgba(0, 0, 0, 0.05);
  z-index: 3;
}

.item-sun {
  top: 0;
  right: 10rpx;
  animation: float 4s ease-in-out infinite;
}

.item-sparkle {
  bottom: 10rpx;
  left: 10rpx;
  animation: float 3s ease-in-out infinite 1s; /* delay */
}

@keyframes float {
  0% {
    transform: translateY(0);
  }
  50% {
    transform: translateY(-10rpx);
  }
  100% {
    transform: translateY(0);
  }
}

.emoji-small {
  font-size: 32rpx;
}

.empty-title {
  font-size: 40rpx;
  font-weight: 800;
  color: #1e293b;
  margin-bottom: 16rpx;
}

.empty-desc {
  font-size: 28rpx;
  color: #94a3b8;
  text-align: center;
  max-width: 500rpx;
  line-height: 1.5;
}

.dashed-line {
  margin-top: 60rpx;
  width: 120rpx;
  height: 2rpx;
  border-bottom: 4rpx dashed #e2e8f0;
}
</style>
