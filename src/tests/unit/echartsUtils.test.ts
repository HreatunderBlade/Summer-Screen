import { describe, it, expect, vi } from 'vitest'
import { formatNumber, formatPercent, debounce } from '@/utils/echarts'

describe('echarts utils', () => {
  describe('formatNumber', () => {
    it('should format small numbers', () => {
      expect(formatNumber(1234)).toBe('1,234')
    })

    it('should format numbers in ten thousands', () => {
      expect(formatNumber(12345)).toBe('1.23万')
      expect(formatNumber(123456)).toBe('12.35万')
    })

    it('should format numbers in billions', () => {
      expect(formatNumber(123456789)).toBe('1.23亿')
      expect(formatNumber(1234567890)).toBe('12.35亿')
    })
  })

  describe('formatPercent', () => {
    it('should format percentage', () => {
      expect(formatPercent(12.345)).toBe('12.3%')
      expect(formatPercent(0.5)).toBe('0.5%')
    })
  })

  describe('debounce', () => {
    it('should delay function execution', () => {
      const fn = vi.fn()
      const debouncedFn = debounce(fn, 100)

      debouncedFn()
      debouncedFn()
      debouncedFn()

      expect(fn).not.toHaveBeenCalled()

      vi.useFakeTimers()
      vi.advanceTimersByTime(100)
      expect(fn).toHaveBeenCalledTimes(1)
      vi.useRealTimers()
    })
  })
})
