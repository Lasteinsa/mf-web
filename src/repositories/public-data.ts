import allSupportersData from '../../public/data/all_supporters.json'
import contributorsData from '../../public/data/contributors.json'
import last30DaysData from '../../public/data/last_30_days.json'
import usbDacData from '../../public/data/usb_dac_status.json'

export interface UsbDac {
  brand: string
  type: string
  status: 'working' | 'not working'
}

export interface Supporter {
  name: string
  date: string
  imageUrl?: string
}

export interface Contributor {
  name: string
  role: string
  imageUrl?: string
}

export interface ContributorsCollection {
  developers: Contributor[]
  testers: Contributor[]
}

export interface UsbDacGroup {
  brand: string
  items: UsbDac[]
}

const ALL_DACS = usbDacData as UsbDac[]
const RECENT_SUPPORTERS = last30DaysData as Supporter[]
const ALL_SUPPORTERS = allSupportersData as Supporter[]
const CONTRIBUTORS = contributorsData as ContributorsCollection

export function getUsbDacs(): UsbDac[] {
  return ALL_DACS
}

export function searchUsbDacs(query: string): UsbDac[] {
  const normalized = query.trim().toLowerCase()
  if (!normalized) return ALL_DACS
  return ALL_DACS.filter(
    (dac) =>
      dac.brand.toLowerCase().includes(normalized) ||
      dac.type.toLowerCase().includes(normalized),
  )
}

export function groupUsbDacsByBrand(dacs: UsbDac[]): UsbDacGroup[] {
  const buckets = new Map<string, UsbDac[]>()
  for (const dac of dacs) {
    const existing = buckets.get(dac.brand)
    if (existing) {
      existing.push(dac)
    } else {
      buckets.set(dac.brand, [dac])
    }
  }

  return Array.from(buckets.entries())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([brand, items]) => ({ brand, items }))
}

export function getSupporters(): { recent: Supporter[]; allTime: Supporter[] } {
  return { recent: RECENT_SUPPORTERS, allTime: ALL_SUPPORTERS }
}

export function getContributors(): ContributorsCollection {
  return CONTRIBUTORS
}
