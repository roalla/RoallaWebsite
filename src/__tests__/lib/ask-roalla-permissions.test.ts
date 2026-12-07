import { canManageAskRoalla, canManageHeaderInsights } from '@/lib/hub/permissions'

describe('Ask ROALLA hub permissions', () => {
  it('limits Ask ROALLA admin to the admin role', () => {
    expect(canManageAskRoalla('admin')).toBe(true)
    expect(canManageAskRoalla('employee')).toBe(false)
    expect(canManageAskRoalla('contractor')).toBe(false)
    expect(canManageAskRoalla('partner')).toBe(false)
  })

  it('matches the header-insights admin gate', () => {
    expect(canManageAskRoalla('admin')).toBe(canManageHeaderInsights('admin'))
    expect(canManageAskRoalla('employee')).toBe(canManageHeaderInsights('employee'))
  })
})
