<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import type { AlertItem } from '@/types/dashboard'

const props = defineProps<{
  alerts: AlertItem[]
}>()

const currentIndex = ref(0)
let timer: ReturnType<typeof setInterval> | null = null

const typeStyles = {
  info: { bg: 'rgba(0, 150, 255, 0.2)', border: '#0096ff', icon: 'ℹ' },
  warning: { bg: 'rgba(255, 180, 0, 0.2)', border: '#ffb400', icon: '⚠' },
  error: { bg: 'rgba(255, 68, 102, 0.2)', border: '#ff4466', icon: '✕' },
  success: { bg: 'rgba(0, 255, 136, 0.2)', border: '#00ff88', icon: '✓' },
}

function getTypeStyle(type: AlertItem['type']) {
  return typeStyles[type]
}

function startAnimation() {
  if (props.alerts.length <= 1) return
  timer = setInterval(() => {
    currentIndex.value = (currentIndex.value + 1) % props.alerts.length
  }, 4000)
}

watch(
  () => props.alerts.length,
  () => {
    currentIndex.value = 0
    if (timer) {
      clearInterval(timer)
      startAnimation()
    }
  }
)

onMounted(() => {
  startAnimation()
})

onUnmounted(() => {
  if (timer) clearInterval(timer)
})
</script>

<template>
  <div class="alert-container">
    <div class="alert-header">
      <span class="alert-icon">📢</span>
      <span class="alert-title">实时告警</span>
      <span class="alert-count">{{ alerts.length }}</span>
    </div>
    <div class="alert-list">
      <div
        v-for="(alert, index) in alerts"
        :key="alert.id"
        class="alert-item"
        :class="{ active: index === currentIndex }"
        :style="{
          background: getTypeStyle(alert.type).bg,
          borderLeftColor: getTypeStyle(alert.type).border,
        }"
      >
        <span class="alert-type-icon" :style="{ color: getTypeStyle(alert.type).border }">
          {{ getTypeStyle(alert.type).icon }}
        </span>
        <div class="alert-content">
          <span class="alert-item-title">{{ alert.title }}</span>
          <span class="alert-item-message">{{ alert.message }}</span>
        </div>
        <span class="alert-time">{{ alert.time.split(' ')[1] }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped>
.alert-container {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 8px;
  padding: 12px;
  height: 100%;
}

.alert-header {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 12px;
  padding-bottom: 8px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.alert-icon {
  font-size: 16px;
}

.alert-title {
  font-size: 14px;
  font-weight: bold;
  color: #fff;
}

.alert-count {
  background: #ff4466;
  color: #fff;
  font-size: 12px;
  padding: 2px 8px;
  border-radius: 10px;
  margin-left: auto;
}

.alert-list {
  height: calc(100% - 50px);
  overflow: hidden;
}

.alert-item {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 10px;
  border-radius: 6px;
  border-left: 3px solid;
  margin-bottom: 8px;
  opacity: 0.4;
  transform: translateY(10px);
  transition: all 0.3s ease;
}

.alert-item.active {
  opacity: 1;
  transform: translateY(0);
}

.alert-type-icon {
  font-size: 16px;
  font-weight: bold;
  flex-shrink: 0;
}

.alert-content {
  flex: 1;
  min-width: 0;
}

.alert-item-title {
  display: block;
  font-size: 13px;
  font-weight: bold;
  color: #fff;
  margin-bottom: 4px;
}

.alert-item-message {
  display: block;
  font-size: 12px;
  color: rgba(255, 255, 255, 0.7);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.alert-time {
  font-size: 11px;
  color: rgba(255, 255, 255, 0.5);
  flex-shrink: 0;
}
</style>
