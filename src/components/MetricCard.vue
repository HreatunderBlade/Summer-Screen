<script setup lang="ts">
import { computed } from 'vue'
import type { SummaryMetric } from '@/types/dashboard'
import { formatNumber } from '@/utils/echarts'

const props = defineProps<{
  metric: SummaryMetric
}>()

const formattedValue = computed(() => {
  if (props.metric.unit === '%') {
    return props.metric.value.toFixed(2)
  }
  return formatNumber(props.metric.value)
})

const changeIcon = computed(() => {
  if (props.metric.changeType === 'up') return '↑'
  if (props.metric.changeType === 'down') return '↓'
  return '→'
})

const changeColor = computed(() => {
  if (props.metric.changeType === 'up') return '#00ff88'
  if (props.metric.changeType === 'down') return '#ff4466'
  return '#aaaaaa'
})
</script>

<template>
  <div class="metric-card">
    <div class="metric-header">
      <span class="metric-name">{{ metric.name }}</span>
      <span class="metric-change" :style="{ color: changeColor }">
        {{ changeIcon }} {{ Math.abs(metric.change) }}%
      </span>
    </div>
    <div class="metric-body">
      <span class="metric-value">{{ formattedValue }}</span>
      <span class="metric-unit">{{ metric.unit }}</span>
    </div>
    <div class="metric-footer"></div>
  </div>
</template>

<style scoped>
.metric-card {
  background: linear-gradient(135deg, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.05) 100%);
  border: 1px solid rgba(0, 255, 255, 0.3);
  border-radius: 12px;
  padding: 16px;
  backdrop-filter: blur(10px);
  position: relative;
  overflow: hidden;
}

.metric-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 2px;
  background: linear-gradient(90deg, transparent, rgba(0, 255, 255, 0.8), transparent);
}

.metric-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.metric-name {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);
}

.metric-change {
  font-size: 12px;
  font-weight: bold;
}

.metric-body {
  display: flex;
  align-items: baseline;
  gap: 8px;
}

.metric-value {
  font-size: 28px;
  font-weight: bold;
  color: #fff;
  font-family: 'Courier New', monospace;
}

.metric-unit {
  font-size: 14px;
  color: rgba(255, 255, 255, 0.6);
}

.metric-footer {
  height: 4px;
  background: linear-gradient(90deg, rgba(0, 255, 255, 0.3), rgba(0, 255, 255, 0.8));
  border-radius: 2px;
  margin-top: 12px;
  animation: pulse 2s ease-in-out infinite;
}

@keyframes pulse {
  0%,
  100% {
    opacity: 0.5;
  }
  50% {
    opacity: 1;
  }
}
</style>
