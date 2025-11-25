// 模拟课程数据类型
export type CourseItem = {
  name: string
  startweek: number
  endweek: number
  date: number // 星期几，1-7
  startTime: string
  endTime: string
  location: string
  colorClass: string // 对应 Tailwind 或 CSS 类
  icon: string
  teacher?: string
}
