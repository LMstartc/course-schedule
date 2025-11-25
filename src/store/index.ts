import { createStore } from 'vuex'
import { CourseItem } from '@/types/course'
export const store = createStore({
  state: {
    currentWeek: '0',
    currentDay: '1',
    courses: [] as CourseItem[],
    StartInfo: {
      startDate: '' as string,
      totalWeeks: 22 as number,
    },
  },
  mutations: {
    setCurrentWeek(state, week: string) {
      state.currentWeek = week
    },
    setCurrentDay(state, day: string) {
      state.currentDay = day
    },
    setCourses(state, course: CourseItem) {
      state.courses.push(course)
      console.log(state.courses)
      uni.setStorageSync('Scoures', state.courses)
    },
    getCources(state) {
      const coursesSave = uni.getStorageSync('Scoures')
      if (coursesSave) {
        state.courses = coursesSave
      }
      state.StartInfo = uni.getStorageSync('StartInfo')
    },
    setWeekStatDate(state, data: { startDate: string; totalWeeks: number }) {
      state.StartInfo = data
      uni.setStorageSync('StartInfo', state.StartInfo)
    },
    DeleteCourse(state, index: number) {
      state.courses.splice(index, 1)
      uni.setStorageSync('Scoures', state.courses)
    },
    upData(state, prams: { index: number; course: CourseItem }) {
      state.courses[prams.index] = prams.course
      uni.setStorageSync('Scoures', state.courses)
    },
  },
  actions: {
    async sortCourses({ state, commit }) {
      // ❗模拟异步请求
      await new Promise((resolve) => setTimeout(resolve, 300))
      state.courses.sort((a, b) => a.startTime.localeCompare(b.startTime))
    },
  },
})
