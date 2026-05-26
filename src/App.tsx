import { AppShell, Burger, Group, NavLink, Title } from '@mantine/core'
import { useDisclosure } from '@mantine/hooks'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import {
  IconBooks,
  IconLink,
  IconTimeline,
  IconAlertTriangle,
  IconRefresh,
  IconDownload,
  IconCoin,
  IconChartBar,
} from '@tabler/icons-react'
import MaterialLedgerPage from './pages/MaterialLedgerPage'
import WorkReferencePage from './pages/WorkReferencePage'
import ExpiryTimelinePage from './pages/ExpiryTimelinePage'
import RiskQueuePage from './pages/RiskQueuePage'
import RenewalTaskPage from './pages/RenewalTaskPage'
import TakedownSuggestionPage from './pages/TakedownSuggestionPage'
import SettlementImpactPage from './pages/SettlementImpactPage'
import DashboardPage from './pages/DashboardPage'

const navItems = [
  { path: '/', label: '授权复盘统计', icon: IconChartBar },
  { path: '/materials', label: '素材授权台账', icon: IconBooks },
  { path: '/references', label: '作品引用链路', icon: IconLink },
  { path: '/timeline', label: '授权到期时间线', icon: IconTimeline },
  { path: '/risks', label: '风险内容队列', icon: IconAlertTriangle },
  { path: '/renewals', label: '续授权任务', icon: IconRefresh },
  { path: '/takedowns', label: '下架建议', icon: IconDownload },
  { path: '/settlements', label: '结算影响提示', icon: IconCoin },
]

export default function App() {
  const [opened, { toggle }] = useDisclosure()
  const location = useLocation()

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{ width: 240, breakpoint: 'sm', collapsed: { mobile: !opened } }}
      padding="md"
    >
      <AppShell.Header>
        <Group h="100%" px="md">
          <Burger opened={opened} onClick={toggle} hiddenFrom="sm" size="sm" />
          <Title order={4}>版权素材授权到期协同工作台</Title>
        </Group>
      </AppShell.Header>

      <AppShell.Navbar p="md">
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            component={Link}
            to={item.path}
            label={item.label}
            leftSection={<item.icon size="1.2rem" stroke={1.5} />}
            active={location.pathname === item.path}
            onClick={() => opened && toggle()}
          />
        ))}
      </AppShell.Navbar>

      <AppShell.Main>
        <Routes>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/materials" element={<MaterialLedgerPage />} />
          <Route path="/references" element={<WorkReferencePage />} />
          <Route path="/timeline" element={<ExpiryTimelinePage />} />
          <Route path="/risks" element={<RiskQueuePage />} />
          <Route path="/renewals" element={<RenewalTaskPage />} />
          <Route path="/takedowns" element={<TakedownSuggestionPage />} />
          <Route path="/settlements" element={<SettlementImpactPage />} />
        </Routes>
      </AppShell.Main>
    </AppShell>
  )
}
