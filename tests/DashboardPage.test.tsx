import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import { MantineProvider } from '@mantine/core'
import DashboardPage from '../src/pages/DashboardPage'

const mocks = {
  riskScores: [
    { material_id: 1, material_name: '素材A', risk_score: 85, risk_level: 'critical', affected_works_count: 5, days_to_expiry: 3 },
    { material_id: 2, material_name: '素材B', risk_score: 30, risk_level: 'low', affected_works_count: 1, days_to_expiry: 90 },
  ],
  materials: [{ id: 1, name: '素材A' }],
  contracts: [{ id: 1, status: 'active' }],
  works: [{ id: 1, title: '作品A' }],
  renewals: [{ id: 1, status: 'pending' }],
  settlements: [{ id: 1, estimated_loss: 5000 }],
}

vi.mock('../src/services/api', () => ({
  riskApi: { scores: vi.fn(() => Promise.resolve(mocks.riskScores)) },
  materialsApi: { list: vi.fn(() => Promise.resolve(mocks.materials)) },
  contractsApi: { list: vi.fn(() => Promise.resolve(mocks.contracts)) },
  worksApi: { list: vi.fn(() => Promise.resolve(mocks.works)) },
  renewalsApi: { list: vi.fn(() => Promise.resolve(mocks.renewals)) },
  settlementsApi: { list: vi.fn(() => Promise.resolve(mocks.settlements)) },
}))

describe('DashboardPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('renders dashboard title', async () => {
    render(
      <MantineProvider>
        <DashboardPage />
      </MantineProvider>
    )
    await waitFor(() => {
      expect(screen.getByText('授权复盘统计')).toBeInTheDocument()
    })
  })
})
