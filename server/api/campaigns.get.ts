import campaignsData from '../data/campaigns.json'
import type { Campaign } from '~/types'

export default defineEventHandler(() => {
  return campaignsData as Record<string, Campaign>
})
