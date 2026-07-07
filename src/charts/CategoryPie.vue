<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import type { CategoryPieData } from '@/types/dashboard'
import { initChart, destroyChart, debounce } from '@/utils/echarts'

const props = defineProps<{
  data: CategoryPieData
}>()

const chartRef = ref<HTMLElement | null>(null)
let chartInstance: ReturnType<typeof initChart> | null = null

function renderChart() {
  if (!chartRef.value || !chartInstance) return

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: (params: { name: string; value: number; percent: number }) => {
        return `${params.name}<br/>数量: ${params.value.toLocaleString()}<br/>占比: ${params.percent.toFixed(1)}%`
      },
    },
    legend: {
      orient: 'vertical',
      right: '5%',
      top: 'center',
      textStyle: {
        color: 'rgba(255, 255, 255, 0.7)',
        fontSize: 12,
      },
    },
    series: [
      {
        name: props.data.name,
        type: 'pie',
        radius: ['40%', '70%'],
        center: ['35%', '50%'],
        avoidLabelOverlap: false,
        itemStyle: {
          borderRadius: 8,
          borderColor: 'rgba(0, 0, 0, 0.3)',
          borderWidth: 2,
        },
        label: {
          show: false,
          position: 'center',
        },
        emphasis: {
          label: {
            show: true,
            fontSize: 18,
            fontWeight: 'bold',
            color: '#fff',
            formatter: '{b}\n{d}%',
          },
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
        labelLine: {
          show: false,
        },
        data: props.data.data.map((item, index) => ({
          ...item,
          itemStyle: {
            color: ['#00ffff', '#00ff88', '#ffb400', '#ff4466'][index],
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
      <span class="chart-title">用户分类占比</span>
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
