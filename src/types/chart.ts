export interface ChartOption {
  title?: {
    text?: string
    left?: string | number
    top?: string | number
    textStyle?: {
      color?: string
      fontSize?: number
      fontWeight?: string | number
    }
  }
  tooltip?: {
    trigger?: string
    axisPointer?: {
      type?: string
    }
    formatter?: string | ((params: unknown) => string)
  }
  legend?: {
    data?: string[]
    orient?: string
    left?: string | number
    top?: string | number
    textStyle?: {
      color?: string
    }
  }
  grid?: {
    left?: string | number
    right?: string | number
    top?: string | number
    bottom?: string | number
    containLabel?: boolean
  }
  xAxis?: {
    type?: string
    data?: string[] | number[]
    axisLabel?: {
      color?: string
      fontSize?: number
      formatter?: string | ((value: number) => string)
    }
    axisLine?: {
      lineStyle?: {
        color?: string
      }
    }
    splitLine?: {
      lineStyle?: {
        color?: string
        type?: string
      }
    }
  }
  yAxis?: {
    type?: string
    axisLabel?: {
      color?: string
      fontSize?: number
      formatter?: string | ((value: number) => string)
    }
    axisLine?: {
      lineStyle?: {
        color?: string
      }
    }
    splitLine?: {
      lineStyle?: {
        color?: string
        type?: string
      }
    }
  }
  radar?: {
    indicator?: { name: string; max: number }[]
    shape?: string
    splitNumber?: number
    axisName?: {
      color?: string
      fontSize?: number
    }
    splitLine?: {
      lineStyle?: {
        color?: string
      }
    }
    splitArea?: {
      show?: boolean
      areaStyle?: {
        color?: string[]
      }
    }
    axisLine?: {
      lineStyle?: {
        color?: string
      }
    }
  }
  series?: unknown[]
}

export interface ChartInstance {
  resize: () => void
  setOption: (option: unknown, notMerge?: boolean) => void
  dispose: () => void
}
