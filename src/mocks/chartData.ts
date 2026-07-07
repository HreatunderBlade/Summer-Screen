import type {
  AccessTrendData,
  CategoryPieData,
  CityRankData,
  RadarAbilityData,
  CenterSituationData,
  AlertItem,
} from '@/types/dashboard'

export const mockAccessTrendData: AccessTrendData = {
  labels: [
    '00:00',
    '02:00',
    '04:00',
    '06:00',
    '08:00',
    '10:00',
    '12:00',
    '14:00',
    '16:00',
    '18:00',
    '20:00',
    '22:00',
  ],
  data: [1200, 800, 400, 1800, 6500, 9200, 7800, 8500, 9800, 11200, 8500, 4200],
}

export const mockCategoryPieData: CategoryPieData = {
  name: '用户分类',
  data: [
    { value: 4200000, name: '企业用户' },
    { value: 3800000, name: '个人用户' },
    { value: 2800000, name: 'VIP用户' },
    { value: 2047653, name: '新注册用户' },
  ],
}

export const mockCityRankData: CityRankData = {
  cities: ['北京', '上海', '广州', '深圳', '杭州', '成都', '武汉', '南京'],
  values: [2850000, 2420000, 1850000, 1680000, 1250000, 1120000, 980000, 890000],
}

export const mockRadarAbilityData: RadarAbilityData = {
  indicators: [
    { name: '产品质量', max: 100 },
    { name: '服务能力', max: 100 },
    { name: '技术创新', max: 100 },
    { name: '运营效率', max: 100 },
    { name: '客户满意度', max: 100 },
    { name: '市场竞争力', max: 100 },
  ],
  data: [{ value: [85, 78, 92, 88, 90, 86], name: '综合能力' }],
}

export const mockCenterSituationData: CenterSituationData = {
  nodes: [
    { id: 'center', name: '数据中心', x: 50, y: 50, category: '核心' },
    { id: 'node1', name: '华北区域', x: 20, y: 30, category: '区域' },
    { id: 'node2', name: '华东区域', x: 80, y: 30, category: '区域' },
    { id: 'node3', name: '华南区域', x: 70, y: 70, category: '区域' },
    { id: 'node4', name: '西南区域', x: 30, y: 70, category: '区域' },
    { id: 'edge1', name: '边缘节点1', x: 10, y: 50, category: '边缘' },
    { id: 'edge2', name: '边缘节点2', x: 90, y: 50, category: '边缘' },
  ],
  links: [
    { source: 'center', target: 'node1', value: 100 },
    { source: 'center', target: 'node2', value: 120 },
    { source: 'center', target: 'node3', value: 90 },
    { source: 'center', target: 'node4', value: 80 },
    { source: 'node1', target: 'edge1', value: 40 },
    { source: 'node2', target: 'edge2', value: 50 },
  ],
}

export const mockAlertsData: AlertItem[] = [
  {
    id: 'alert1',
    type: 'warning',
    title: '系统负载过高',
    message: '华北区域服务器负载达到 85%，建议扩容',
    time: '2026-07-07 18:30:25',
  },
  {
    id: 'alert2',
    type: 'error',
    title: '数据库连接异常',
    message: 'MySQL 主库连接池耗尽，已自动切换备用库',
    time: '2026-07-07 18:25:10',
  },
  {
    id: 'alert3',
    type: 'info',
    title: '新版本发布',
    message: 'V2.1.0 版本已成功部署到生产环境',
    time: '2026-07-07 18:00:00',
  },
  {
    id: 'alert4',
    type: 'success',
    title: '数据同步完成',
    message: '今日数据同步任务已全部完成',
    time: '2026-07-07 17:55:30',
  },
]
