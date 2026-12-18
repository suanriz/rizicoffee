import { describe, it, expect, vi, beforeEach } from 'vitest'

import { getSrc, getSrcSet } from '@/utils/tool'

vi.mock('#imports', () => ({
  useRuntimeConfig: () => ({
    app: {
      baseURL: '/'
    },
    public: {
      emailServiceId: 'service_test',
      emailPublicKey: 'key_test'
    }
  })
}))

vi.mock('@emailjs/browser', () => ({
  default: {
    send: vi.fn()
  }
}))

vi.mock('ant-design-vue', () => ({
  message: {
    loading: vi.fn(),
    success: vi.fn(),
    error: vi.fn()
  }
}))

describe('tool.ts utilities', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('getSrc', () => {
    it('should return correct pc source with domain ', () => {
      const result = getSrc('img/test', 'pc')
      expect(result).toBe('/img/test-pc.webp')
    })

    it('should return correct phone source without domain', () => {
      const result = getSrc('img/test', 'phone', false)
      expect(result).toBe('img/test-phone.webp')
    })

    it('should return source without domain when domain is false', () => {
      const result = getSrc('img/test', 'pc', false)
      expect(result).toBe('img/test-pc.webp')
    })
  })

  describe('getSrcSet', () => {
    it('should return correct srcset string', () => {
      const result = getSrcSet('img/test', [600, 1200])
      expect(result).toBe('/img/test-phone.webp 600w, /img/test-pc.webp 1200w')
    })
  })
})
