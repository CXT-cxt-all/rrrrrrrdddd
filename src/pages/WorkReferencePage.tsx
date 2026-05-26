import { useEffect, useState } from 'react'
import { Title, Table, Badge, Card, Stack, Text, Group, Select } from '@mantine/core'
import { referencesApi, worksApi, materialsApi } from '../services/api'
import type { Reference, Work, Material } from '../types'

const statusColor: Record<string, string> = {
  active: 'green',
  expired: 'red',
  removed: 'gray',
}

export default function WorkReferencePage() {
  const [references, setReferences] = useState<Reference[]>([])
  const [works, setWorks] = useState<Work[]>([])
  const [materials, setMaterials] = useState<Material[]>([])
  const [filterWork, setFilterWork] = useState<string | null>(null)

  useEffect(() => {
    referencesApi.list(filterWork ? { work_id: Number(filterWork) } : undefined).then(setReferences)
    worksApi.list().then(setWorks)
    materialsApi.list().then(setMaterials)
  }, [filterWork])

  const workMap = new Map(works.map(w => [w.id, w]))
  const materialMap = new Map(materials.map(m => [m.id, m]))

  return (
    <Stack>
      <Group justify="space-between">
        <Title order={3}>作品引用链路</Title>
        <Select
          placeholder="筛选作品"
          data={works.map(w => ({ value: String(w.id), label: w.title }))}
          value={filterWork}
          onChange={setFilterWork}
          clearable
          searchable
          style={{ width: 240 }}
        />
      </Group>
      <Card withBorder>
        <Table.ScrollContainer minWidth={800}>
          <Table>
            <Table.Thead>
              <Table.Tr>
                <Table.Th>ID</Table.Th>
                <Table.Th>作品</Table.Th>
                <Table.Th>素材</Table.Th>
                <Table.Th>状态</Table.Th>
                <Table.Th>用途描述</Table.Th>
              </Table.Tr>
            </Table.Thead>
            <Table.Tbody>
              {references.map((r) => {
                const work = workMap.get(r.work_id)
                const material = materialMap.get(r.material_id)
                return (
                  <Table.Tr key={r.id}>
                    <Table.Td>{r.id}</Table.Td>
                    <Table.Td>{work?.title || r.work_id}</Table.Td>
                    <Table.Td>{material?.name || r.material_id}</Table.Td>
                    <Table.Td>
                      <Badge color={statusColor[r.status] || 'gray'}>
                        {r.status}
                      </Badge>
                    </Table.Td>
                    <Table.Td>{r.usage_description || '-'}</Table.Td>
                  </Table.Tr>
                )
              })}
            </Table.Tbody>
          </Table>
        </Table.ScrollContainer>
        {references.length === 0 && (
          <Text c="dimmed" ta="center" py="md">暂无数据</Text>
        )}
      </Card>
    </Stack>
  )
}
