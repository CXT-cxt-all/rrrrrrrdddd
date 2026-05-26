import { useEffect, useState } from 'react'
import { Title, Grid, Card, Text, Group, RingProgress, Stack, Badge } from '@mantine/core'
import { riskApi, materialsApi, contractsApi, worksApi, renewalsApi, settlementsApi } from '../services/api'
import type { RiskScore, Material, Contract, Work, RenewalTask, SettlementImpact } from '../types'

export default function DashboardPage() {
  const [riskScores, setRiskScores] = useState<RiskScore[]>([])
  const [materials, setMaterials] = useState<Material[]>([])
  const [contracts, setContracts] = useState<Contract[]>([])
  const [works, setWorks] = useState<Work[]>([])
  const [renewals, setRenewals] = useState<RenewalTask[]>([])
  const [settlements, setSettlements] = useState<SettlementImpact[]>([])

  useEffect(() => {
    riskApi.scores().then(setRiskScores)
    materialsApi.list().then(setMaterials)
    contractsApi.list().then(setContracts)
    worksApi.list().then(setWorks)
    renewalsApi.list().then(setRenewals)
    settlementsApi.list().then(setSettlements)
  }, [])

  const highRiskCount = riskScores.filter(r => r.risk_level === 'high' || r.risk_level === 'critical').length
  const expiredContracts = contracts.filter(c => c.status === 'expired').length
  const overdueRenewals = renewals.filter(r => r.status === 'overdue').length
  const totalSettlementLoss = settlements.reduce((sum, s) => sum + (s.estimated_loss || 0), 0)

  const statCards = [
    { title: '素材总数', value: materials.length, color: 'blue' },
    { title: '合同总数', value: contracts.length, color: 'cyan' },
    { title: '作品总数', value: works.length, color: 'teal' },
    { title: '高风险素材', value: highRiskCount, color: 'red' },
    { title: '已到期合同', value: expiredContracts, color: 'orange' },
    { title: '逾期续签任务', value: overdueRenewals, color: 'pink' },
  ]

  return (
    <Stack>
      <Title order={3}>授权复盘统计</Title>
      <Grid>
        {statCards.map((card) => (
          <Grid.Col span={{ base: 6, md: 4, lg: 2 }} key={card.title}>
            <Card withBorder>
              <Text size="xs" c="dimmed">{card.title}</Text>
              <Text size="xl" fw={700} c={card.color}>{card.value}</Text>
            </Card>
          </Grid.Col>
        ))}
        <Grid.Col span={{ base: 6, md: 4, lg: 2 }}>
          <Card withBorder>
            <Text size="xs" c="dimmed">预估结算损失</Text>
            <Text size="xl" fw={700} c="red">¥{totalSettlementLoss.toLocaleString()}</Text>
          </Card>
        </Grid.Col>
      </Grid>

      <Grid>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card withBorder>
            <Title order={5} mb="md">风险评分分布</Title>
            <Group justify="center">
              <RingProgress
                size={160}
                thickness={16}
                sections={[
                  { value: riskScores.filter(r => r.risk_level === 'low').length / (riskScores.length || 1) * 100, color: 'green' },
                  { value: riskScores.filter(r => r.risk_level === 'medium').length / (riskScores.length || 1) * 100, color: 'yellow' },
                  { value: riskScores.filter(r => r.risk_level === 'high').length / (riskScores.length || 1) * 100, color: 'orange' },
                  { value: riskScores.filter(r => r.risk_level === 'critical').length / (riskScores.length || 1) * 100, color: 'red' },
                ]}
                label={<Text size="xs" ta="center">风险分布</Text>}
              />
            </Group>
            <Group justify="center" mt="sm">
              <Badge color="green">低风险</Badge>
              <Badge color="yellow">中风险</Badge>
              <Badge color="orange">高风险</Badge>
              <Badge color="red">严重</Badge>
            </Group>
          </Card>
        </Grid.Col>
        <Grid.Col span={{ base: 12, md: 6 }}>
          <Card withBorder>
            <Title order={5} mb="md">续授权任务状态</Title>
            <Group justify="center">
              <RingProgress
                size={160}
                thickness={16}
                sections={[
                  { value: renewals.filter(r => r.status === 'pending').length / (renewals.length || 1) * 100, color: 'blue' },
                  { value: renewals.filter(r => r.status === 'in_progress').length / (renewals.length || 1) * 100, color: 'yellow' },
                  { value: renewals.filter(r => r.status === 'completed').length / (renewals.length || 1) * 100, color: 'green' },
                  { value: renewals.filter(r => r.status === 'overdue').length / (renewals.length || 1) * 100, color: 'red' },
                ]}
                label={<Text size="xs" ta="center">任务状态</Text>}
              />
            </Group>
            <Group justify="center" mt="sm">
              <Badge color="blue">待处理</Badge>
              <Badge color="yellow">进行中</Badge>
              <Badge color="green">已完成</Badge>
              <Badge color="red">已逾期</Badge>
            </Group>
          </Card>
        </Grid.Col>
      </Grid>
    </Stack>
  )
}
