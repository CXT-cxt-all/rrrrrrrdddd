import { useEffect, useState } from 'react'
import { Title, Table, Badge, Group, Text, Card, Select, Stack } from '@mantine/core'
import { materialsApi } from '../services/api'
import type { Material } from '../types'

const typeMap: Record<string, string> = {
  music: '音乐',
  image: '图片',
  video_clip: '视频片段',
  font: '字体',
  other: '其他',
}

const levelColor: Record<string, string> = {
  low: 'green',
  medium: 'yellow',
  high: 'orange',
  critical: 'red',
}

export default function MaterialLedgerPage() {
  const [materials, setMaterials] = useState<Material[]>([])
  const [filterType, setFilterType] = useState<string | null>(null)

  useEffect(() => {
    materialsApi.list(filterType ? { material_type: filterType } : undefined).then(setMaterials)
  }, [filterType])

  return (
    <Stack>
      <Group justify="space-between">
        <Title order={3}>素材授权台账</Title>
        <Select
          placeholder="筛选类型"
          data={[
            { value: 'music', label: '音乐' },
            { value: 'image', label: '图片' },
            { value: 'video_clip', label: '视频片段' },
            { value: 'font', label: '字体' },
            { value: 'other', label: '其他' },
          ]}
          value={filterType}
          onChange={setFilterType}
          clearable
          style={{ width: 160 }}
        />
      </Group>
      <Card withBorder>
        <Table.ScrollContainer minWidth={800}>
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>ID</Table.Th>
                <Table.Th>素材名称</Table.Th>
                <Table.Th>类型</Table.Th>
                <Table.Th>来源</Table.Th>
                <Table.Th>版权方</Table.Th>
                <Table.Th>风险等级</Table.Th>
                <Table.Th>风险评分</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {materials.map((m) => (
                <Table.Tr key={m.id}>
                  <Table.Td>{m.id}</Table.Td>
                  <Table.Td>{m.name}</Table.Td>
                  <Table.Td>{typeMap[m.material_type] || m.material_type}</Table.Td>
                  <Table.Td>{m.source}</Table.Td>
                  <Table.Td>{m.owner}</Table.Td>
                  <Table.Td>
                    <Badge color={levelColor[m.risk_level] || 'gray'}>
                      {m.risk_level}
                    </Badge>
                  </Table.Td>
                  <Table.Td>{m.risk_score}</Table.Td>
                </Table.Tr>
              ))}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
        {materials.length === 0 && (
          <Text c="dimmed" ta="center" py="md">暂无数据</Text>
        )}
      </Card>
    </Stack>
  )
}
