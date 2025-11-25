<template>
  <view class="custom-tabbar">
    <view
      v-for="(item, index) in tabs"
      :key="item.pagePath"
      class="tab-item"
      :class="{ active: current === index }"
      @click="switchTab(item, index)"
    >
      <image class="icon" :src="current === index ? item.selectedIcon : item.icon" />
      <text class="text">{{ item.text }} </text>
    </view>
  </view>
</template>

<script setup lang="ts">
import { ref } from 'vue'

const props = defineProps({
  current: { type: Number, default: 0 },
})
type TabItem = {
  text: string
  pagePath: string
  icon: string
  selectedIcon: string
}

const tabs: TabItem[] = [
  {
    text: '首页',
    pagePath: '/pages/index/index',
    icon: '../static/schedule.png',
    selectedIcon: '../static/schedule-active.png',
  },
  {
    text: '我的',
    pagePath: '/pages/profile/profile',
    icon: '../static/my.png',
    selectedIcon: '../static/my-active.png',
  },
]

const switchTab = (item: TabItem, index: number) => {
  if (props.current === index) return

  uni.redirectTo({ url: item.pagePath })
}
</script>

<style lang="scss" scoped>
.custom-tabbar {
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;

  height: 54px;
  padding: 6px 20px;

  display: flex;
  justify-content: space-around;
  align-items: center;

  background: rgba(255, 255, 255, 0.85);
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  backdrop-filter: blur(12px); // 毛玻璃效果（H5 支持）

  border-radius: 16px 16px 0 0; // 顶部圆角
}

.tab-item {
  flex: 1;
  text-align: center;
  color: #888;
  transition: all 0.25s ease;

  display: flex;
  flex-direction: column;
  align-items: center;

  .icon {
    width: 26px;
    height: 26px;
    margin-bottom: 2px;
    // transition: transform 0.25s;
  }

  .text {
    font-size: 12px;
  }

  &.active {
    color: #f9038a;

    .icon {
      transform: scale(1.15); // 放大动画
    }
  }
}
</style>
