/**
 * @jest-environment jsdom
 */
import { beforeEach, describe, expect, it } from '@jest/globals'
import {
  CONTACT_PROFILE_KEY,
  clearContactProfile,
  readContactProfile,
  saveContactProfile,
} from '@/lib/contact-profile'

describe('contact-profile', () => {
  beforeEach(() => window.localStorage.clear())

  it('saves and reads back a trimmed profile', () => {
    saveContactProfile({ name: ' Pat Lee ', email: 'pat@example.com', company: 'Northwind', phone: '' })
    expect(readContactProfile()).toEqual({ name: 'Pat Lee', email: 'pat@example.com', company: 'Northwind' })
  })

  it('ignores incomplete profiles', () => {
    saveContactProfile({ name: 'Pat', email: '' })
    expect(readContactProfile()).toBeNull()
  })

  it('keeps earlier company and phone for the same email', () => {
    saveContactProfile({ name: 'Pat', email: 'pat@example.com', company: 'Northwind', phone: '555' })
    saveContactProfile({ name: 'Pat', email: 'PAT@example.com' })
    expect(readContactProfile()).toMatchObject({ company: 'Northwind', phone: '555' })
  })

  it('drops company and phone when a different person saves', () => {
    saveContactProfile({ name: 'Pat', email: 'pat@example.com', company: 'Northwind' })
    saveContactProfile({ name: 'Sam', email: 'sam@example.com' })
    expect(readContactProfile()).toEqual({ name: 'Sam', email: 'sam@example.com' })
  })

  it('expires stale profiles and can be cleared', () => {
    window.localStorage.setItem(
      CONTACT_PROFILE_KEY,
      JSON.stringify({ name: 'Old', email: 'old@example.com', savedAt: Date.now() - 400 * 24 * 60 * 60 * 1000 }),
    )
    expect(readContactProfile()).toBeNull()
    saveContactProfile({ name: 'Pat', email: 'pat@example.com' })
    clearContactProfile()
    expect(readContactProfile()).toBeNull()
  })
})
