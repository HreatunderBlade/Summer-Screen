<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import type { CityRankData } from '@/types/dashboard'
import { initChart, destroyChart, debounce } from '@/utils/echarts'

const props = defineProps<{
  data: CityRankData
}>()

const chartRef = ref<HTMLElement | null>(null)
let chartInstance: ReturnType<typeof initChart> | null = null

function renderChart() {
  if (!chartRef.value || !chartInstance) return

  const option = {
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
      formatter: (params: unknown[]) => {
        const param = params[0] as { name: string; value: number }
        return `${param.name}<br/>用户数: ${param.value.toLocaleString()} 人`
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '10%',
      containLabel: true,
    },
    xAxis: {
      type: 'value',
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 11,
        formatter: (value: number) => {
          if (value >= 10000) {
            return (value / 10000).toFixed(0) + '万'
          }
          return value.toString()
        },
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.2)',
        },
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.1)',
          type: 'dashed',
        },
      },
    },
    yAxis: {
      type: 'category',
      data: props.data.cities,
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.8)',
        fontSize: 12,
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.2)',
        },
      },
    },
    series: [
      {
        type: 'bar',
        data: props.data.values,
        barWidth: '50%',
        itemStyle: {
          borderRadius: [0, 6, 6, 0],
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 1,
            y2: 0,
            colorStops: [
              { offset: 0, color: '#00ffff' },
              { offset: 1, color: '#00ff88' },
            ],
          },
        },
        label: {
          show: true,
          position: 'right',
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: 11,
          formatter: (params: { value: number }) => {
            if (params.value >= 10000) {
              return (params.value / 10000).toFixed(1) + '万'
            }
            return params.value.toLocaleString()
          },
        },
      },
    ],
  }

  chartInstance.setOption(option, true)
}

const handleResize = debounce(() => {
  chartInstance?.resize()
}, 300)

watch(
  () => props.data,
  () => {
    renderChart()
  },
  { deep: true }
)

onMounted(async () => {
  await nextTick()
  if (chartRef.value) {
    chartInstance = initChart(chartRef.value)
    renderChart()
    window.addEventListener('resize', handleResize)
  }
})

onUnmounted(() => {
  window.removeEventListener('resize', handleResize)
  if (chartInstance) {
    destroyChart(chartInstance)
    chartInstance = null
  }
})
</script>

<template>
  <div class="chart-container">
    <div class="chart-header">
      <span class="chart-title">城市排名</span>
      <span class="chart-subtitle">用户数TOP8</span>
    </div>
    <div ref="chartRef" class="chart-content"></div>
  </div>
</template>

<style scoped>
.chart-container {
  background: rgba(0, 0, 0, 0.3);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 12px;
  padding: 16px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.chart-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 12px;
}

.chart-title {
  font-size: 16px;
  font-weight: bold;
  color: #fff;
}

.chart-subtitle {
  font-size: 12px;
  color: rgba(255, 255, 255, 0.5);
}

.chart-content {
  flex: 1;
  min-height: 0;
}
</style>
