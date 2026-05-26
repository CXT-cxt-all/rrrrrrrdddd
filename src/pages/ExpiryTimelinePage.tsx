import { useEffect, useState } from 'react'
import { Title, Timeline, Text, Card, Stack, Badge, Group } from '@mantine/core'
import { IconCalendar, IconClock, IconAlertCircle } from '@tabler/icons-react'
import { contractsApi, materialsApi, remindersApi } from '../services/api'
import type { Contract, Material, Reminder } from '../types'
import dayjs from 'dayjs'

export default function ExpiryTimelinePage() {
  const [contracts, setContracts] = useState<Contract[]>([])
  const [materials, setMaterials] = useState<Material[]>([])
  const [reminders, setReminders] = useState<Reminder[]>([])

  useEffect(() => {
    contractsApi.list().then(setContracts)
    materialsApi.list().then(setMaterials)
    remindersApi.list().then(setReminders)
  }, [])

  const materialMap = new Map(materials.map(m => [m.id, m]))

  const sortedContracts = [...contracts].sort((a, b) =>
    new Date(a.end_date).getTime() - new Date(b.end_date).getTime()
  )

  const now = dayjs()

  return (
    <Stack>
      <Title order={3}>授权到期时间线</Title>
      <Group>
        <Badge leftSection={<IconCalendar size={14} />}>合同到期: {contracts.length}</Badge>
        <Badge color="yellow" leftSection={<IconClock size={14} />}>提醒: {reminders.length}</Badge>
      </Group>
      <Card withBorder>
        <Timeline active={sortedContracts.findIndex(c => dayjs(c.end_date).isAfter(now))} bulletSize={24} lineWidth={2}>
          {sortedContracts.map((c) => {
            const material = materialMap.get(c.material_id)
            const isExpired = dayjs(c.end_date).isBefore(now)
            return (
              <Timeline.Item
                key={c.id}
                bullet={isExpired ? <IconAlertCircle size={12} /> : <IconCalendar size={12} />}
                title={`${material?.name || c.material_id} - ${c.contract_no}`}
              >
                <Text size="xs" c="dimmed">到期时间: {dayjs(c.end_date).format('YYYY-MM-DD HH:mm')}</Text>
                <Text size="sm">状态: <Badge size="xs" color={isExpired ? 'red' : 'green'}>{c.status}</Badge></Text>
                <Text size="sm">授权范围: {c.license_scope || '-'}</Text>
              </Timeline.Item>
            )
          })}
        </Timeline>
        {sortedContracts.length === 0 && (
          <Text c="dimmed" ta="center" py="md">暂无数据</Text>
        )}
      </Card>
    </Stack>
  )
}
