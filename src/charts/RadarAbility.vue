<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import type { RadarAbilityData } from '@/types/dashboard'
import { initChart, destroyChart, debounce } from '@/utils/echarts'

const props = defineProps<{
  data: RadarAbilityData
}>()

const chartRef = ref<HTMLElement | null>(null)
let chartInstance: ReturnType<typeof initChart> | null = null

function renderChart() {
  if (!chartRef.value || !chartInstance) return

  const option = {
    tooltip: {
      trigger: 'item',
    },
    legend: {
      data: props.data.data.map((d) => d.name),
      bottom: '5%',
      textStyle: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 12,
      },
    },
    radar: {
      indicator: props.data.indicators,
      shape: 'polygon',
      splitNumber: 5,
      axisName: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 11,
      },
      splitLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.2)',
        },
      },
      splitArea: {
        show: true,
        areaStyle: {
          color: ['rgba(0, 255, 255, 0.05)', 'rgba(0, 255, 255, 0.1)'],
        },
      },
      axisLine: {
        lineStyle: {
          color: 'rgba(255, 255, 255, 0.3)',
        },
      },
    },
    series: [
      {
        type: 'radar',
        data: props.data.data.map((item) => ({
          ...item,
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: {
            color: '#00ffff',
            width: 2,
          },
          itemStyle: {
            color: '#00ffff',
            borderWidth: 2,
            borderColor: '#fff',
          },
          areaStyle: {
            color: 'rgba(0, 255, 255, 0.3)',
          },
        })),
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
      <span class="chart-title">综合能力雷达</span>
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
  margin-bottom: 12px;
}

.chart-title {
  font-size: 16px;
  font-weight: bold;
  color: #fff;
}

.chart-content {
  flex: 1;
  min-height: 0;
}
</style>
