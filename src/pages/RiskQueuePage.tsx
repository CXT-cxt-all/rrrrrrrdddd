import { useEffect, useState } from 'react'
import { Title, Table, Badge, Card, Stack, Text, Group, Button, Modal } from '@mantine/core'
import { riskApi, worksApi } from '../services/api'
import type { RiskScore, ImpactWork, Work } from '../types'

const levelColor: Record<string, string> = {
  low: 'green',
  medium: 'yellow',
  high: 'orange',
  critical: 'red',
}

export default function RiskQueuePage() {
  const [riskScores, setRiskScores] = useState<RiskScore[]>([])
  const [impactWorks, setImpactWorks] = useState<ImpactWork[]>([])
  const [works, setWorks] = useState<Work[]>([])
  const [modalOpen, setModalOpen] = useState(false)
  const [selectedMaterial, setSelectedMaterial] = useState<string>('')

  useEffect(() => {
    riskApi.scores().then(setRiskScores)
    worksApi.list().then(setWorks)
  }, [])

  const workMap = new Map(works.map(w => [w.id, w]))

  const openImpact = async (materialId: number, materialName: string) => {
    setSelectedMaterial(materialName)
    const data = await riskApi.impactWorks(materialId)
    setImpactWorks(data)
    setModalOpen(true)
  }

  const sorted = [...riskScores].sort((a, b) => b.risk_score - a.risk_score)

  return (
    <Stack>
      <Title order={3}>风险内容队列</Title>
      <Card withBorder>
        <Table.ScrollContainer minWidth={800}>
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>素材</Table.Th>
                <Table.Th>风险等级</Table.Th>
                <Table.Th>风险评分</Table.Th>
                <Table.Th>影响作品数</Table.Th>
                <Table.Th>距到期(天)</Table.Th>
                <Table.Th>操作</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {sorted.map((r) => (
                <Table.Tr key={r.material_id}>
                  <Table.Td>{r.material_name}</Table.Td>
                  <Table.Td>
                    <Badge color={levelColor[r.risk_level] || 'gray'}>{r.risk_level}</Badge>
                  </Table.Td>
                  <Table.Td>{r.risk_score}</Table.Td>
                  <Table.Td>{r.affected_works_count}</Table.Td>
                  <Table.Td>{r.days_to_expiry ?? '-'}</Table.Td>
                  <Table.Td>
                    <Button size="xs" variant="light" onClick={() => openImpact(r.material_id, r.material_name)}>
                      查看影响作品
                    </Button>
                  </Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
        {sorted.length === 0 && (
          <Text c="dimmed" ta="center" py="md">暂无数据</Text>
        )}
      </Card>

      <Modal opened={modalOpen} onClose={() => setModalOpen(false)} title={`影响作品 - ${selectedMaterial}`}>
        <Table>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>作品</Table.Th>
              <Table.Th>合同</Table.Th>
              <Table.Th>状态</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {impactWorks.map((iw) => {
              const work = workMap.get(iw.work_id)
              return (
                <Table.Tr key={iw.work_id}>
                  <Table.Td>{work?.title || iw.work_title}</Table.Td>
                  <Table.Td>{iw.contract_no}</Table.Td>
                  <Table.Td><Badge size="xs">{iw.impact_status}</Badge></Table.Td>
                </Table.Tr>
              )
            })}
          </Table.Tbody>
        </Table>
      </Modal>
    </Stack>
  )
}
