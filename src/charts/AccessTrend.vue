<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import type { AccessTrendData } from '@/types/dashboard'
import { initChart, destroyChart, debounce } from '@/utils/echarts'

const props = defineProps<{
  data: AccessTrendData
}>()

const chartRef = ref<HTMLElement | null>(null)
let chartInstance: ReturnType<typeof initChart> | null = null

function renderChart() {
  if (!chartRef.value || !chartInstance) return

  const option = {
    tooltip: {
      trigger: 'axis',
      formatter: (params: unknown[]) => {
        const param = params[0] as { name: string; value: number }
        return `${param.name}<br/>访问量: ${param.value.toLocaleString()} 次`
      },
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      top: '15%',
      containLabel: true,
    },
    xAxis: {
      type: 'category',
      data: props.data.labels,
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 11,
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.2)',
        },
      },
    },
    yAxis: {
      type: 'value',
      axisLabel: {
        color: 'rgba(255, 255, 255, 0.6)',
        fontSize: 11,
        formatter: (value: number) => {
          if (value >= 1000) {
            return (value / 1000).toFixed(0) + 'k'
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
    series: [
      {
        type: 'line',
        data: props.data.data,
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: {
          color: '#00ffff',
          width: 3,
        },
        itemStyle: {
          color: '#00ffff',
          borderWidth: 2,
          borderColor: '#fff',
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(0, 255, 255, 0.4)' },
              { offset: 1, color: 'rgba(0, 255, 255, 0.05)' },
            ],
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
      <span class="chart-title">访问趋势</span>
      <span class="chart-subtitle">24小时实时数据</span>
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
