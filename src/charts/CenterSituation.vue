<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch, nextTick } from 'vue'
import type { CenterSituationData } from '@/types/dashboard'
import { initChart, destroyChart, debounce } from '@/utils/echarts'

const props = defineProps<{
  data: CenterSituationData
}>()

const chartRef = ref<HTMLElement | null>(null)
let chartInstance: ReturnType<typeof initChart> | null = null

function renderChart() {
  if (!chartRef.value || !chartInstance) return

  const option = {
    tooltip: {
      trigger: 'item',
      formatter: (params: { dataType: string; name: string; value?: number }) => {
        if (params.dataType === 'node') {
          return `节点: ${params.name}`
        } else if (params.dataType === 'edge') {
          return `流量: ${params.value} Mbps`
        }
        return params.name
      },
    },
    series: [
      {
        type: 'graph',
        layout: 'none',
        coordinateSystem: undefined,
        roam: false,
        draggable: false,
        label: {
          show: true,
          position: 'bottom',
          color: '#fff',
          fontSize: 11,
        },
        lineStyle: {
          color: 'rgba(0, 255, 255, 0.5)',
          width: 2,
          curveness: 0.2,
        },
        emphasis: {
          focus: 'adjacency',
          lineStyle: {
            width: 4,
          },
        },
        data: props.data.nodes.map((node) => ({
          id: node.id,
          name: node.name,
          x: (node.x * chartRef.value!.clientWidth) / 100,
          y: (node.y * chartRef.value!.clientHeight) / 100,
          symbolSize: node.category === '核心' ? 60 : node.category === '区域' ? 40 : 25,
          itemStyle: {
            color:
              node.category === '核心'
                ? '#00ffff'
                : node.category === '区域'
                  ? '#00ff88'
                  : '#ffb400',
            borderColor: '#fff',
            borderWidth: 2,
            shadowBlur: 10,
            shadowColor:
              node.category === '核心'
                ? '#00ffff'
                : node.category === '区域'
                  ? '#00ff88'
                  : '#ffb400',
          },
        })),
        links: props.data.links.map((link) => ({
          source: link.source,
          target: link.target,
          value: link.value,
          lineStyle: {
            width: Math.max(1, link.value / 50),
          },
        })),
      },
    ],
  }

  chartInstance.setOption(option, true)
}

const handleResize = debounce(() => {
  if (chartInstance) {
    renderChart()
    chartInstance.resize()
  }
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
      <span class="chart-title">中心态势拓扑</span>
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
