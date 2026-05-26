import { useEffect, useState } from 'react'
import { Title, Table, Badge, Card, Stack, Text, Group, Select, Button } from '@mantine/core'
import { renewalsApi, materialsApi } from '../services/api'
import type { RenewalTask, Material } from '../types'
import dayjs from 'dayjs'

const statusColor: Record<string, string> = {
  pending: 'blue',
  in_progress: 'yellow',
  completed: 'green',
  overdue: 'red',
  cancelled: 'gray',
}

export default function RenewalTaskPage() {
  const [renewals, setRenewals] = useState<RenewalTask[]>([])
  const [materials, setMaterials] = useState<Material[]>([])
  const [filterStatus, setFilterStatus] = useState<string | null>(null)

  useEffect(() => {
    renewalsApi.list(filterStatus ? { status: filterStatus } : undefined).then(setRenewals)
    materialsApi.list().then(setMaterials)
  }, [filterStatus])

  const materialMap = new Map(materials.map(m => [m.id, m]))

  const updateStatus = async (id: number, status: string) => {
    await renewalsApi.update(id, { status })
    setRenewals(prev => prev.map(r => r.id === id ? { ...r, status } : r))
  }

  return (
    <Stack>
      <Group justify="space-between">
        <Title order={3}>续授权任务</Title>
        <Select
          placeholder="筛选状态"
          data={[
            { value: 'pending', label: '待处理' },
            { value: 'in_progress', label: '进行中' },
            { value: 'completed', label: '已完成' },
            { value: 'overdue', label: '已逾期' },
            { value: 'cancelled', label: '已取消' },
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
                <Table.Th>任务编号</Table.Th>
                <Table.Th>素材</Table.Th>
                <Table.Th>负责人</Table.Th>
                <Table.Th>截止日期</Table.Th>
                <Table.Th>状态</Table.Th>
                <Table.Th>优先级</Table.Th>
                <Table.Th>操作</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {renewals.map((r) => {
                const material = materialMap.get(r.material_id)
                const isOverdue = dayjs(r.deadline).isBefore(dayjs()) && r.status !== 'completed'
                return (
                  <Table.Tr key={r.id}>
                    <Table.Td>{r.task_no}</Table.Td>
                    <Table.Td>{material?.name || r.material_id}</Table.Td>
                    <Table.Td>{r.assignee}</Table.Td>
                    <Table.Td>
                      <Text c={isOverdue ? 'red' : 'inherit'}>
                        {dayjs(r.deadline).format('YYYY-MM-DD')}
                      </Text>
                    </Table.Td>
                    <Table.Td>
                      <Badge color={statusColor[r.status] || 'gray'}>{r.status}</Badge>
                    </Table.Td>
                    <Table.Td>{r.priority}</Table.Td>
                    <Table.Td>
                      <Group gap="xs">
                        {r.status !== 'completed' && (
                          <Button size="xs" onClick={() => updateStatus(r.id, 'completed')}>完成</Button>
                        )}
                        {r.status === 'pending' && (
                          <Button size="xs" variant="light" onClick={() => updateStatus(r.id, 'in_progress')}>开始</Button>
                        )}
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                )
              })}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
        {renewals.length === 0 && (
          <Text c="dimmed" ta="center" py="md">暂无数据</Text>
        )}
      </Card>
    </Stack>
  )
}
