import * as echarts from 'echarts'

const chartInstances: echarts.ECharts[] = []

export function initChart(dom: HTMLElement): echarts.ECharts {
  const instance = echarts.init(dom)
  chartInstances.push(instance)
  return instance
}

export function destroyChart(instance: echarts.ECharts): void {
  const index = chartInstances.indexOf(instance)
  if (index > -1) {
    chartInstances.splice(index, 1)
  }
  instance.dispose()
}

export function resizeAllCharts(): void {
  chartInstances.forEach((instance) => {
    instance.resize()
  })
}

export function formatNumber(num: number): string {
  if (num >= 100000000) {
    return (num / 100000000).toFixed(2) + '亿'
  } else if (num >= 10000) {
    return (num / 10000).toFixed(2) + '万'
  }
  return num.toLocaleString()
}

export function formatPercent(num: number): string {
  return num.toFixed(1) + '%'
}

export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout> | null = null
  return (...args: Parameters<T>) => {
    if (timer) clearTimeout(timer)
    timer = setTimeout(() => fn(...args), delay)
  }
}
