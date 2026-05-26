import { useEffect, useState } from 'react'
import { Title, Table, Badge, Card, Stack, Text, Group, Select } from '@mantine/core'
import { takedownsApi, worksApi, materialsApi } from '../services/api'
import type { TakedownSuggestion, Work, Material } from '../types'

const statusColor: Record<string, string> = {
  pending: 'yellow',
  approved: 'blue',
  rejected: 'gray',
  executed: 'green',
}

export default function TakedownSuggestionPage() {
  const [takedowns, setTakedowns] = useState<TakedownSuggestion[]>([])
  const [works, setWorks] = useState<Work[]>([])
  const [materials, setMaterials] = useState<Material[]>([])
  const [filterStatus, setFilterStatus] = useState<string | null>(null)

  useEffect(() => {
    takedownsApi.list(filterStatus ? { status: filterStatus } : undefined).then(setTakedowns)
    worksApi.list().then(setWorks)
    materialsApi.list().then(setMaterials)
  }, [filterStatus])

  const workMap = new Map(works.map(w => [w.id, w]))
  const materialMap = new Map(materials.map(m => [m.id, m]))

  return (
    <Stack>
      <Group justify="space-between">
        <Title order={3}>下架建议</Title>
        <Select
          placeholder="筛选状态"
          data={[
            { value: 'pending', label: '待处理' },
            { value: 'approved', label: '已批准' },
            { value: 'rejected', label: '已拒绝' },
            { value: 'executed', label: '已执行' },
          ]}
          value={filterStatus}
          onChange={setFilterStatus}
          clearable
          style={{ width: 160 }}
        />
      </Group>
      <Card withBorder>
        <Table.ScrollContainer minWidth={800}>
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>建议编号</Table.Th>
                <Table.Th>作品</Table.Th>
                <Table.Th>素材</Table.Th>
                <Table.Th>原因</Table.Th>
                <Table.Th>状态</Table.Th>
                <Table.Th>建议人</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {takedowns.map((t) => {
                const work = workMap.get(t.work_id)
                const material = materialMap.get(t.material_id)
                return (
                  <Table.Tr key={t.id}>
                    <Table.Td>{t.suggestion_no}</Table.Td>
                    <Table.Td>{work?.title || t.work_id}</Table.Td>
                    <Table.Td>{material?.name || t.material_id}</Table.Td>
                    <Table.Td>{t.reason}</Table.Td>
                    <Table.Td>
                      <Badge color={statusColor[t.status] || 'gray'}>{t.status}</Badge>
                    </Table.Td>
                    <Table.Td>{t.suggested_by}</Table.Td>
                  </Table.Tr>
                )
              })}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
        {takedowns.length === 0 && (
          <Text c="dimmed" ta="center" py="md">暂无数据</Text>
        )}
      </Card>
    </Stack>
  )
}
