import { useEffect, useState } from 'react'
import { Title, Table, Badge, Card, Stack, Text, Group, Select } from '@mantine/core'
import { settlementsApi, worksApi, materialsApi } from '../services/api'
import type { SettlementImpact, Work, Material } from '../types'

const statusColor: Record<string, string> = {
  pending: 'yellow',
  confirmed: 'red',
  resolved: 'green',
}

export default function SettlementImpactPage() {
  const [settlements, setSettlements] = useState<SettlementImpact[]>([])
  const [works, setWorks] = useState<Work[]>([])
  const [materials, setMaterials] = useState<Material[]>([])
  const [filterStatus, setFilterStatus] = useState<string | null>(null)

  useEffect(() => {
    settlementsApi.list(filterStatus ? { status: filterStatus } : undefined).then(setSettlements)
    worksApi.list().then(setWorks)
    materialsApi.list().then(setMaterials)
  }, [filterStatus])

  const workMap = new Map(works.map(w => [w.id, w]))
  const materialMap = new Map(materials.map(m => [m.id, m]))

  const totalLoss = settlements.reduce((sum, s) => sum + (s.estimated_loss || 0), 0)

  return (
    <Stack>
      <Group justify="space-between">
        <Title order={3}>结算影响提示</Title>
        <Select
          placeholder="筛选状态"
          data={[
            { value: 'pending', label: '待处理' },
            { value: 'confirmed', label: '已确认' },
            { value: 'resolved', label: '已解决' },
          ]}
          value={filterStatus}
          onChange={setFilterStatus}
          clearable
          style={{ width: 160 }}
        />
      </Group>
      <Card withBorder>
        <Text fw={700} mb="md">预估总损失: ¥{totalLoss.toLocaleString()}</Text>
        <Table.ScrollContainer minWidth={800}>
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>影响编号</Table.Th>
                <Table.Th>作品</Table.Th>
                <Table.Th>素材</Table.Th>
                <Table.Th>结算周期</Table.Th>
                <Table.Th>预估损失</Table.Th>
                <Table.Th>状态</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {settlements.map((s) => {
                const work = workMap.get(s.work_id)
                const material = materialMap.get(s.material_id)
                return (
                  <Table.Tr key={s.id}>
                    <Table.Td>{s.impact_no}</Table.Td>
                    <Table.Td>{work?.title || s.work_id}</Table.Td>
                    <Table.Td>{material?.name || s.material_id}</Table.Td>
                    <Table.Td>{s.settlement_period}</Table.Td>
                    <Table.Td>¥{(s.estimated_loss || 0).toLocaleString()}</Table.Td>
                    <Table.Td>
                      <Badge color={statusColor[s.status] || 'gray'}>{s.status}</Badge>
                    </Table.Td>
                  </Table.Tr>
                )
              })}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
        {settlements.length === 0 && (
          <Text c="dimmed" ta="center" py="md">暂无数据</Text>
        )}
      </Card>
    </Stack>
  )
}
