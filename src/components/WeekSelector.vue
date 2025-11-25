<template>
  <view class="selector-container">
    <view class="date-scroll">
      <view
        v-for="date in 7"
        :key="date"
        :id="'date-idx-' + date"
        class="date-card"
        :class="{ 'date-card-active': currentDate === date }"
        @click="handleSelect(date)"
      >
        <text class="label-text" :class="{ 'text-white-alpha': currentDate === date }">星期</text>
        <text class="date-num" :class="{ 'text-white': currentDate === date }">{{
          week[date - 1]
        }}</text>

        <!-- 选中状态下的小白点装饰 -->
        <!-- <view v-if="currentDate === date" class="active-dot"></view> -->
      </view>

      <!-- 右侧占位，保证最后一个能滚出来 -->
      <view class="spacer-end"></view>
    </view>
  </view>
</template>

<script setup lang="ts">
import { computed, ref } from 'vue'
import { useStore } from 'vuex'
const store = useStore()
const props = defineProps({
  currentWeek: {
    type: Number,
    required: true,
  },
})
const currentDate = ref<number>(1)
const week = ['一', '二', '三', '四', '五', '六', '日']
// 计算需要滚动到的元素ID，为了居中，我们通常滚动到目标的前一个或两个元素
const scrollId = computed(() => {
  const target = Math.max(1, currentDate.value - 1)
  return `date-idx-${target}`
})

const handleSelect = (date: number) => {
  currentDate.value = date
  store.commit('setCurrentDay', date.toString())
}
</script>

<style lang="scss" scoped>
.selector-container {
  width: 100%;
  height: 120rpx;
  padding-top: 10rpx;
}

.date-scroll {
  display: flex;
  justify-content: space-between;
  width: 100%;
  height: 160rpx;
  white-space: nowrap;
}

.date-card {
  display: inline-flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  width: 70rpx;
  height: 80rpx;
  margin-left: 24rpx;
  background-color: #ffffff;
  border-radius: 32rpx;
  transition: all 0.3s cubic-bezier(0.25, 0.8, 0.25, 1);
  position: relative;
  border: 2rpx solid transparent;
  margin-top: 13rpx;
}

/* 第一个元素的左边距大一点 */
.date-card:first-child {
  margin-left: 40rpx;
}

.date-card-active {
  background-color: #6366f1; /* Indigo 500 */
  transform: scale(1.08); /* 选中放大 */
  box-shadow: 0 16rpx 32rpx rgba(99, 102, 241, 0.3);
  z-index: 1;
}

.label-text {
  font-size: 20rpx;
  font-weight: 700;
  color: #94a3b8;
  margin-bottom: 4rpx;
}

.date-num {
  font-size: 36rpx;
  font-weight: 800;
  color: #334155;
  line-height: 1;
}

.text-white {
  color: #ffffff;
}

.text-white-alpha {
  color: rgba(255, 255, 255, 0.7);
}

.active-dot {
  position: absolute;
  bottom: 12rpx;
  width: 8rpx;
  height: 8rpx;
  background-color: rgba(255, 255, 255, 0.8);
  border-radius: 50%;
}

.spacer-end {
  display: inline-block;
  width: 40rpx;
  height: 1rpx;
}
</style>
